from typing import Optional
import hmac
import hashlib
import json
from fastapi import APIRouter, Query, Response, status, Form, Depends, Request, Header, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.dependencies import get_db
from app.services.data_deletion_service import DataDeletionService
from app.schemas.data_deletion import DataDeletionResponse
from app.config import settings

router = APIRouter(prefix="/webhooks", tags=["Webhooks"])


@router.get("/whatsapp")
async def verify_whatsapp_webhook(
    hub_mode: str = Query(None, alias="hub.mode"),
    hub_challenge: int = Query(None, alias="hub.challenge"),
    hub_verify_token: str = Query(None, alias="hub.verify_token"),
) -> Response:
    """
    Placeholder endpoint for WhatsApp Webhook verification (GET request).
    Meta sends this request to verify the server's authenticity.
    """
    # Simply echo back the challenge for now, or return verification response
    if hub_challenge:
        return Response(content=str(hub_challenge), media_type="text/plain")
    return Response(content="Invalid verification request", status_code=status.HTTP_400_BAD_REQUEST)


@router.post("/whatsapp")
async def receive_whatsapp_webhook(
    request: Request,
    x_hub_signature_256: Optional[str] = Header(None, alias="X-Hub-Signature-256"),
) -> dict:
    """
    Endpoint to receive incoming WhatsApp webhook payloads (messages, delivery receipts, status updates)
    with HMAC signature verification.
    """
    body_bytes = await request.body()

    # Verify HMAC signature if META_APP_SECRET is configured
    if settings.META_APP_SECRET:
        if not x_hub_signature_256:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Missing X-Hub-Signature-256 header"
            )

        # Expected signature header format: sha256=HEX_SIGNATURE
        parts = x_hub_signature_256.split("=")
        if len(parts) != 2 or parts[0] != "sha256":
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid signature format"
            )

        signature = parts[1]
        expected_signature = hmac.new(
            settings.META_APP_SECRET.encode("utf-8"),
            body_bytes,
            hashlib.sha256
        ).hexdigest()

        if not hmac.compare_digest(signature, expected_signature):
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="HMAC signature verification failed"
            )

    try:
        payload = json.loads(body_bytes) if body_bytes else {}
    except json.JSONDecodeError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid JSON payload"
        )

    # Print or log the payload for development visibility
    return {"status": "success", "received": True}


@router.post("/data-deletion")
async def meta_data_deletion_callback(
    signed_request: str = Form(...),
    db: AsyncSession = Depends(get_db),
) -> DataDeletionResponse:
    """
    Meta Data Deletion Callback.
    Meta calls this endpoint via signed POST request when
    a user requests deletion of their data through Facebook
    account settings.
    """
    payload = DataDeletionService.parse_signed_request(
        signed_request
    )
    meta_user_id = payload.get("user_id", "unknown")

    result = await DataDeletionService.process_deletion_request(
        db, meta_user_id
    )

    status_check_url = (
        f"{settings.APP_PUBLIC_URL}/legal/data-deletion-status"
        f"?id={result['confirmation_code']}"
    )

    return DataDeletionResponse(
        url=status_check_url,
        confirmation_code=result["confirmation_code"],
    )


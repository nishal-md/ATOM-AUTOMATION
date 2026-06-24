from fastapi import APIRouter, Depends, Request, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.limiter import limiter
from app.core.responses import success_response
from app.dependencies import get_db, get_current_user
from app.models.user import User
from app.schemas.auth import RegisterRequest, LoginRequest, RefreshRequest
from app.services.auth_service import AuthService

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", status_code=status.HTTP_201_CREATED)
@limiter.limit("3/minute")
async def register(
    request: Request,
    data: RegisterRequest,
    db: AsyncSession = Depends(get_db),
) -> dict:
    """
    Registers a new gym owner user.
    Rate limit: 3 requests per minute.
    """
    tokens = await AuthService.register_user(db, data)
    return success_response(
        data=tokens,
        message="Registration successful",
        status_code=status.HTTP_201_CREATED,
    )


@router.post("/login")
@limiter.limit("5/minute")
async def login(
    request: Request,
    data: LoginRequest,
    db: AsyncSession = Depends(get_db),
) -> dict:
    """
    Authenticates user credentials and issues session tokens.
    Rate limit: 5 requests per minute.
    """
    tokens = await AuthService.login_user(db, data)
    return success_response(
        data=tokens,
        message="Login successful",
    )


@router.post("/refresh")
@limiter.limit("10/minute")
async def refresh(
    request: Request,
    data: RefreshRequest,
    db: AsyncSession = Depends(get_db),
) -> dict:
    """
    Refreshes an expired JWT access token using a valid database refresh token.
    Rate limit: 10 requests per minute.
    """
    tokens = await AuthService.refresh_access_token(db, data)
    return success_response(
        data=tokens,
        message="Token refreshed successfully",
    )


@router.post("/logout")
@limiter.limit("10/minute")
async def logout(
    request: Request,
    data: RefreshRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    """
    Revokes the provided refresh token and logs out the current user session.
    Rate limit: 10 requests per minute.
    """
    await AuthService.logout_user(db, data.refresh_token, current_user.id)
    return success_response(
        message="Logout successful",
    )

from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.responses import success_response
from app.dependencies import get_db, get_current_user
from app.models.user import User
from app.models.gym import Gym
from app.models.audit_log import AuditLog
from app.core.enums import AuditAction
from app.schemas.audit_log import AuditLogResponse

router = APIRouter(prefix="/audit-logs", tags=["Audit Logging"])


async def get_user_gym(db: AsyncSession, user: User) -> Gym:
    stmt = select(Gym).where(Gym.user_id == user.id)
    result = await db.execute(stmt)
    gym = result.scalar_one_or_none()
    if not gym:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Gym profile not found for this account",
        )
    return gym


@router.get("")
async def get_audit_logs(
    action: Optional[AuditAction] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    gym = await get_user_gym(db, current_user)
    
    query = select(AuditLog).where(AuditLog.gym_id == gym.id)
    if action:
        query = query.where(AuditLog.action == action)
        
    count_query = select(func.count()).select_from(query.subquery())
    total_count = await db.scalar(count_query) or 0
    
    query = query.order_by(AuditLog.created_at.desc()).offset((page - 1) * limit).limit(limit)
    result = await db.execute(query)
    logs = result.scalars().all()
    
    items = [AuditLogResponse.model_validate(l).model_dump() for l in logs]
    
    return success_response(
        data={
            "items": items,
            "total": total_count,
            "page": page,
            "limit": limit,
        },
        message="Audit logs retrieved successfully",
    )

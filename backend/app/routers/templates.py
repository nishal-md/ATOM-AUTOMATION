import uuid
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select, or_, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.responses import success_response
from app.dependencies import get_db, get_current_user
from app.models.user import User
from app.models.gym import Gym
from app.models.template import Template
from app.models.audit_log import AuditLog
from app.core.enums import AuditAction, TemplateCategory, TemplateStatus
from app.schemas.template import TemplateCreateRequest, TemplateUpdateRequest, TemplateResponse

router = APIRouter(prefix="/templates", tags=["Template Management"])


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
async def get_templates(
    search: Optional[str] = Query(None),
    category: Optional[TemplateCategory] = Query(None),
    status_filter: Optional[TemplateStatus] = Query(None, alias="status"),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    gym = await get_user_gym(db, current_user)
    
    # Build query
    query = select(Template).where(Template.gym_id == gym.id)
    
    if search:
        query = query.where(Template.name.ilike(f"%{search}%"))
    if category:
        query = query.where(Template.category == category)
    if status_filter:
        query = query.where(Template.status == status_filter)
        
    # Count total for pagination
    count_query = select(func.count()).select_from(query.subquery())
    total_count = await db.scalar(count_query) or 0
    
    # Paginate and fetch
    query = query.order_by(Template.updated_at.desc()).offset((page - 1) * limit).limit(limit)
    result = await db.execute(query)
    templates = result.scalars().all()
    
    items = [TemplateResponse.model_validate(t).model_dump() for t in templates]
    
    return success_response(
        data={
            "items": items,
            "total": total_count,
            "page": page,
            "limit": limit,
        },
        message="Templates retrieved successfully",
    )


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_template(
    data: TemplateCreateRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    gym = await get_user_gym(db, current_user)
    
    template = Template(
        gym_id=gym.id,
        name=data.name,
        category=data.category,
        body=data.body,
        status=TemplateStatus.PENDING,
        usage_count=0
    )
    db.add(template)
    await db.flush()
    
    # Write audit log
    audit_log = AuditLog(
        user_id=current_user.id,
        gym_id=gym.id,
        action=AuditAction.TEMPLATE_CREATED,
        log_metadata={"template_id": str(template.id), "name": template.name},
    )
    db.add(audit_log)
    await db.commit()
    await db.refresh(template)
    
    return success_response(
        data=TemplateResponse.model_validate(template).model_dump(),
        message="Template created successfully",
        status_code=status.HTTP_201_CREATED,
    )


@router.put("/{template_id}")
async def update_template(
    template_id: uuid.UUID,
    data: TemplateUpdateRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    gym = await get_user_gym(db, current_user)
    
    template = await db.get(Template, template_id)
    if not template or template.gym_id != gym.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Template not found",
        )
        
    updated_fields = []
    if data.name is not None:
        template.name = data.name
        updated_fields.append("name")
    if data.category is not None:
        template.category = data.category
        updated_fields.append("category")
    if data.body is not None:
        template.body = data.body
        updated_fields.append("body")
    if data.status is not None:
        template.status = data.status
        updated_fields.append("status")
    if data.usage_count is not None:
        template.usage_count = data.usage_count
        updated_fields.append("usage_count")
        
    if updated_fields:
        audit_log = AuditLog(
            user_id=current_user.id,
            gym_id=gym.id,
            action=AuditAction.TEMPLATE_UPDATED,
            log_metadata={"template_id": str(template.id), "updated_fields": updated_fields},
        )
        db.add(audit_log)
        await db.commit()
        await db.refresh(template)
        
    return success_response(
        data=TemplateResponse.model_validate(template).model_dump(),
        message="Template updated successfully",
    )


@router.delete("/{template_id}")
async def delete_template(
    template_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    gym = await get_user_gym(db, current_user)
    
    template = await db.get(Template, template_id)
    if not template or template.gym_id != gym.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Template not found",
        )
        
    await db.delete(template)
    
    audit_log = AuditLog(
        user_id=current_user.id,
        gym_id=gym.id,
        action=AuditAction.TEMPLATE_DELETED,
        log_metadata={"template_id": str(template_id), "name": template.name},
    )
    db.add(audit_log)
    await db.commit()
    
    return success_response(
        message="Template deleted successfully",
    )

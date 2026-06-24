import uuid
from typing import Optional, List
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.responses import success_response
from app.dependencies import get_db, get_current_user
from app.models.user import User
from app.models.gym import Gym
from app.models.workflow import Workflow
from app.models.audit_log import AuditLog
from app.core.enums import AuditAction
from app.schemas.workflow import WorkflowCreateRequest, WorkflowUpdateRequest, WorkflowResponse

router = APIRouter(prefix="/workflows", tags=["Workflow Management"])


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
async def get_workflows(
    search: Optional[str] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    gym = await get_user_gym(db, current_user)
    
    query = select(Workflow).where(Workflow.gym_id == gym.id)
    if search:
        query = query.where(Workflow.name.ilike(f"%{search}%"))
        
    count_query = select(func.count()).select_from(query.subquery())
    total_count = await db.scalar(count_query) or 0
    
    query = query.order_by(Workflow.created_at.desc()).offset((page - 1) * limit).limit(limit)
    result = await db.execute(query)
    workflows = result.scalars().all()
    
    items = [WorkflowResponse.model_validate(w).model_dump() for w in workflows]
    
    return success_response(
        data={
            "items": items,
            "total": total_count,
            "page": page,
            "limit": limit,
        },
        message="Workflows retrieved successfully",
    )


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_workflow(
    data: WorkflowCreateRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    gym = await get_user_gym(db, current_user)
    
    workflow = Workflow(
        gym_id=gym.id,
        name=data.name,
        trigger=data.trigger,
        conditions=data.conditions,
        actions=data.actions,
        status=data.status,
        total_executions=0
    )
    db.add(workflow)
    await db.flush()
    
    # Write audit log
    audit_log = AuditLog(
        user_id=current_user.id,
        gym_id=gym.id,
        action=AuditAction.WORKFLOW_CREATED,
        log_metadata={"workflow_id": str(workflow.id), "name": workflow.name},
    )
    db.add(audit_log)
    await db.commit()
    await db.refresh(workflow)
    
    return success_response(
        data=WorkflowResponse.model_validate(workflow).model_dump(),
        message="Workflow created successfully",
        status_code=status.HTTP_201_CREATED,
    )


@router.put("/{workflow_id}")
async def update_workflow(
    workflow_id: uuid.UUID,
    data: WorkflowUpdateRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    gym = await get_user_gym(db, current_user)
    
    workflow = await db.get(Workflow, workflow_id)
    if not workflow or workflow.gym_id != gym.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Workflow not found",
        )
        
    updated_fields = []
    
    # Track status change specifically for AUTOMATION_ENABLED / AUTOMATION_DISABLED log
    status_changed = False
    old_status = workflow.status
    
    if data.name is not None:
        workflow.name = data.name
        updated_fields.append("name")
    if data.trigger is not None:
        workflow.trigger = data.trigger
        updated_fields.append("trigger")
    if data.conditions is not None:
        workflow.conditions = data.conditions
        updated_fields.append("conditions")
    if data.actions is not None:
        workflow.actions = data.actions
        updated_fields.append("actions")
    if data.status is not None:
        workflow.status = data.status
        updated_fields.append("status")
        if old_status != data.status:
            status_changed = True
    if data.last_execution is not None:
        workflow.last_execution = data.last_execution
        updated_fields.append("last_execution")
    if data.total_executions is not None:
        workflow.total_executions = data.total_executions
        updated_fields.append("total_executions")
        
    if updated_fields:
        # General updated log
        audit_log = AuditLog(
            user_id=current_user.id,
            gym_id=gym.id,
            action=AuditAction.WORKFLOW_UPDATED,
            log_metadata={"workflow_id": str(workflow.id), "updated_fields": updated_fields},
        )
        db.add(audit_log)
        
        # Specific status logging
        if status_changed:
            status_action = AuditAction.AUTOMATION_ENABLED if workflow.status else AuditAction.AUTOMATION_DISABLED
            status_log = AuditLog(
                user_id=current_user.id,
                gym_id=gym.id,
                action=status_action,
                log_metadata={"workflow_id": str(workflow.id), "name": workflow.name},
            )
            db.add(status_log)
            
        await db.commit()
        await db.refresh(workflow)
        
    return success_response(
        data=WorkflowResponse.model_validate(workflow).model_dump(),
        message="Workflow updated successfully",
    )


@router.delete("/{workflow_id}")
async def delete_workflow(
    workflow_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    gym = await get_user_gym(db, current_user)
    
    workflow = await db.get(Workflow, workflow_id)
    if not workflow or workflow.gym_id != gym.id:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Workflow not found",
        )
        
    await db.delete(workflow)
    
    audit_log = AuditLog(
        user_id=current_user.id,
        gym_id=gym.id,
        action=AuditAction.WORKFLOW_DELETED,
        log_metadata={"workflow_id": str(workflow_id), "name": workflow.name},
    )
    db.add(audit_log)
    await db.commit()
    
    return success_response(
        message="Workflow deleted successfully",
    )

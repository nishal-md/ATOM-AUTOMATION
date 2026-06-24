import uuid
from datetime import datetime, date
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import select, func, and_
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.responses import success_response
from app.dependencies import get_db, get_current_user
from app.models.user import User
from app.models.gym import Gym
from app.models.execution import WorkflowExecution
from app.schemas.execution import WorkflowExecutionCreateRequest, WorkflowExecutionResponse

router = APIRouter(prefix="/executions", tags=["Execution History"])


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
async def get_executions(
    search: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None, alias="status"),
    workflow_id: Optional[uuid.UUID] = Query(None),
    start_date: Optional[date] = Query(None),
    end_date: Optional[date] = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(10, ge=1, le=100),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    gym = await get_user_gym(db, current_user)
    
    query = select(WorkflowExecution).where(WorkflowExecution.gym_id == gym.id)
    
    if search:
        query = query.where(
            (WorkflowExecution.workflow_name.ilike(f"%{search}%")) |
            (WorkflowExecution.recipient.ilike(f"%{search}%"))
        )
    if status_filter:
        query = query.where(WorkflowExecution.execution_status == status_filter)
    if workflow_id:
        query = query.where(WorkflowExecution.workflow_id == workflow_id)
    if start_date:
        # Convert date to datetime at start of day
        start_dt = datetime.combine(start_date, datetime.min.time())
        query = query.where(WorkflowExecution.trigger_time >= start_dt)
    if end_date:
        # Convert date to datetime at end of day
        end_dt = datetime.combine(end_date, datetime.max.time())
        query = query.where(WorkflowExecution.trigger_time <= end_dt)
        
    count_query = select(func.count()).select_from(query.subquery())
    total_count = await db.scalar(count_query) or 0
    
    query = query.order_by(WorkflowExecution.trigger_time.desc()).offset((page - 1) * limit).limit(limit)
    result = await db.execute(query)
    executions = result.scalars().all()
    
    items = [WorkflowExecutionResponse.model_validate(e).model_dump() for e in executions]
    
    return success_response(
        data={
            "items": items,
            "total": total_count,
            "page": page,
            "limit": limit,
        },
        message="Workflow executions retrieved successfully",
    )


@router.post("", status_code=status.HTTP_201_CREATED)
async def create_execution(
    data: WorkflowExecutionCreateRequest,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_user),
) -> dict:
    """
    Log a workflow execution event. Used by automation dispatchers or background processes.
    """
    gym = await get_user_gym(db, current_user)
    
    execution = WorkflowExecution(
        gym_id=gym.id,
        workflow_id=data.workflow_id,
        workflow_name=data.workflow_name,
        recipient=data.recipient,
        execution_status=data.execution_status,
        delivery_status=data.delivery_status,
        error_message=data.error_message,
        completion_time=data.completion_time
    )
    db.add(execution)
    await db.commit()
    await db.refresh(execution)
    
    return success_response(
        data=WorkflowExecutionResponse.model_validate(execution).model_dump(),
        message="Execution logged successfully",
        status_code=status.HTTP_201_CREATED,
    )

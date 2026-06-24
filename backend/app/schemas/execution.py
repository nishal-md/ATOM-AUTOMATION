from typing import Optional
import uuid
from datetime import datetime
from pydantic import BaseModel


class WorkflowExecutionCreateRequest(BaseModel):
    workflow_id: Optional[uuid.UUID] = None
    workflow_name: str
    recipient: str
    execution_status: str
    delivery_status: Optional[str] = None
    error_message: Optional[str] = None
    completion_time: Optional[datetime] = None


class WorkflowExecutionResponse(BaseModel):
    id: uuid.UUID
    gym_id: uuid.UUID
    workflow_id: Optional[uuid.UUID]
    workflow_name: str
    trigger_time: datetime
    recipient: str
    execution_status: str
    delivery_status: Optional[str]
    error_message: Optional[str]
    completion_time: Optional[datetime]
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}

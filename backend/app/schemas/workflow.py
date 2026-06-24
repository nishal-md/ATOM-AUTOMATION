from typing import Optional, List, Dict, Any
import uuid
from datetime import datetime
from pydantic import BaseModel, Field


class WorkflowCreateRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    trigger: str = Field(..., min_length=1, max_length=255)
    conditions: Optional[str] = None
    actions: List[Dict[str, Any]] = Field(default_factory=list)
    status: bool = True


class WorkflowUpdateRequest(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    trigger: Optional[str] = Field(None, min_length=1, max_length=255)
    conditions: Optional[str] = None
    actions: Optional[List[Dict[str, Any]]] = None
    status: Optional[bool] = None
    last_execution: Optional[datetime] = None
    total_executions: Optional[int] = None


class WorkflowResponse(BaseModel):
    id: uuid.UUID
    gym_id: uuid.UUID
    name: str
    trigger: str
    conditions: Optional[str]
    actions: List[Dict[str, Any]]
    status: bool
    last_execution: Optional[datetime]
    total_executions: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}

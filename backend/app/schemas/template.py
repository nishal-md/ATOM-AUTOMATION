from typing import Optional
import uuid
from datetime import datetime
from pydantic import BaseModel, Field
from app.core.enums import TemplateCategory, TemplateStatus


class TemplateCreateRequest(BaseModel):
    name: str = Field(..., min_length=1, max_length=255)
    category: TemplateCategory
    body: str = Field(..., min_length=1)


class TemplateUpdateRequest(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=255)
    category: Optional[TemplateCategory] = None
    body: Optional[str] = Field(None, min_length=1)
    status: Optional[TemplateStatus] = None
    usage_count: Optional[int] = None


class TemplateResponse(BaseModel):
    id: uuid.UUID
    gym_id: uuid.UUID
    name: str
    category: TemplateCategory
    body: str
    status: TemplateStatus
    usage_count: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}

from typing import Optional, Any, Dict
import uuid
from datetime import datetime
from pydantic import BaseModel, Field
from app.core.enums import AuditAction


class AuditLogResponse(BaseModel):
    id: uuid.UUID
    user_id: uuid.UUID
    gym_id: Optional[uuid.UUID]
    action: AuditAction
    log_metadata: Dict[str, Any] = Field(..., alias="metadata")
    created_at: datetime
    updated_at: datetime

    # Allow custom field name alias matching during parsing
    model_config = {
        "from_attributes": True,
        "populate_by_name": True,
    }

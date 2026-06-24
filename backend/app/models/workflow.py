import uuid
from datetime import datetime
from typing import Optional, List, Dict, Any
from sqlalchemy import Boolean, DateTime, ForeignKey, Index, String, Text, Integer
from sqlalchemy.dialects.postgresql import JSONB
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base
from app.models.mixins import UUIDMixin, TimestampMixin


class Workflow(Base, UUIDMixin, TimestampMixin):
    """
    SQLAlchemy model representing the 'workflows' table.
    Stores gym automation workflows.
    """

    __tablename__ = "workflows"

    gym_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("gyms.id", ondelete="CASCADE"),
        nullable=False,
    )
    name: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )
    trigger: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )
    conditions: Mapped[Optional[str]] = mapped_column(
        Text,
        nullable=True,
    )
    actions: Mapped[List[Dict[str, Any]]] = mapped_column(
        JSONB,
        default=list,
        server_default="[]",
        nullable=False,
    )
    status: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
        nullable=False,
    )
    last_execution: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )
    total_executions: Mapped[int] = mapped_column(
        Integer,
        default=0,
        nullable=False,
    )

    # Relationships (Bidirectional)
    gym: Mapped["Gym"] = relationship(
        back_populates="workflows",
    )

    # Table arguments for indexes
    __table_args__ = (
        Index("workflows_gym_id_idx", "gym_id"),
        Index("workflows_status_idx", "status"),
    )

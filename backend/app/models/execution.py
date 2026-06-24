import uuid
from datetime import datetime
from typing import Optional
from sqlalchemy import DateTime, ForeignKey, Index, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base
from app.models.mixins import UUIDMixin, TimestampMixin


class WorkflowExecution(Base, UUIDMixin, TimestampMixin):
    """
    SQLAlchemy model representing the 'workflow_executions' table.
    Tracks execution history for operational transparency.
    """

    __tablename__ = "workflow_executions"

    gym_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("gyms.id", ondelete="CASCADE"),
        nullable=False,
    )
    workflow_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        ForeignKey("workflows.id", ondelete="SET NULL"),
        nullable=True,
    )
    workflow_name: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )
    trigger_time: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
    )
    recipient: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )
    execution_status: Mapped[str] = mapped_column(
        String(50),
        nullable=False,
    )
    delivery_status: Mapped[Optional[str]] = mapped_column(
        String(50),
        nullable=True,
    )
    error_message: Mapped[Optional[str]] = mapped_column(
        Text,
        nullable=True,
    )
    completion_time: Mapped[Optional[datetime]] = mapped_column(
        DateTime(timezone=True),
        nullable=True,
    )

    # Relationships (Bidirectional)
    gym: Mapped["Gym"] = relationship(
        back_populates="workflow_executions",
    )

    # Table arguments for indexes
    __table_args__ = (
        Index("workflow_executions_gym_id_idx", "gym_id"),
        Index("workflow_executions_workflow_id_idx", "workflow_id"),
        Index("workflow_executions_trigger_time_idx", "trigger_time"),
    )

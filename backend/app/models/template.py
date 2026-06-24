import uuid
from sqlalchemy import Enum, ForeignKey, Index, String, Text, Integer
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base
from app.models.mixins import UUIDMixin, TimestampMixin
from app.core.enums import TemplateCategory, TemplateStatus


class Template(Base, UUIDMixin, TimestampMixin):
    """
    SQLAlchemy model representing the 'templates' table.
    Stores WhatsApp message templates.
    """

    __tablename__ = "templates"

    gym_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("gyms.id", ondelete="CASCADE"),
        nullable=False,
    )
    name: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
    )
    category: Mapped[TemplateCategory] = mapped_column(
        Enum(TemplateCategory, name="template_category_enum", native_enum=True),
        nullable=False,
    )
    body: Mapped[str] = mapped_column(
        Text,
        nullable=False,
    )
    status: Mapped[TemplateStatus] = mapped_column(
        Enum(TemplateStatus, name="template_status_enum", native_enum=True),
        default=TemplateStatus.PENDING,
        nullable=False,
    )
    usage_count: Mapped[int] = mapped_column(
        Integer,
        default=0,
        nullable=False,
    )

    # Relationships (Bidirectional)
    gym: Mapped["Gym"] = relationship(
        back_populates="templates",
    )

    # Table arguments for indexes
    __table_args__ = (
        Index("templates_gym_id_idx", "gym_id"),
        Index("templates_status_idx", "status"),
    )

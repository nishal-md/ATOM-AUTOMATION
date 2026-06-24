"""add templates workflows executions

Revision ID: 60db8b387432
Revises: 58db8b387431
Create Date: 2026-06-24 00:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import postgresql

# revision identifiers, used by Alembic.
revision: str = '60db8b387432'
down_revision: Union[str, None] = '58db8b387431'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    # 1. Create native PostgreSQL ENUM types for templates
    template_category_enum = postgresql.ENUM(
        'Membership Renewal',
        'Appointment Reminder',
        'Booking Confirmation',
        'Customer Follow-Up',
        'Promotional Campaign',
        'Custom',
        name='template_category_enum'
    )
    bind = op.get_bind()
    res_category = bind.execute(sa.text("SELECT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'template_category_enum')")).scalar()
    if not res_category:
        template_category_enum.create(bind, checkfirst=True)

    template_status_enum = postgresql.ENUM(
        'Pending',
        'Approved',
        'Rejected',
        name='template_status_enum'
    )
    res_status = bind.execute(sa.text("SELECT EXISTS (SELECT 1 FROM pg_type WHERE typname = 'template_status_enum')")).scalar()
    if not res_status:
        template_status_enum.create(bind, checkfirst=True)

    # 2. Alter existing audit_action_enum to add new event types
    # Since ALTER TYPE ADD VALUE cannot run inside a multi-statement transaction in some postgres configurations,
    # we execute it with autocommit context if possible, or execute individually.
    new_audit_actions = [
        'ORGANIZATION_UPDATED',
        'TEMPLATE_CREATED',
        'TEMPLATE_UPDATED',
        'TEMPLATE_DELETED',
        'WORKFLOW_CREATED',
        'WORKFLOW_UPDATED',
        'WORKFLOW_DELETED',
        'WORKFLOW_EXECUTED',
        'INTEGRATION_CONNECTED',
        'INTEGRATION_DISCONNECTED',
        'PERMISSION_UPDATED'
    ]
    
    # We use execute with raw connections to avoid transaction locks for ADD VALUE
    bind = op.get_bind()
    for action in new_audit_actions:
        op.execute(sa.text(f"ALTER TYPE audit_action_enum ADD VALUE IF NOT EXISTS '{action}'"))

    # 3. Create templates table
    op.create_table(
        'templates',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('gym_id', sa.UUID(), nullable=False),
        sa.Column('name', sa.String(length=255), nullable=False),
        sa.Column('category', postgresql.ENUM(name='template_category_enum', create_type=False), nullable=False),
        sa.Column('body', sa.Text(), nullable=False),
        sa.Column('status', postgresql.ENUM(name='template_status_enum', create_type=False), nullable=False, server_default='Pending'),
        sa.Column('usage_count', sa.Integer(), nullable=False, server_default='0'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.ForeignKeyConstraint(['gym_id'], ['gyms.id'], name=op.f('fk_templates_gym_id_gyms'), ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id', name=op.f('pk_templates'))
    )
    op.create_index('templates_gym_id_idx', 'templates', ['gym_id'], unique=False)
    op.create_index('templates_status_idx', 'templates', ['status'], unique=False)

    # 4. Create workflows table
    op.create_table(
        'workflows',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('gym_id', sa.UUID(), nullable=False),
        sa.Column('name', sa.String(length=255), nullable=False),
        sa.Column('trigger', sa.String(length=255), nullable=False),
        sa.Column('conditions', sa.Text(), nullable=True),
        sa.Column('actions', postgresql.JSONB(astext_type=sa.Text()), server_default='[]', nullable=False),
        sa.Column('status', sa.Boolean(), nullable=False, server_default='true'),
        sa.Column('last_execution', sa.DateTime(timezone=True), nullable=True),
        sa.Column('total_executions', sa.Integer(), nullable=False, server_default='0'),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.ForeignKeyConstraint(['gym_id'], ['gyms.id'], name=op.f('fk_workflows_gym_id_gyms'), ondelete='CASCADE'),
        sa.PrimaryKeyConstraint('id', name=op.f('pk_workflows'))
    )
    op.create_index('workflows_gym_id_idx', 'workflows', ['gym_id'], unique=False)
    op.create_index('workflows_status_idx', 'workflows', ['status'], unique=False)

    # 5. Create workflow_executions table
    op.create_table(
        'workflow_executions',
        sa.Column('id', sa.UUID(), nullable=False),
        sa.Column('gym_id', sa.UUID(), nullable=False),
        sa.Column('workflow_id', sa.UUID(), nullable=True),
        sa.Column('workflow_name', sa.String(length=255), nullable=False),
        sa.Column('trigger_time', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.Column('recipient', sa.String(length=255), nullable=False),
        sa.Column('execution_status', sa.String(length=50), nullable=False),
        sa.Column('delivery_status', sa.String(length=50), nullable=True),
        sa.Column('error_message', sa.Text(), nullable=True),
        sa.Column('completion_time', sa.DateTime(timezone=True), nullable=True),
        sa.Column('created_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.Column('updated_at', sa.DateTime(timezone=True), server_default=sa.text('now()'), nullable=False),
        sa.ForeignKeyConstraint(['gym_id'], ['gyms.id'], name=op.f('fk_workflow_executions_gym_id_gyms'), ondelete='CASCADE'),
        sa.ForeignKeyConstraint(['workflow_id'], ['workflows.id'], name=op.f('fk_workflow_executions_workflow_id_workflows'), ondelete='SET NULL'),
        sa.PrimaryKeyConstraint('id', name=op.f('pk_workflow_executions'))
    )
    op.create_index('workflow_executions_gym_id_idx', 'workflow_executions', ['gym_id'], unique=False)
    op.create_index('workflow_executions_workflow_id_idx', 'workflow_executions', ['workflow_id'], unique=False)
    op.create_index('workflow_executions_trigger_time_idx', 'workflow_executions', ['trigger_time'], unique=False)


def downgrade() -> None:
    op.drop_table('workflow_executions')
    op.drop_table('workflows')
    op.drop_table('templates')
    
    op.execute("DROP TYPE IF EXISTS template_status_enum")
    op.execute("DROP TYPE IF EXISTS template_category_enum")

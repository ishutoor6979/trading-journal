"""add notes to trades

Revision ID: f277af4c53cb
Revises: 3a27938d0f5d
Create Date: 2026-05-09 22:01:16.779220

"""

from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = 'f277af4c53cb'
down_revision: Union[str, Sequence[str], None] = '3a27938d0f5d'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    """Upgrade schema."""
    
    op.add_column(
        'trades',
        sa.Column('notes', sa.String(length=1000), nullable=True)
    )


def downgrade() -> None:
    """Downgrade schema."""
    
    op.drop_column('trades', 'notes')
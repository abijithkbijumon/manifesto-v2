"""Initial schema creation.

Revision ID: 001_initial
Revises: 
Create Date: 2025-05-22 00:00:00.000000

"""
from alembic import op
import sqlalchemy as sa


# revision identifiers, used by Alembic.
revision = '001_initial'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.create_table(
        'categories',
        sa.Column('id', sa.String(length=128), nullable=False),
        sa.Column('name', sa.String(length=200), nullable=False),
        sa.Column('description', sa.Text(), nullable=True),
        sa.PrimaryKeyConstraint('id')
    )
    
    op.create_table(
        'promises',
        sa.Column('id', sa.String(length=128), nullable=False),
        sa.Column('title', sa.String(length=512), nullable=False),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('categoryId', sa.String(length=128), nullable=True),
        sa.Column('status', sa.String(length=64), nullable=True, server_default='pending'),
        sa.Column('progress', sa.Integer(), nullable=True, server_default='0'),
        sa.Column('featured', sa.Boolean(), nullable=True, server_default='false'),
        sa.Column('priority', sa.String(length=64), nullable=True, server_default='medium'),
        sa.ForeignKeyConstraint(['categoryId'], ['categories.id'], ),
        sa.PrimaryKeyConstraint('id')
    )
    
    op.create_table(
        'analysis',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('promise_id', sa.String(length=128), nullable=True),
        sa.Column('progress_score', sa.Float(), nullable=True),
        sa.Column('status', sa.String(length=64), nullable=True),
        sa.Column('confidence_score', sa.Float(), nullable=True),
        sa.Column('summary', sa.Text(), nullable=True),
        sa.Column('reasoning', sa.Text(), nullable=True),
        sa.Column('analyzed_at', sa.DateTime(), nullable=True),
        sa.ForeignKeyConstraint(['promise_id'], ['promises.id'], ),
        sa.PrimaryKeyConstraint('id')
    )
    
    op.create_table(
        'evidence',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('promise_id', sa.String(length=128), nullable=True),
        sa.Column('source_title', sa.String(length=512), nullable=True),
        sa.Column('source_url', sa.String(length=1024), nullable=True),
        sa.Column('source_type', sa.String(length=64), nullable=True),
        sa.Column('extracted_text', sa.Text(), nullable=True),
        sa.Column('published_date', sa.DateTime(), nullable=True),
        sa.Column('credibility_score', sa.Float(), nullable=True),
        sa.ForeignKeyConstraint(['promise_id'], ['promises.id'], ),
        sa.PrimaryKeyConstraint('id')
    )
    
    op.create_table(
        'updates',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('promise_id', sa.String(length=128), nullable=True),
        sa.Column('title', sa.String(length=512), nullable=True),
        sa.Column('description', sa.Text(), nullable=True),
        sa.Column('source_url', sa.String(length=1024), nullable=True),
        sa.Column('verification_status', sa.String(length=64), nullable=True),
        sa.Column('created_at', sa.DateTime(), nullable=True),
        sa.ForeignKeyConstraint(['promise_id'], ['promises.id'], ),
        sa.PrimaryKeyConstraint('id')
    )


def downgrade() -> None:
    op.drop_table('updates')
    op.drop_table('evidence')
    op.drop_table('analysis')
    op.drop_table('promises')
    op.drop_table('categories')

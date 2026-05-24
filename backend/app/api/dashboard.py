from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from sqlalchemy import select, func
from app.db import models

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


@router.get("/stats")
async def stats(db: AsyncSession = Depends(get_db)):
    total_q = await db.execute(select(func.count(models.Promise.id)))
    total = total_q.scalar_one()
    # simple counts by status
    status_q = await db.execute(select(models.Analysis.status, func.count(models.Analysis.id)).group_by(models.Analysis.status))
    status_counts = {r[0]: r[1] for r in status_q.all()}
    return {"total_promises": total, "status_counts": status_counts}

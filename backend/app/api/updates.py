from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.db import models
from sqlalchemy import select

router = APIRouter(prefix="/updates", tags=["updates"])


@router.get("/latest")
async def latest_updates(db: AsyncSession = Depends(get_db)):
    q = await db.execute(select(models.Update).order_by(models.Update.created_at.desc()).limit(20))
    return q.scalars().all()


@router.post("/")
async def post_update(update: dict, db: AsyncSession = Depends(get_db)):
    obj = models.Update(**update)
    db.add(obj)
    await db.commit()
    await db.refresh(obj)
    return obj

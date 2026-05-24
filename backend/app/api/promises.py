from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.schemas.promise_schemas import PromiseCreate, PromiseRead
from app.db import models
from sqlalchemy import select

router = APIRouter(prefix="/promises", tags=["promises"])


@router.get("/", response_model=list[PromiseRead])
async def list_promises(db: AsyncSession = Depends(get_db)):
    print("Fetching promises from the database...")
    q = await db.execute(select(models.Promise))
    rows = q.scalars().all()
    return rows


@router.get("/{promise_id}", response_model=PromiseRead)
async def get_promise(promise_id: str, db: AsyncSession = Depends(get_db)):
    print("Fetching promise from the database...1")
    q = await db.get(models.Promise, promise_id)
    if not q:
        raise HTTPException(status_code=404, detail="Promise not found")
    return q


@router.post("/", response_model=PromiseRead)
async def create_promise(payload: PromiseCreate, db: AsyncSession = Depends(get_db)):
    obj = models.Promise(**payload.model_dump())
    db.add(obj)
    await db.commit()
    await db.refresh(obj)
    return obj

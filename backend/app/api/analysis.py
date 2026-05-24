from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.db.session import get_db
from app.db import models
from sqlalchemy import select
from app.schemas.analysis_schemas import AnalysisRead
from app.services.pipeline import analyze_promise
from app.workers.tasks import analyze_promise_task
from app.core.config import settings

router = APIRouter(prefix="/analysis", tags=["analysis"])


@router.get("/{promise_id}", response_model=list[AnalysisRead])
async def get_analysis(promise_id: str, db: AsyncSession = Depends(get_db)):
    q = await db.execute(select(models.Analysis).where(models.Analysis.promise_id == promise_id))
    rows = q.scalars().all()
    return rows


@router.post("/run/{promise_id}")
async def run_analysis(promise_id: str, db: AsyncSession = Depends(get_db)):
    """Run analysis for a single promise. If Celery/Redis is configured, enqueue; otherwise run inline."""
    # If a broker/back-end is configured, enqueue the Celery task
    if settings.CELERY_BROKER_URL or settings.REDIS_URL:
        analyze_promise_task.delay(promise_id)
        return {"status": "scheduled", "promise_id": promise_id}

    # Otherwise run analysis synchronously (inline)
    promise = await db.get(models.Promise, promise_id)
    if not promise:
        raise HTTPException(status_code=404, detail="Promise not found")
    analysis = await analyze_promise(promise, db)
    return {"status": "done", "analysis_id": analysis.id}


@router.post("/run-all")
async def run_all(db: AsyncSession = Depends(get_db)):
    """Run analysis for all promises. Enqueue if broker present, otherwise run inline."""
    if settings.CELERY_BROKER_URL or settings.REDIS_URL:
        from app.workers.tasks import analyze_all_promises

        analyze_all_promises.delay()
        return {"status": "scheduled"}

    q = await db.execute(select(models.Promise))
    promises = q.scalars().all()
    results = []
    for p in promises:
        r = await analyze_promise(p, db)
        results.append(r.id)
    return {"status": "done", "analyses": results}

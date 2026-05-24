from app.workers.celery_app import celery
from app.db.session import AsyncSessionLocal
from sqlalchemy.ext.asyncio import AsyncSession
from app.db import models
from sqlalchemy import select
from app.services.pipeline import analyze_promise
import asyncio


@celery.task(name="analyze_promise")
def analyze_promise_task(promise_id: str):
    """Celery tasks run in a sync worker; create an asyncio loop to run async pipeline."""
    async def _run():
        async with AsyncSessionLocal() as db:
            promise = await db.get(models.Promise, promise_id)
            if not promise:
                return {"error": "not found"}
            res = await analyze_promise(promise, db)
            return {"analysis_id": res.id}

    return asyncio.run(_run())


@celery.task(name="analyze_all_promises")
def analyze_all_promises():
    async def _run_all():
        async with AsyncSessionLocal() as db:
            q = await db.execute(select(models.Promise))
            promises = q.scalars().all()
            results = []
            for p in promises:
                r = await analyze_promise(p, db)
                results.append(r.id)
            return {"analyses": results}

    return asyncio.run(_run_all())

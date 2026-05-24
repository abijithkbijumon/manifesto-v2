"""Helper to run analysis pipeline for a given promise id locally (no Celery)."""
import asyncio
import sys

from app.db.session import AsyncSessionLocal
from app.db import models
from app.services.pipeline import analyze_promise


async def main(promise_id: str):
    async with AsyncSessionLocal() as db:
        promise = await db.get(models.Promise, promise_id)
        if not promise:
            print(f"Promise not found: {promise_id}")
            return
        print(f"Running analysis for: {promise.title}")
        res = await analyze_promise(promise, db)
        print(f"✓ Analysis created (id={res.id})")
        print(f"  Score: {res.progress_score}")
        print(f"  Status: {res.status}")
        print(f"  Summary: {res.summary[:200] if res.summary else 'N/A'}...")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python run_analysis.py <promise_id>")
        print("Example: python run_analysis.py prm_001")
        sys.exit(1)
    pid = sys.argv[1]
    asyncio.run(main(pid))

from app.services.search_service import search_service
from app.services.evidence_service import evidence_service
from app.services.ai_service import ai_service
from app.db import models
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from typing import List


PROMPT_TEMPLATE = '''You are an impartial civic-policy analysis AI.

MANIFESTO PROMISE:
{promise}

CATEGORY:
{category}

PREVIOUS STATUS:
{previous_status}

EVIDENCE:
{evidence}

Analyze and return JSON only with keys: progress_score, status, confidence_score, summary, reasoning
'''


async def analyze_promise(promise: models.Promise, db: AsyncSession, previous_status: str | None = None):
    # build queries from promise title and description
    q = f"{promise.title} {promise.description or ''}"
    hits = await search_service.search_web(q, limit=6)
    evidences = await evidence_service.extract_from_hits(hits)

    # compile evidence text
    evidence_text = "\n---\n".join(f"{e['source_url']}\n{(e['extracted_text'] or '')[:2000]}" for e in evidences)

    prompt = PROMPT_TEMPLATE.format(
        promise=promise.description or promise.title,
        category=promise.categoryId,
        previous_status=previous_status or promise.status or "Pending",
        evidence=evidence_text or "No evidence found"
    )

    ai_result = await ai_service.analyze(prompt)
    # parse ai_result['message'] expecting JSON — in production add robust parser
    try:
        import json
        parsed = json.loads(ai_result["message"]) if ai_result.get("message") else {}
    except Exception:
        parsed = {
            "summary": ai_result.get("message"),
            "progress_score": None,
            "status": "Under Review",
            "confidence_score": 0.0,
            "reasoning": ai_result.get("message")
        }

    # persist Analysis and Evidence
    # save evidences
    for ev in evidences:
        source_id = None
        url = ev.get("source_url")
        if url:
            existing = await db.execute(select(models.Source).where(models.Source.url == url))
            source = existing.scalar_one_or_none()
            if source is None:
                source = models.Source(
                    url=url,
                    title=ev.get("source_title"),
                    source_type=ev.get("source_type"),
                )
                db.add(source)
                await db.flush()
            source_id = source.id

        obj = models.Evidence(
            promise_id=promise.id,
            source_id=source_id,
            source_title=ev.get("source_title"),
            source_url=ev.get("source_url"),
            source_type=ev.get("source_type"),
            extracted_text=ev.get("extracted_text")
        )
        db.add(obj)

    analysis_obj = models.Analysis(
        promise_id=promise.id,
        progress_score=parsed.get("progress_score"),
        status=parsed.get("status"),
        confidence_score=parsed.get("confidence_score"),
        summary=parsed.get("summary"),
        reasoning=parsed.get("reasoning"),
    )
    db.add(analysis_obj)
    await db.commit()
    await db.refresh(analysis_obj)
    return analysis_obj

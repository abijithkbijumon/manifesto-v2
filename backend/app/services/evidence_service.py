from typing import List
from app.services.scraping_service import scrape_url


class EvidenceService:
    async def extract_from_hits(self, hits: List[dict]) -> List[dict]:
        """Given search hits (title/url/snippet), scrape and rank evidence."""
        results = []
        for hit in hits:
            url = hit.get("link") or hit.get("url")
            if not url:
                continue
            scraped = await scrape_url(url)
            results.append({
                "source_title": scraped.get("title") or hit.get("title"),
                "source_url": url,
                "extracted_text": scraped.get("text"),
                "source_type": hit.get("source") or "web",
            })
        # simple ranking placeholder: keep as-is
        return results


evidence_service = EvidenceService()

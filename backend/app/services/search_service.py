import httpx
from app.core.config import settings


class SearchService:
    def __init__(self):
        self.serper_key = settings.SERPER_API_KEY
        self.tavily_key = settings.TAVILY_API_KEY

    async def search_web(self, query: str, limit: int = 10) -> list[dict]:
        """Search the web using configured provider. Returns list of hits with title/url/snippet."""
        if self.serper_key:
            return await self._serper_search(query, limit)
        if self.tavily_key:
            return await self._tavily_search(query, limit)
        # fallback: simple Google via Serper-like public API not configured
        return []

    async def _serper_search(self, query: str, limit: int):
        url = "https://google.serper.dev/search"
        headers = {"X-API-KEY": self.serper_key}
        async with httpx.AsyncClient() as client:
            r = await client.post(url, json={"q": query, "num": limit}, headers=headers, timeout=30)
            r.raise_for_status()
            data = r.json()
            # normalize results
            return data.get("organic", [])

    async def _tavily_search(self, query: str, limit: int):
        # tavily public integration placeholder
        url = "https://api.tavily.com/search"
        headers = {"Authorization": f"Bearer {self.tavily_key}"}
        async with httpx.AsyncClient() as client:
            r = await client.get(url, params={"q": query, "limit": limit}, headers=headers, timeout=30)
            r.raise_for_status()
            return r.json().get("results", [])


search_service = SearchService()

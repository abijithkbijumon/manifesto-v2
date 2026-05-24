import os
import httpx
from app.core.config import settings


class AIService:
    def __init__(self):
        self.api_key = settings.OPENAI_API_KEY or os.getenv("OPENAI_API_KEY")
        self.model = "gpt-4o-mini"  # placeholder; choose model per account

    async def analyze(self, prompt: str) -> dict:
        """Call OpenAI Chat Completions (simple async POST). Returns parsed JSON response."""
        if not self.api_key:
            raise RuntimeError("OPENAI_API_KEY not configured")

        url = "https://api.openai.com/v1/chat/completions"
        headers = {"Authorization": f"Bearer {self.api_key}", "Content-Type": "application/json"}
        payload = {
            "model": self.model,
            "messages": [{"role": "system", "content": "You are an impartial civic-policy analysis AI."}, {"role": "user", "content": prompt}],
            "temperature": 0.0,
            "max_tokens": 1500,
        }
        async with httpx.AsyncClient(timeout=60) as client:
            r = await client.post(url, json=payload, headers=headers)
            r.raise_for_status()
            data = r.json()
            # extract assistant message
            msg = data.get("choices", [])[0].get("message", {}).get("content", "")
            return {"raw": data, "message": msg}


ai_service = AIService()

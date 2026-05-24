import httpx
from bs4 import BeautifulSoup
from playwright.async_api import async_playwright
from typing import Optional


async def fetch_http(url: str, timeout: int = 20) -> Optional[str]:
    async with httpx.AsyncClient(timeout=timeout) as client:
        r = await client.get(url)
        if r.status_code == 200:
            return r.text
    return None


async def scrape_url(url: str) -> dict:
    """Try fast HTTP fetch and parse. If page is heavily JS-driven, fallback to Playwright."""
    html = await fetch_http(url)
    if html:
        soup = BeautifulSoup(html, "html.parser")
        text = "\n".join(p.get_text(strip=True) for p in soup.find_all("p"))
        title = soup.title.string if soup.title else ""
        return {"title": title, "text": text, "url": url}

    # fallback to Playwright
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        await page.goto(url, wait_until="networkidle")
        content = await page.content()
        await browser.close()
        soup = BeautifulSoup(content, "html.parser")
        text = "\n".join(p.get_text(strip=True) for p in soup.find_all("p"))
        title = soup.title.string if soup.title else ""
        return {"title": title, "text": text, "url": url}

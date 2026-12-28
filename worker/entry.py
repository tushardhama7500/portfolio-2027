"""FastAPI backend for the portfolio, running on Cloudflare Python Workers."""

from collections import Counter, defaultdict
from email.utils import parsedate_to_datetime
from xml.etree import ElementTree

from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse
from workers import asgi, fetch

from snapshot import ACTIVITY, ARTICLES

GITHUB_USER = "tushardhama7500"
MEDIUM_USER = "tushardhama3"
EDGE_TTL = 3600
MAX_PAGES = 5

app = FastAPI(docs_url=None, redoc_url=None, openapi_url=None)


def reply(data: dict, live: bool) -> JSONResponse:
    # Cache fallback answers briefly so live data returns soon after an outage.
    max_age = EDGE_TTL if live else 60
    return JSONResponse(
        {**data, "live": live},
        headers={"Cache-Control": f"public, max-age={max_age}"},
    )


async def get(url: str, headers: dict):
    response = await fetch(
        url,
        headers=headers,
        cf={"cacheEverything": True, "cacheTtlByStatus": {"200-299": EDGE_TTL, "300-599": 0}},
    )
    if response.status != 200:
        raise RuntimeError(f"{url} returned {response.status}")
    return response


@app.get("/api/health")
async def health():
    return {"status": "ok"}


@app.get("/api/activity")
async def activity(request: Request):
    """Public commits per month, split by the main language of their repository."""
    headers = {"User-Agent": "portfolio-worker", "Accept": "application/vnd.github+json"}
    # Optional secret. Without it GitHub's anonymous rate limit applies.
    token = getattr(request.scope.get("env"), "GITHUB_TOKEN", None)
    if token:
        headers["Authorization"] = f"Bearer {token}"
    try:
        api = "https://api.github.com"
        repos = await (await get(f"{api}/users/{GITHUB_USER}/repos?per_page=100", headers)).json()
        languages = {r["name"]: r["language"] or "Other" for r in repos}
        months = defaultdict(Counter)
        search = f"{api}/search/commits?q=author:{GITHUB_USER}&sort=author-date&order=desc&per_page=100"
        for page in range(1, MAX_PAGES + 1):
            found = await (await get(f"{search}&page={page}", headers)).json()
            for item in found["items"]:
                month = item["commit"]["author"]["date"][:7]
                months[month][languages.get(item["repository"]["name"], "Other")] += 1
            if page * 100 >= found["total_count"]:
                break
        return reply({"months": dict(sorted(months.items()))}, live=True)
    except Exception as error:
        print(f"github fetch failed: {error!r}")
        return reply(ACTIVITY, live=False)


@app.get("/api/articles")
async def articles():
    try:
        response = await get(f"https://medium.com/feed/@{MEDIUM_USER}", {"User-Agent": "portfolio-worker"})
        root = ElementTree.fromstring(await response.text())
        items = [
            {
                "title": item.findtext("title", "").strip(),
                "url": item.findtext("link", "").split("?")[0],
                "date": parsedate_to_datetime(item.findtext("pubDate")).date().isoformat(),
            }
            for item in root.iter("item")
        ]
        if not items:
            raise RuntimeError("feed had no items")
        return reply({"articles": items[:6]}, live=True)
    except Exception as error:
        print(f"medium fetch failed: {error!r}")
        return reply({"articles": ARTICLES}, live=False)


@app.api_route("/api/{path:path}")
async def not_found(path: str):
    return JSONResponse({"error": "not found"}, status_code=404)


Default = asgi.entrypoint(app)

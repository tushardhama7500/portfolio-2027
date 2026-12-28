# Portfolio

Personal portfolio: React (Vite) frontend and a Python (FastAPI) API, deployed together as one Cloudflare Worker.

```
web/            React app
worker/         Python Worker: /api/activity, /api/articles, /api/health
scripts/        vendor.py installs the Worker's Python packages
public/         static files copied into the build
wrangler.jsonc  Cloudflare config
```

## Requirements

Node 22+ and [uv](https://docs.astral.sh/uv/).

## Run locally

```sh
npm install
npm run preview        # build, install Python packages, serve on http://localhost:8787
```

For live reload, keep `npm run preview` running and start `npm run dev` in a second terminal.
It serves the React app and forwards `/api` to port 8787.

## Deploy

```sh
npx wrangler login     # once; opens the browser
npm run deploy
```

Wrangler prints the `https://tushar-portfolio.<your-subdomain>.workers.dev` address.
To use your own domain, add it under the Worker's Settings → Domains & Routes.

Optional, if the commit charts often shows the saved snapshot (anonymous rate limit):

```sh
npx wrangler secret put GITHUB_TOKEN   # a fine-grained token with public read access only
```

## Editing content

All text is in `web/src/content.js`. The fallback data for GitHub and Medium is in `worker/snapshot.py`.

## Timeline videos

The clips in `public/videos/` are recorded from the animations in `scripts/videos/scenes.js`.
After changing a scene, record them again:

```sh
npm install --no-save puppeteer
node scripts/make-videos.mjs            # all, or name some: node scripts/make-videos.mjs zippee
```

## Why not `pywrangler`?

`pywrangler` currently fails on Windows while installing packages
([workers-py#270](https://github.com/cloudflare/workers-py/issues/270)). `scripts/vendor.py` does that step
with plain uv, and standard Wrangler does the rest. It uses Python 3.13, selected by the
`compatibility_date` in `wrangler.jsonc`; do not move that date past `2026-09-07` without updating the script.

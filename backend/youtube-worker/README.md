# Unisky YouTube Backend (Cloudflare Worker + KV)

Lightweight serverless backend for automatic YouTube channel syncing compatible with the static GitHub Pages frontend.

## Features
- Stores `YOUTUBE_API_KEY` and `ADMIN_SECRET` securely as Cloudflare Secrets (never in frontend code).
- Resolves any pasted YouTube channel URL (`/@handle`, `/channel/UC...`, `/user/...`, `/c/...`).
- Fetches channel name, profile avatar, and latest uploads via YouTube Data API v3 (`channels.list`, `playlistItems.list`, `videos.list` — minimal quota usage).
- Classifies **Long Videos** vs. **YouTube Shorts** using `contentDetails.duration`, `#shorts` metadata, and server-side `/shorts/{id}` verification.
- Caches feed in Cloudflare KV and refreshes automatically every **6 hours** (`0 */6 * * *`).

## Setup & Deploy

```bash
cd backend/youtube-worker
npm install
npx wrangler login
npx wrangler kv namespace create YOUTUBE_CACHE
```

1. Copy the returned `id` into `wrangler.toml` under `[[kv_namespaces]]`.
2. Add your private secrets:

```bash
npx wrangler secret put YOUTUBE_API_KEY
npx wrangler secret put ADMIN_SECRET
```

3. Deploy the Worker:

```bash
npm run deploy
```

4. Copy the deployed Worker URL (e.g. `https://unisky-youtube-worker.<subdomain>.workers.dev`) and add it as a GitHub Repository Variable:
   - GitHub Repo → **Settings → Secrets and variables → Actions → Variables**
   - Name: `NEXT_PUBLIC_YOUTUBE_API_URL`
   - Value: `https://unisky-youtube-worker.<subdomain>.workers.dev`

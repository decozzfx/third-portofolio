# Deploy (Cloudflare Pages)

Static `dist/` plus a Pages Function (`functions/wa/[loc].ts`) that counts WhatsApp clicks and redirects to wa.me.

## Pages project

- Build command: `npm run build`
- Build output directory: `dist`
- Node version: read from `.nvmrc` (24). If needed, set env var `NODE_VERSION=24`.
- Custom domains: add `decoz.id` and `www.decoz.id` under Custom domains.
- `wrangler.toml` (repo root) is the source of config, including the Analytics Engine binding.

## Page views

Pages project -> Metrics -> enable **Web Analytics**. Cloudflare injects the beacon automatically; there is no script tag in the code. The privacy page (`/kebijakan-privasi`) states Cloudflare Web Analytics is active, so the Web Analytics toggle must be ON before going live.

## WhatsApp click counts

- Production links point to `/wa/<location>?text=...`; the function logs one data point (`WA_CLICKS` binding, dataset `decoz_wa_clicks`) and 302s to `https://wa.me/<number>`.
- Analytics Engine must be enabled once on the account (Workers & Pages -> Analytics Engine). The binding comes from `wrangler.toml`; if the dashboard does not pick it up, add it under Settings -> Bindings.
- WaCta links use `rel="noreferrer"`, so the referer blob is empty for those clicks; per-location counts are the reliable metric.
- Local dev (`npm run dev`) does not run Functions; links go straight to wa.me and are not counted.

Read the counts (token needs **Account Analytics: Read**):

```bash
CF_ACCOUNT_ID=... CF_API_TOKEN=... npm run wa-stats        # last 30 days
CF_ACCOUNT_ID=... CF_API_TOKEN=... npm run wa-stats -- 7   # last 7 days
```

## Checks

```bash
node scripts/wa-redirect.check.mjs
```

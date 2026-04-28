# Streetside Jakarta

Live editorial map of Jakarta's public CCTV cameras. Built as a newspaper-style frontend over the [molecool.id](https://molecool.id/) and [jakarta.go.id](https://jakarta.go.id/) public CCTV feeds.

**Live:** [streetside.mugnimaestra.dev](https://streetside.mugnimaestra.dev)

## Stack

- SvelteKit 2 + Svelte 5 (runes)
- Tailwind CSS 4
- Cloudflare Workers (`@sveltejs/adapter-cloudflare`) with KV-backed image cache
- TypeScript

## Local development

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run build
npx wrangler deploy
```

Requires a Cloudflare account with the `streetside` worker, the `CACHE` KV namespace, and the `streetside.mugnimaestra.dev` custom domain configured (see `wrangler.jsonc`).

## Project structure

- `src/routes/` — SvelteKit pages and API endpoints (`/feed.xml`, `/sitemap.xml`, `/changes`, `/dispatch`, `/camera/[id]`, etc.)
- `src/lib/` — shared components, server utilities, dispatch post manifest
- `static/` — fonts, OG card, PWA manifest, robots.txt, llms.txt
- `_headers` — Cloudflare static asset Cache-Control rules
- `warmer/` — separate Cloudflare Worker that warms the camera image cache
- `docs/` — operational notes
- `GEO-AUDIT-REPORT*.md` — public GEO/SEO audit reports tracking site optimization

## Author

Mugni Hadi · [mugnimaestra.dev](https://mugnimaestra.dev) · [@mugnimaestra](https://github.com/mugnimaestra)

## License

MIT

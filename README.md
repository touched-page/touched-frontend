<div align="center">

# touched-frontend

**Zero-database customizable Vercel blog & media library template + `<touched-work-card>` Web Component for [touched.page](https://touched.page) and [touched-node](https://github.com/touched-page/touched-node).**

[![CI](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml) [![Template](https://img.shields.io/badge/template-Vercel%20Zero--DB-2563EB)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3B82F6)](./LICENSE) [![Docs](https://img.shields.io/badge/docs-touched--page.github.io-0F172A)](https://touched-page.github.io/guide/frontend)

English | [简体中文](./README.zh-CN.md) | [Frontend Guide](https://touched-page.github.io/guide/frontend) | [Architecture](https://touched-page.github.io/guide/architecture) | [Open Protocol](https://touched-page.github.io/guide/protocol)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/en/library-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/en/library-light.png" />
  <img alt="touched.page Personal Media Library aesthetic reference" src="https://touched-page.github.io/screenshots/en/library-light.png" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/en/topic-share-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/en/topic-share-light.png" />
  <img alt="touched.page /t/:id Gallery Pill Tier Wall with 96px pill lane and 88x132px posters" src="https://touched-page.github.io/screenshots/en/topic-share-light.png" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/en/article-reader-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/en/article-reader-light.png" />
  <img alt="touched.page native post reader with live-hydrated inline <touched-work-card> embeds" src="https://touched-page.github.io/screenshots/en/article-reader-light.png" />
</picture>

---

## Why `touched-frontend` Exists

Your domain and typography should never be tied to one hosted skin. `touched-frontend` separates **presentation** from **storage** (see [Architecture & Open-Core](https://touched-page.github.io/guide/architecture)): keep your library, Tab 3 personal overlays, and posts on `touched.page` or your self-hosted `touched-node`, and ship any custom look on Vercel with zero database ops.

- **Pure Carbon Gallery Dark (`#09090B`) & Porcelain Light (`#F4F5F8`) aesthetic**: Follows `touched.page` design tokens—neutral carbon canvas with `1px` top specular highlights so 2:3 artwork leads, `color-scheme: only light` in Light mode, strictly 2 concepts (**Reviews** + **Posts**, excluding unrated/`ready` works from public reviews), gallery pill tier walls, and verified circular source badges across `84` authoritative sources.
- **Server-side key isolation**: `TOUCHED_API_KEY` stays strictly in server functions—never bundled into browser JS.
- **Cloud or Self-Hosted**: Switch between `https://touched.page` and your own `touched-node` by changing two env vars.
- **Built-in `<touched-work-card>`**: Builds the same zero-dependency Shadow DOM Web Component (`public/widgets.browser.js`) used inside native `touched.page` posts (live-hydrated inline `<touched-work-card>`) for Hugo, Astro, Hexo, WordPress, or plain HTML.

## Architecture

```mermaid
flowchart LR
  Visitor["Reader Browser"] --> Vercel["touched-frontend (Vercel SSR)"]
  Vercel -- "Server-side TOUCHED_API_KEY" --> Upstream["touched.page Cloud or touched-node"]
  Upstream -- "Scoped /api/me/space JSON" --> Vercel
  Blog["External Blog (Hugo / Astro / Hexo)"] --> Widget["<touched-work-card> Web Component"]
```

## 1-Click Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL&envDescription=Server-side%20scoped%20API%20key%20(read%3Aself)%20or%20touched-node%20OWNER_KEY&project-name=my-touched-site)

Or click **Use this template** on GitHub and import your fork into Vercel. Point it at **either** backend using server-side environment variables (never add `NEXT_PUBLIC_` prefixes):

| Variable | Option A: `touched.page` Cloud | Option B: Self-Hosted `touched-node` |
| --- | --- | --- |
| `TOUCHED_API_BASE_URL` | `https://touched.page` | `https://library.example.com` (your node origin) |
| `TOUCHED_API_KEY` | Scoped `read:self` key (`tp_live_...`) from `/settings` | Node `.env` `OWNER_KEY` (`tp_live_...`) |
| `TOUCHED_CACHE_TTL_SECONDS` | `30` (optional; `300s` stale fallback) | `30` (optional; `300s` stale fallback) |

Copy-ready `.env.example` snippet:

```dotenv
TOUCHED_API_BASE_URL=https://touched.page
TOUCHED_API_KEY=tp_live_your_key_here
TOUCHED_CACHE_TTL_SECONDS=30
```

Deployed routes include `/` (`Me`), `/?tab=blog` (`Posts`), `/?tab=library` (`Library`), `/posts/:id`, and `/rss.xml`.

## Embed `<touched-work-card>` in Any Blog

Run `pnpm run build:widgets` to emit `public/widgets.browser.js`, then drop cards into any static or dynamic site:

```html
<script src="https://your-site.example/widgets.browser.js" defer></script>

<touched-work-card
  work-title="Disco Elysium"
  category="game"
  rating="5"
  status="2nd playthrough done"
  note="Died trying to grab my tie in the first ten minutes. Still the sharpest branching dialogue I have ever played."
  work-url="https://store.steampowered.com/app/632470/"
  discuss-url="https://touched.page/works/k7m4p9x2"
></touched-work-card>
```

## Local Development (Node 20+ / pnpm 10)

```bash
cp .env.example .env
pnpm install --frozen-lockfile
pnpm build
pnpm dev
```

Customize `src/styles.ts`, `src/styles-sections.ts`, and `src/components/*.ts` freely.

## Ecosystem

| Repository | License | Role | Docs & Tools |
| --- | --- | --- | --- |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | `AGPL-3.0` | Single-user self-hosted Personal Media Library & blog (Reviews + Posts) with `/t/:id` topics, `/mcp`, embedded PGlite / PostgreSQL, and optional [`catalog-edge`](https://github.com/touched-page/catalog-edge) integration | [Self-Hosting](https://touched-page.github.io/guide/self-hosting) · [Architecture](https://touched-page.github.io/guide/architecture) |
| [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) | `AGPL-3.0` | Standalone Cloudflare Worker for 84-site SSRF-hardened URL metadata extraction (`/v1/extract`), keyless & CJK book federated search, and optional HMAC `catalogSig` signing (zero runtime deps) | [1-Click Deploy](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge) · [Architecture](https://touched-page.github.io/guide/architecture) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | `AGPL-3.0` | Optional Chrome / Edge (MV3) companion for Cloudflare/login-walled sites & 1-click capture while browsing (`84` verified sources + `v1.2.0` 12-site / 14-rule starter pack with safe circular badges) | [Extension Guide](https://touched-page.github.io/guide/extension) · [Rule Validator](https://touched-page.github.io/guide/extension#interactive-rule-pack-validator) |
| [`touched-page/touched-android`](https://github.com/touched-page/touched-android) | `AGPL-3.0` | Lightweight Android thin-shell (`touched`) complementing Mobile PWA `/share` & [`catalog-edge`](https://github.com/touched-page/catalog-edge) with `ACTION_SEND`, zero-CORS on-device bridge & native Soft-Nav shell | [Android Shell](https://touched-page.github.io/guide/android) · [Preview APK](https://github.com/touched-page/touched-android/releases/download/v0.1.0-preview.1/touched-android-v0.1.0-preview.1.apk) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | `Apache-2.0` | Zero-DB Vercel personal blog (`Me · Posts · Library`) & `<touched-work-card>` Web Component | [Frontend Guide](https://touched-page.github.io/guide/frontend) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | `Apache-2.0` | Community declarative site-rules registry (`registry.json` + automated ReDoS/badge/schema validator) | [Submit Rule PR](https://touched-page.github.io/guide/extension#submit-a-site-rule-pr) |
| [`touched-page/mcp`](https://github.com/touched-page/mcp) | `Apache-2.0` | Official Model Context Protocol (MCP) server (Remote Streamable HTTP `/mcp` + local `stdio` CLI) with 12 safe tools | [MCP Guide](https://touched-page.github.io/guide/mcp) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | `Apache-2.0` | Official site, manifesto, Open-Core architecture, `touched.json v1` playground & badge/rule validator | [Live Docs](https://touched-page.github.io/) · [Playground](https://touched-page.github.io/guide/protocol#interactive-protocol-playground) |
| [`touched-page/.github`](https://github.com/touched-page/.github) | `Apache-2.0` | Organization profile, 9-repo ecosystem index & community standards | [EN Profile](https://github.com/touched-page) · [简体中文](https://github.com/touched-page/.github/blob/main/profile/README.zh-CN.md) |

## Contributing & License

Read [CONTRIBUTING.md](./CONTRIBUTING.md) to propose new themes or widget refinements. Released under the [Apache License 2.0](./LICENSE) with [NOTICE](./NOTICE).

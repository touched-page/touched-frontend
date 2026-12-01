<div align="center">

# touched-frontend

**Zero-database customizable frontend template (Vercel) & `<touched-work-card>` Web Component for [touched.page](https://touched.page) and [touched-node](https://github.com/touched-page/touched-node).**

[![CI](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml) [![Template](https://img.shields.io/badge/template-Vercel%20Zero--DB-2563EB)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL) [![License: MIT](https://img.shields.io/badge/license-MIT-3B82F6)](./LICENSE) [![Docs](https://img.shields.io/badge/docs-touched--page.github.io-0F172A)](https://touched-page.github.io/guide/frontend)

English | [简体中文](./README.zh-CN.md) | [Full Documentation](https://touched-page.github.io/guide/frontend)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/library-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/library-light.png" />
  <img alt="touched.page Personal Media Library aesthetic reference" src="https://touched-page.github.io/screenshots/library-light.png" />
</picture>

---

## Why `touched-frontend` Exists

Your Personal Media Library and essays should not be locked to a single hosted layout. `touched-frontend` separates **presentation** from **storage**: keep your works, 5-tier rankings, theme lists, and posts on `touched.page` or a self-hosted `touched-node`, and deploy your own domain and custom typography on Vercel with zero database maintenance.

- **Server-side key isolation**: `TOUCHED_API_KEY` stays strictly inside server functions—never bundled into browser JavaScript.
- **Works with Cloud or Self-Hosted**: Point `TOUCHED_API_BASE_URL` at `https://touched.page` or your own `touched-node` origin.
- **Built-in `<touched-work-card>`**: Generates a zero-dependency Shadow DOM Web Component (`public/widgets.browser.js`) for Hugo, Astro, Hexo, WordPress, or plain HTML.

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

Or click **Use this template** on GitHub and import your fork into Vercel:

1. **Obtain a server-side key**:
   - For `touched.page` Cloud: create a `read:self` API key (`tp_live_...`) under `https://touched.page/settings`.
   - For self-hosted [`touched-node`](https://github.com/touched-page/touched-node): use your node `.env` `OWNER_KEY`.
2. **Configure server-side environment variables** (never add `NEXT_PUBLIC_` prefixes):

| Variable | Purpose | Default |
| --- | --- | --- |
| `TOUCHED_API_KEY` | Scoped `read:self` key or `touched-node` `OWNER_KEY` | required |
| `TOUCHED_API_BASE_URL` | Upstream origin (`https://touched.page` or your self-hosted node) | `https://touched.page` |
| `TOUCHED_CACHE_TTL_SECONDS` | In-memory SWR cache TTL in seconds (`300s` stale fallback) | `30` |

3. Deployed routes include `/` (`Me`), `/?tab=blog` (`Posts`), `/?tab=library` (`Library`), `/posts/:id`, and `/rss.xml`.

## Embed `<touched-work-card>` in Any Blog

Run `pnpm run build:widgets` to emit `public/widgets.browser.js`, then embed cards anywhere:

```html
<script src="https://your-site.example/widgets.browser.js" defer></script>

<touched-work-card
  work-title="Disco Elysium"
  category="game"
  rating="5"
  status="Second playthrough"
  note="Every inner voice fights to preserve a sliver of dignity in the rain."
  work-url="https://store.steampowered.com/app/632470/"
  discuss-url="https://touched.page/works/k7m4p9x2"
></touched-work-card>
```

## Local Development (Node 20+ / pnpm 10)

```bash
cp .env.example .env
# Fill in TOUCHED_API_KEY and TOUCHED_API_BASE_URL
pnpm install --frozen-lockfile
pnpm build
pnpm dev
```

Edit `src/styles.ts`, `src/styles-sections.ts`, and `src/components/*.ts` to tailor layout, fonts, and colors.

## Ecosystem

| Repository | Role | Docs |
| --- | --- | --- |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | Single-user self-hosted Personal Media Library, blog & open-protocol node (Docker + embedded PGlite / PostgreSQL) | [Self-Hosting](https://touched-page.github.io/guide/self-hosting) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | Zero-DB Vercel personal blog & library template + `<touched-work-card>` Web Component | [Frontend & Embeds](https://touched-page.github.io/guide/frontend) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | Chrome / Edge Manifest V3 1-click capture extension & 12-site starter rule pack | [Extension Guide](https://touched-page.github.io/guide/extension) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | Community declarative site-rules registry (`registry.json` + automated security validator) | [Submit Rule PR](https://touched-page.github.io/guide/extension#submit-a-site-rule-pr) |
| [`touched-page/touched-android`](https://github.com/touched-page/touched-android) | Lightweight Android WebView thin-shell with `ACTION_SEND` share capture & zero-CORS native bridge | [Android Shell](https://touched-page.github.io/guide/android) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | Official website, manifesto, `touched.json v1` open protocol & bilingual developer docs | [Live Docs](https://touched-page.github.io/) |

## Contributing & License

Read [CONTRIBUTING.md](./CONTRIBUTING.md) to propose new themes or widget improvements. Released under the [MIT License](./LICENSE).

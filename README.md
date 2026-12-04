<div align="center">

# touched-frontend

Customizable personal blog and media library template for Vercel, plus an embeddable `<touched-work-card>` widget for any website.

[![CI](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml) [![Deploy with Vercel](https://img.shields.io/badge/template-Vercel-2563EB)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3B82F6)](./LICENSE) [![Docs](https://img.shields.io/badge/docs-touched--page.github.io-0F172A)](https://touched-page.github.io/guide/frontend)

English | [简体中文](./README.zh-CN.md) | [Frontend Guide](https://touched-page.github.io/guide/frontend) | [Open Protocol](https://touched-page.github.io/guide/protocol)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/en/article-reader-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/en/article-reader-light.png" />
  <img alt="Blog post with embedded work review cards" src="https://touched-page.github.io/screenshots/en/article-reader-light.png" />
</picture>

---

## What You Can Do

- **Run your own site with zero database ops**: Publish your profile, blog posts, media library, and `/rss.xml` on your own domain on Vercel.
- **Connect to cloud or self-hosted**: Pull data from either `https://touched.page` or your own [`touched-node`](https://github.com/touched-page/touched-node) by setting two environment variables.
- **Keep credentials private**: `TOUCHED_API_KEY` runs on the server only and is never sent to visitors' browsers.
- **Embed work cards anywhere**: Builds a standalone `<touched-work-card>` script (`public/widgets.browser.js`) you can drop into Hugo, Astro, Hexo, WordPress, or plain HTML.

## Quick Start (Vercel)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL&envDescription=Server-side%20scoped%20API%20key%20(read%3Aself)%20or%20touched-node%20OWNER_KEY&project-name=my-touched-site)

1. Create a read-only API key (`read:self`, starting with `tp_live_`) under `https://touched.page/settings` (or use your `touched-node` `OWNER_KEY`).
2. Click **Deploy with Vercel** above (or **Use this template**) and set these server-side environment variables:

```dotenv
TOUCHED_API_BASE_URL=https://touched.page
TOUCHED_API_KEY=tp_live_your_key_here
```

3. Deploy to get `/`, `/?tab=blog`, `/?tab=library`, `/posts/:id`, and `/rss.xml`, or run locally to customize the styles:

```bash
cp .env.example .env && pnpm install --frozen-lockfile && pnpm build && pnpm dev
```

## Embed `<touched-work-card>` on Any Blog

Run `pnpm run build:widgets` to generate `public/widgets.browser.js`, then embed a work card:

```html
<script src="https://your-site.example/widgets.browser.js" defer></script>

<touched-work-card
  work-title="Disco Elysium"
  category="game"
  rating="5"
  status="2nd playthrough done"
  note="Sharpest branching dialogue I have ever played."
  work-url="https://store.steampowered.com/app/632470/"
  discuss-url="https://touched.page/works/k7m4p9x2"
></touched-work-card>
```

## Documentation

- Main site: [https://touched.page](https://touched.page)
- Customization & widget attributes: [Online Frontend Guide](https://touched-page.github.io/guide/frontend)

## Ecosystem

| Repository | License | What it does | Docs |
| --- | --- | --- | --- |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | `AGPL-3.0` | Self-hosted personal media library and blog with Docker, RSS, `touched.json`, and built-in MCP | [Self-Hosting](https://touched-page.github.io/guide/self-hosting) |
| [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) | `AGPL-3.0` | Cloudflare Worker for searching public catalogs and reading work details from pasted links | [1-Click Deploy](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | `AGPL-3.0` | Optional Chrome and Edge extension for one-click saving and rating while browsing | [Extension Guide](https://touched-page.github.io/guide/extension) |
| [`touched-page/touched-android`](https://github.com/touched-page/touched-android) | `AGPL-3.0` | Lightweight Android app (`touched`) with share-to-save from other apps and node switching | [Android Guide](https://touched-page.github.io/guide/android) · [APK](https://github.com/touched-page/touched-android/releases/download/v0.1.0-preview.1/touched-android-v0.1.0-preview.1.apk) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | `Apache-2.0` | Customizable Vercel personal blog template and embeddable `<touched-work-card>` widget | [Frontend Guide](https://touched-page.github.io/guide/frontend) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | `Apache-2.0` | Community directory of plain-JSON site capture rules for the browser extension | [Submit a Rule](https://touched-page.github.io/guide/extension#submit-a-site-rule-pr) |
| [`touched-page/mcp`](https://github.com/touched-page/mcp) | `Apache-2.0` | Official MCP server connecting your library and taste profile to Claude, Cursor, and OpenCode | [MCP Guide](https://touched-page.github.io/guide/mcp) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | `Apache-2.0` | Official website, guides, open protocol docs, and browser tools | [Docs](https://touched-page.github.io/) · [Playground](https://touched-page.github.io/guide/protocol#interactive-protocol-playground) |
| [`touched-page/.github`](https://github.com/touched-page/.github) | `Apache-2.0` | Organization profile and repository directory | [Profile](https://github.com/touched-page) |

## License

Released under [Apache-2.0](./LICENSE) with [NOTICE](./NOTICE). See [CONTRIBUTING.md](./CONTRIBUTING.md) to contribute.

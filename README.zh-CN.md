<div align="center">

# touched-frontend

面向 [touched.page](https://touched.page) 与 [`touched-node`](https://github.com/touched-page/touched-node) 的 Vercel 个人博客与媒体库模板，附带可嵌入任意网页的 `<touched-work-card>` 作品卡片。

[![CI](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml) [![Deploy with Vercel](https://img.shields.io/badge/template-Vercel-2563EB)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3B82F6)](./LICENSE) [![Docs](https://img.shields.io/badge/docs-touched--page.github.io-0F172A)](https://touched-page.github.io/guide/frontend)

[English](./README.md) | 简体中文 | [前端与卡片文档](https://touched-page.github.io/zh/guide/frontend) | [开放协议](https://touched-page.github.io/zh/guide/protocol)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/zh/article-reader-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/zh/article-reader-light.png" />
  <img alt="随笔阅读页内嵌作品评价卡片" src="https://touched-page.github.io/screenshots/zh/article-reader-light.png" />
</picture>

---

## 核心功能

- **独立域名，免维护数据库**：在 Vercel 上发布你的个人主页、随笔、媒体库与 `/rss.xml`，样式与排版完全自由定制。
- **兼容主站与自建节点**：修改两个环境变量即可在 `https://touched.page` 与你的自建 [`touched-node`](https://github.com/touched-page/touched-node) 之间切换数据源。
- **密钥仅留在服务端**：`TOUCHED_API_KEY` 只在服务端读取，不会暴露给访客浏览器。
- **在任意博客嵌入作品卡片**：可构建零依赖的 `public/widgets.browser.js`，直接在 Hugo、Astro、Hexo、WordPress 或静态 HTML 页面里使用 `<touched-work-card>`。

## 三步快速部署（Vercel）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL&envDescription=Server-side%20scoped%20API%20key%20(read%3Aself)%20or%20touched-node%20OWNER_KEY&project-name=my-touched-site)

1. 在 `https://touched.page/settings` 生成一把只读密钥（勾选 `read:self`，以 `tp_live_` 开头）；对接自建 `touched-node` 则使用 `OWNER_KEY`。
2. 点击上方 **Deploy with Vercel**（或 **Use this template**），配置服务端环境变量：

```dotenv
TOUCHED_API_BASE_URL=https://touched.page
TOUCHED_API_KEY=tp_live_your_key_here
```

3. 部署完成后即可访问 `/`、`/?tab=blog`、`/?tab=library`、`/posts/:id` 与 `/rss.xml`；如需本地修改样式：

```bash
cp .env.example .env && pnpm install --frozen-lockfile && pnpm build && pnpm dev
```

## 在其他博客嵌入 `<touched-work-card>`

运行 `pnpm run build:widgets` 生成 `public/widgets.browser.js` 后即可在任意网页嵌入：

```html
<script src="https://your-site.example/widgets.browser.js" defer></script>

<touched-work-card
  work-title="极乐迪斯科"
  category="game"
  rating="5"
  tier-label="夯"
  status="二周目通关"
  note="对话树和检定写得非常细，不同加点几乎是两款游戏。"
  work-url="https://store.steampowered.com/app/632470/"
  discuss-url="https://touched.page/works/k7m4p9x2"
></touched-work-card>
```

## 相关文档

- 官方网站：[https://touched.page](https://touched.page)
- 定制指南与卡片属性一览：[在线文档](https://touched-page.github.io/zh/guide/frontend)

## 生态仓库

| 仓库 | 协议 | 用途 | 文档 |
| --- | --- | --- | --- |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | `AGPL-3.0` | 单人自建个人媒体库与博客节点，支持 Docker 一键启动、RSS、`touched.json` 与内置 MCP | [自建文档](https://touched-page.github.io/zh/guide/self-hosting) |
| [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) | `AGPL-3.0` | 独立 Cloudflare Worker，用于站内目录搜索与粘贴链接自动读取作品信息 | [一键部署](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | `AGPL-3.0` | 可选 Chrome / Edge 浏览器扩展，浏览作品页时一键打分、归类与入库 | [扩展指南](https://touched-page.github.io/zh/guide/extension) |
| [`touched-page/touched-android`](https://github.com/touched-page/touched-android) | `AGPL-3.0` | 轻量 Android 客户端（`touched`），支持从其他 App 直接分享入库与切换自建节点 | [Android 指南](https://touched-page.github.io/zh/guide/android) · [下载 APK](https://github.com/touched-page/touched-android/releases/download/v0.1.0-preview.1/touched-android-v0.1.0-preview.1.apk) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | `Apache-2.0` | 可自由定制的 Vercel 个人博客模板与可嵌入任意网页的 `<touched-work-card>` 卡片 | [前端模板](https://touched-page.github.io/zh/guide/frontend) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | `Apache-2.0` | 浏览器扩展的社区纯 JSON 站点规则目录 | [提交规则](https://touched-page.github.io/zh/guide/extension#%E6%8F%90%E4%BA%A4%E4%BD%A0%E7%9A%84%E7%AB%99%E7%82%B9%E8%A7%84%E5%88%99) |
| [`touched-page/mcp`](https://github.com/touched-page/mcp) | `Apache-2.0` | 官方 MCP 服务，让 Claude、Cursor、OpenCode 直接读取你的个人库与品味画像 | [MCP 指南](https://touched-page.github.io/zh/guide/mcp) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | `Apache-2.0` | 官方网站、使用指南、开放协议文档与在线工具 | [中文文档](https://touched-page.github.io/zh/) · [协议演练场](https://touched-page.github.io/zh/guide/protocol#%E5%9C%A8%E7%BA%BF%E5%8D%8F%E8%AE%AE%E6%A0%A1%E9%AA%8C%E4%B8%8E%E9%A2%84%E8%A7%88%E6%BC%94%E7%BB%83%E5%9C%BA) |
| [`touched-page/.github`](https://github.com/touched-page/.github) | `Apache-2.0` | 组织主页与公开仓库导航 | [中文简介](https://github.com/touched-page/.github/blob/main/profile/README.zh-CN.md) |

## 开源协议

本项目采用 [Apache-2.0](./LICENSE) 开源（详见 [NOTICE](./NOTICE)）。参与贡献请阅读 [CONTRIBUTING.md](./CONTRIBUTING.md)。

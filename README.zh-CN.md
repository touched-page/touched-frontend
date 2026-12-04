<div align="center">

# touched-frontend

**面向 [touched.page](https://touched.page) 与 [touched-node](https://github.com/touched-page/touched-node) 的零数据库 Vercel 个人博客模板与 `<touched-work-card>` 独立卡片组件。**

[![CI](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml) [![Template](https://img.shields.io/badge/template-Vercel%20Zero--DB-2563EB)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL) [![License: Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-3B82F6)](./LICENSE) [![Docs](https://img.shields.io/badge/docs-touched--page.github.io-0F172A)](https://touched-page.github.io/guide/frontend)

[English](./README.md) | 简体中文 | [前端与卡片文档](https://touched-page.github.io/zh/guide/frontend) | [系统架构](https://touched-page.github.io/zh/guide/architecture) | [开放协议](https://touched-page.github.io/zh/guide/protocol)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/zh/library-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/zh/library-light.png" />
  <img alt="touched.page 个人媒体库视觉参考" src="https://touched-page.github.io/screenshots/zh/library-light.png" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/zh/topic-share-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/zh/topic-share-light.png" />
  <img alt="touched.page 歌单式 /t/:id 画廊胶囊排榜墙（96px 胶囊列与 88x132px 只读海报）" src="https://touched-page.github.io/screenshots/zh/topic-share-light.png" />
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/zh/article-reader-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/zh/article-reader-light.png" />
  <img alt="touched.page 随笔阅读页内嵌实时水合 <touched-work-card> 卡片" src="https://touched-page.github.io/screenshots/zh/article-reader-light.png" />
</picture>

---

## 为什么做 `touched-frontend`

独立域名与排版审美不该被绑定在单一托管界面里。`touched-frontend` 将**前端呈现**与**底层存储**彻底拆开（见 [系统架构与开源边界](https://touched-page.github.io/zh/guide/architecture)）：作品库、Tab 3 个人覆盖信息与随笔留在主站或自建 `touched-node`，而你的个人网站直接部署在 Vercel，全程零数据库运维。

- **纯净碳黑画廊（`#09090B`）与瓷白亮色（`#F4F5F8`）审美**：遵循 `touched.page` 视觉规范——中性碳黑画布 + `1px` 柔白顶光让 2:3 作品海报成为主角，浅色声明 `color-scheme: only light`，全站严格 2 个概念（**评价** + **随笔**，公开评价严格要求 `1..5` 分且排除未打分/`ready` 条目）、画廊胶囊排榜墙以及覆盖 `84` 个权威站点的已认证来源圆标。
- **密钥严格留驻服务端**：`TOUCHED_API_KEY` 仅在服务端函数读取，永不打包进浏览器脚本。
- **主站与自建无缝切换**：修改两个环境变量即可在 `https://touched.page` 与你的自建 `touched-node` 之间自由指向。
- **内置 `<touched-work-card>` 卡片组件**：构建与主站随笔正文内嵌实时水合 `<touched-work-card>` 同源的零依赖 Shadow DOM 脚本 `public/widgets.browser.js`，直接嵌入 Hugo、Astro、Hexo、WordPress 或纯 HTML 页面。

## 数据流架构

```mermaid
flowchart LR
  Visitor["访客浏览器"] --> Vercel["touched-frontend (Vercel 服务端渲染)"]
  Vercel -- "服务端密钥 TOUCHED_API_KEY" --> Upstream["touched.page 主站或自建 touched-node"]
  Upstream -- "作用域 /api/me/space JSON" --> Vercel
  Blog["外部静态博客 (Hugo / Astro / Hexo)"] --> Widget["<touched-work-card> 独立卡片组件"]
```

## 一键部署到 Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL&envDescription=Server-side%20scoped%20API%20key%20(read%3Aself)%20or%20touched-node%20OWNER_KEY&project-name=my-touched-site)

或点击右上角 **Use this template** 创建独立仓库后导入 Vercel。按你的数据源任选其一配置服务端环境变量（切勿加 `NEXT_PUBLIC_` 前缀）：

| 环境变量 | 方式 A：对接 `touched.page` 主站 | 方式 B：对接自建 `touched-node` |
| --- | --- | --- |
| `TOUCHED_API_BASE_URL` | `https://touched.page` | `https://library.example.com`（你的节点域名） |
| `TOUCHED_API_KEY` | `/settings` 生成的 `read:self` 密钥（`tp_live_...`） | 节点 `.env` 中的 `OWNER_KEY`（`tp_live_...`） |
| `TOUCHED_CACHE_TTL_SECONDS` | `30`（可选，附 `300s` 过期降级） | `30`（可选，附 `300s` 过期降级） |

可直接复制的 `.env.example` 示例：

```dotenv
TOUCHED_API_BASE_URL=https://touched.page
TOUCHED_API_KEY=tp_live_your_key_here
TOUCHED_CACHE_TTL_SECONDS=30
```

部署完成后即刻拥有 `/`（我）、`/?tab=blog`（随笔）、`/?tab=library`（库）、`/posts/:id` 与 `/rss.xml`。

## 在任意外部博客嵌入 `<touched-work-card>`

运行 `pnpm run build:widgets` 生成 `public/widgets.browser.js` 后即可在外部页面直接引用：

```html
<script src="https://your-site.example/widgets.browser.js" defer></script>

<touched-work-card
  work-title="极乐迪斯科"
  category="game"
  rating="5"
  tier-label="夯"
  status="二周目通关"
  note="开局摘领带死了两次，对话树写得真绝，冰面上看到竹节虫那段直接坐直了。"
  work-url="https://store.steampowered.com/app/632470/"
  discuss-url="https://touched.page/works/k7m4p9x2"
></touched-work-card>
```

## 本地开发（Node 20+ / pnpm 10）

```bash
cp .env.example .env
pnpm install --frozen-lockfile
pnpm build
pnpm dev
```

修改 `src/styles.ts`、`src/styles-sections.ts` 与 `src/components/*.ts` 即可自由定制版式与主题。

## 开源生态矩阵

| 仓库 | 协议 | 定位 | 文档与在线工具 |
| --- | --- | --- | --- |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | `AGPL-3.0` | 单人自建个人媒体库与博客（评价 + 随笔），内置嵌入式 PGlite / PostgreSQL、`/t/:id` 主题页与 `/mcp`，可选对接独立 [`catalog-edge`](https://github.com/touched-page/catalog-edge) | [自建部署](https://touched-page.github.io/zh/guide/self-hosting) · [系统架构](https://touched-page.github.io/zh/guide/architecture) |
| [`touched-page/catalog-edge`](https://github.com/touched-page/catalog-edge) | `AGPL-3.0` | 独立 Cloudflare Worker 目录边缘服务：覆盖 84 个认证来源的防 SSRF 链接解析（`/v1/extract`）、免密钥与中日韩书库联邦搜索及可选 HMAC `catalogSig` 签名（零运行时依赖） | [一键部署](https://deploy.workers.cloudflare.com/?url=https://github.com/touched-page/catalog-edge) · [系统架构](https://touched-page.github.io/zh/guide/architecture) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | `AGPL-3.0` | 可选 Chrome / Edge（MV3）采集伴侣，用于 Cloudflare/WAF/需登录站点与浏览时一键收录（`84` 个认证来源 + `v1.2.0` 12 站点 14 条声明式规则） | [扩展指南](https://touched-page.github.io/zh/guide/extension) · [规则校验器](https://touched-page.github.io/zh/guide/extension#%E5%9C%A8%E7%BA%BF%E8%A7%84%E5%88%99%E5%8C%85%E6%A0%A1%E9%AA%8C%E4%B8%8E-url-%E6%B5%8B%E8%AF%95%E5%99%A8) |
| [`touched-page/touched-android`](https://github.com/touched-page/touched-android) | `AGPL-3.0` | 轻量级 Android 薄壳客户端（桌面短名 `touched`），配合 Mobile PWA `/share` 与 [`catalog-edge`](https://github.com/touched-page/catalog-edge)，支持系统分享直收、端侧零跨域桥接与原生软切页 | [Android 客户端](https://touched-page.github.io/zh/guide/android) · [下载 APK](https://github.com/touched-page/touched-android/releases/download/v0.1.0-preview.1/touched-android-v0.1.0-preview.1.apk) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | `Apache-2.0` | 零数据库 Vercel 独立前端模板（`我 · 随笔 · 库`）与 `<touched-work-card>` 独立嵌入卡片 | [前端与卡片](https://touched-page.github.io/zh/guide/frontend) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | `Apache-2.0` | 社区声明式站点规则商店注册表（`registry.json` + 自动 ReDoS/徽标/Schema 校验） | [提交规则 PR](https://touched-page.github.io/zh/guide/extension#%E6%8F%90%E4%BA%A4%E4%BD%A0%E7%9A%84%E7%AB%99%E7%82%B9%E8%A7%84%E5%88%99) |
| [`touched-page/mcp`](https://github.com/touched-page/mcp) | `Apache-2.0` | 官方 Model Context Protocol (MCP) 服务端（远程 Streamable HTTP `/mcp` + 本地 `stdio` CLI，12 个安全工具） | [MCP 指南](https://touched-page.github.io/zh/guide/mcp) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | `Apache-2.0` | 官方网站、产品理念、系统架构、`touched.json v1` 演练场与规则/徽标校验器 | [中文文档](https://touched-page.github.io/zh/) · [协议演练场](https://touched-page.github.io/zh/guide/protocol#%E5%9C%A8%E7%BA%BF%E5%8D%8F%E8%AE%AE%E6%A0%A1%E9%AA%8C%E4%B8%8E%E9%A2%84%E8%A7%88%E6%BC%94%E7%BB%83%E5%9C%BA) |
| [`touched-page/.github`](https://github.com/touched-page/.github) | `Apache-2.0` | 开源组织主页、全生态 9 仓导航与社区协作约定 | [English](https://github.com/touched-page) · [简体中文](https://github.com/touched-page/.github/blob/main/profile/README.zh-CN.md) |

## 参与共建与协议

欢迎阅读 [CONTRIBUTING.md](./CONTRIBUTING.md) 贡献新主题或改进卡片组件。本项目采用 [Apache License 2.0](./LICENSE) 开源（详见 [NOTICE](./NOTICE)）。

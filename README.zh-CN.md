<div align="center">

# touched-frontend

**面向 [touched.page](https://touched.page) 与 [touched-node](https://github.com/touched-page/touched-node) 的零数据库 Vercel 个人博客模板与 `<touched-work-card>` 独立卡片组件。**

[![CI](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml/badge.svg)](https://github.com/touched-page/touched-frontend/actions/workflows/ci.yml) [![Template](https://img.shields.io/badge/template-Vercel%20Zero--DB-2563EB)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL) [![License: MIT](https://img.shields.io/badge/license-MIT-3B82F6)](./LICENSE) [![Docs](https://img.shields.io/badge/docs-touched--page.github.io-0F172A)](https://touched-page.github.io/guide/frontend)

[English](./README.md) | 简体中文 | [在线中文文档](https://touched-page.github.io/zh/guide/frontend)

</div>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://touched-page.github.io/screenshots/library-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="https://touched-page.github.io/screenshots/library-light.png" />
  <img alt="touched.page 个人媒体库视觉参考" src="https://touched-page.github.io/screenshots/library-light.png" />
</picture>

---

## 为什么做 `touched-frontend`

你的个人媒体库与随笔不该被绑死在单一的托管样式里。`touched-frontend` 将**前端呈现**与**底层存储**彻底解耦：作品记录、五档排榜、主题清单与随笔托管在 `touched.page` 或自建 `touched-node`，而你的独立域名、字体与视觉风格直接部署在 Vercel，全程零数据库运维。

- **密钥严格留驻服务端**：`TOUCHED_API_KEY` 仅在服务端函数中使用，永不打包进入浏览器脚本。
- **主站与自建通用**：将 `TOUCHED_API_BASE_URL` 指向 `https://touched.page` 或你的自建 `touched-node` 域名即可。
- **内置 `<touched-work-card>` 卡片组件**：构建零依赖 Shadow DOM 脚本 `public/widgets.browser.js`，直接嵌入 Hugo、Astro、Hexo、WordPress 或纯 HTML 页面。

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

或点击右上角 **Use this template** 创建独立仓库后导入 Vercel：

1. **准备服务端密钥**：
   - 对接 `touched.page` 主站：在 `https://touched.page/settings` 生成含 `read:self` 权限的 `tp_live_...` API Key。
   - 对接自建 [`touched-node`](https://github.com/touched-page/touched-node)：使用节点 `.env` 中的 `OWNER_KEY`。
2. **配置服务端环境变量**（切勿加 `NEXT_PUBLIC_` 等客户端公开前缀）：

| 环境变量 | 说明 | 默认值 |
| --- | --- | --- |
| `TOUCHED_API_KEY` | 含 `read:self` 权限的密钥或 `touched-node` `OWNER_KEY` | 必填 |
| `TOUCHED_API_BASE_URL` | 上游服务地址（`https://touched.page` 或自建节点域名） | `https://touched.page` |
| `TOUCHED_CACHE_TTL_SECONDS` | 服务端缓存秒数（附带 `300s` stale-while-revalidate 降级） | `30` |

3. 部署后即刻拥有 `/`（我）、`/?tab=blog`（随笔）、`/?tab=library`（库）、`/posts/:id` 与 `/rss.xml`。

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
  note="每段内心的声音都在替你保留一点不肯妥协的尊严。"
  work-url="https://store.steampowered.com/app/632470/"
  discuss-url="https://touched.page/works/k7m4p9x2"
></touched-work-card>
```

## 本地开发（Node 20+ / pnpm 10）

```bash
cp .env.example .env
# 编辑 .env 填入 TOUCHED_API_KEY 与 TOUCHED_API_BASE_URL
pnpm install --frozen-lockfile
pnpm build
pnpm dev
```

修改 `src/styles.ts`、`src/styles-sections.ts` 与 `src/components/*.ts` 即可自由定制版式与主题。

## 开源生态矩阵

| 仓库 | 定位 | 文档 |
| --- | --- | --- |
| [`touched-page/touched-node`](https://github.com/touched-page/touched-node) | 单人自建个人媒体库、博客与开放协议节点（Docker + 嵌入式 PGlite / PostgreSQL） | [自建部署](https://touched-page.github.io/zh/guide/self-hosting) |
| [`touched-page/touched-frontend`](https://github.com/touched-page/touched-frontend) | 零数据库 Vercel 独立前端模板与 `<touched-work-card>` 独立嵌入卡片 | [前端与卡片](https://touched-page.github.io/zh/guide/frontend) |
| [`touched-page/extension`](https://github.com/touched-page/extension) | Chrome / Edge（Manifest V3）一键收录扩展与 12 站点官方声明式规则包 | [扩展指南](https://touched-page.github.io/zh/guide/extension) |
| [`touched-page/extension-store`](https://github.com/touched-page/extension-store) | 社区声明式站点规则商店注册表（`registry.json` + 自动化安全校验） | [提交规则 PR](https://touched-page.github.io/zh/guide/extension#%E6%8F%90%E4%BA%A4%E4%BD%A0%E7%9A%84%E7%AB%99%E7%82%B9%E8%A7%84%E5%88%99) |
| [`touched-page/touched-android`](https://github.com/touched-page/touched-android) | 轻量级 Android WebView 薄壳客户端（系统分享直收 + 端侧零跨域桥接） | [Android 客户端](https://touched-page.github.io/zh/guide/android) |
| [`touched-page/touched-page.github.io`](https://github.com/touched-page/touched-page.github.io) | 官方网站、产品理念、`touched.json v1` 开放协议与双语开发文档 | [在线中文文档](https://touched-page.github.io/zh/) |

## 参与共建与协议

欢迎阅读 [CONTRIBUTING.md](./CONTRIBUTING.md) 贡献新主题或改进卡片组件。本项目采用 [MIT License](./LICENSE) 开源。

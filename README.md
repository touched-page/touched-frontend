# touched-frontend

零数据库、可自由定制的开源个人媒体库与博客前端模板（MIT 协议）。支持一键通过 GitHub Template / Vercel 部署，通过服务器端作用域密钥对接 `touched.page` 云端账号，或直接对接自建 [`touched-node`](https://github.com/touched-page/touched-node) 节点，并内置 `<touched-work-card>` 独立作品卡片组件。

Open-source customizable frontend and zero-DB Vercel personal blog template for `touched.page` and self-hosted `touched-node` instances (MIT).

---

## 一键部署到 Vercel / Deploy with Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftouched-page%2Ftouched-frontend&env=TOUCHED_API_KEY,TOUCHED_API_BASE_URL&envDescription=Server-side%20scoped%20API%20key%20(read%3Aself)%20or%20touched-node%20OWNER_KEY&project-name=my-touched-site)

或者点击仓库右上角的 **Use this template** 创建自己的独立仓库后导入 Vercel：

1. **准备密钥**：
   - 对接 `touched.page` 主站：在 `https://touched.page/settings` 生成含 `read:self` 权限的 `tp_live_...` API Key。
   - 对接自建 [`touched-node`](https://github.com/touched-page/touched-node)：使用节点 `.env` 中的 `OWNER_KEY`（`tp_live_...`）。
2. **配置服务器端环境变量**（切勿加 `NEXT_PUBLIC_` 等客户端前缀）：
   - `TOUCHED_API_KEY`：你的 `tp_live_...` 密钥。
   - `TOUCHED_API_BASE_URL`：默认 `https://touched.page`，对接自建节点时填写你的节点域名（如 `https://library.example.com`）。
   - `TOUCHED_CACHE_TTL_SECONDS`（可选）：缓存秒数，默认 `30`（附带 `300s` stale-while-revalidate 降级保护）。
3. 部署完成后即可访问 `/`（我）、`/?tab=blog`（随笔）、`/?tab=library`（库）、`/posts/:id`（单篇阅读）与 `/rss.xml`。

---

## 在任意外部博客嵌入 `<touched-work-card>` 作品卡片

运行 `pnpm run build:widgets` 会生成零依赖浏览器脚本 `public/widgets.browser.js`。在任意静态博客（Hugo、Astro、Hexo、WordPress 或自建 HTML）中引入后即可使用 Web Component：

```html
<script src="https://your-site.example/widgets.browser.js" defer></script>

<touched-work-card
  work-title="Disco Elysium"
  category="game"
  rating="5"
  status="二周目通关"
  note="每段对话都像读一部有声长篇小说。"
  work-url="https://store.steampowered.com/app/632470/"
  discuss-url="https://touched.page/works/k7m4p9x2"
></touched-work-card>
```

---

## 本地开发（Node 20+ / pnpm 10）

```bash
cp .env.example .env
# 编辑 .env 填入 TOUCHED_API_KEY 与 TOUCHED_API_BASE_URL
pnpm install --frozen-lockfile
pnpm build
pnpm dev
```

默认监听 `http://127.0.0.1:3000`。修改 `src/styles.ts`、`src/styles-sections.ts` 与 `src/components/*.ts` 即可定制你的个人站点版式。

## License

[MIT](./LICENSE) © touched.page

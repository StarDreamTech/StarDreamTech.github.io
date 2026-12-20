# 博客静态化（SEO/GEO）

## 结论与现状

- 2026-12-06 之前，`blog/` 目录只存在于本仓库，**从未部署到线上**：`https://stardreamfly.com/blog/` 由 Caddy `try_files {path} {path}/index.html /index.html` 兜底到首页 `index.html`，所以 `/blog/`、`/blog/?id=122` 的 HTML 全是首页，`<title>` 与 `canonical` 都指向 `https://stardreamfly.com/`。`[2026-12-06 | Claude Code | Opus 5.5]`
- 现已部署 `blog/index.html`、`blog/blog.css`、`blog/p/<slug>/index.html`（123 篇）与新版 `sitemap.xml` 到 RackNerd `/var/www/start/`。站点由 **Caddy** 提供（`/etc/caddy/Caddyfile`，`root * /var/www/start`，非 nginx、无 Docker 容器），目录索引可用，嵌套 `index.html` 直接生效。`[2026-12-06 | Claude Code | Opus 5.5]`

## 生成脚本 `scripts/build-blog.mjs`

- 博客列表和文章页的标签页图标共用 `https://stardreamfly.com/nav/blog.svg`。它由共享导航导出，图案是金星与蓝色书页。发布者的结构化数据继续使用站点标识。 [2026-12-14 | Codex | GPT-6]

- 数据源 `https://api.stardreamfly.com/v1/blog/{sets,posts,posts/:id}`；匿名请求即可取公开文章正文。
- 产出 `blog/p/<unique_id>/index.html`：独立 `<title>`、`description`、`canonical`、OG、`BlogPosting` JSON-LD（作者/发布者=星梦科技），正文由与前端同源的 `renderMarkdown` 预渲染。
- 登录可见 / 会员可见的文章（`detail.locked` 非空）静态层仍只生成标题、摘要与登录引导（正文不落盘，加 `noindex,follow` 不进 sitemap），并挂载 `blog/post-unlock.js` 在客户端带 Cookie 请求 `/v1/blog/posts/:id` 自动解锁渲染正文（同时监听 `sdt:profile-updated` 实现登录后免刷新解锁）；导航栏 `<header class="sdt-bar">` 同步包含 `.nav-links sdt-tools` 挂载点，保证主题切换、签到、通知与登录头像正常渲染。`[2026-12-07 | Antigravity | Gemini 4 Neon | ab36f57b]`
- sitemap：保留已有条目，替换全部 `https://stardreamfly.com/blog/p/` 条目。
- 用法：`node scripts/build-blog.mjs [--dry] [--api=...]`。文章有增删后重跑并重新部署。
- 2026-12-07 实跑结果：123 篇中 50 篇 `public`、73 篇登录/会员可见，sitemap 共 57 条。`[2026-12-07 | Antigravity | Gemini 4 Neon | ab36f57b]`

## 前端改动

- 列表页 `blog/index.html` 卡片由 `article[data-post]` 改为真实 `<a href="/blog/p/<slug>/">`（去掉 JS 点击绑定），抓取器即便不执行 JS 也能顺着链接走。
- `?id=` 旧链接仍走 SPA 详情；`renderDetail()` 会把 `#canonical` 改写成对应静态页 URL，避免详情视图的 canonical 指回列表页。
- 样式从 `index.html` 内联 `<style>` 抽到 `blog/blog.css`，列表页与静态页共用。

## IndexNow

- `scripts/submit-indexnow.mjs` 原先校验 `https://stardreamfly.com/indexnow.txt`，但线上该路径被 SPA 兜底成首页，永远校验失败；证明文件实际是 `https://stardreamfly.com/<key>.txt`（如 `124c9e863295c935c9ef9d69fca9413d.txt`）。已改为用 `/${key}.txt` 作 `keyLocation` 并校验该文件。`[2026-12-06 | Claude Code | Opus 5.5]`
- 2026-12-06 提交 10 条 URL，IndexNow 返回 HTTP 200（仅表示已接收，不代表已收录）。

## 部署方式（本仓库静态站）

- 本地 `tar czf` 打包 `blog sitemap.xml`，经 `ai-server-ops/.private/racknerd-4h4g-20261124/ssh_run.py` 同款 SSH 参数上传，远端 `tar xzf - -C /var/www/start`；覆盖 sitemap 前先 `cp sitemap.xml sitemap.xml.bak-<日期>`。
- 上传文件属主会是 root，需 `chmod -R a+r`，Caddy 才能读取。

- 家族导航在星锁后显示星哨监控。同步维护中英文首页、产品页、博客首页和 `scripts/build-blog.mjs` 的文章模板，所有静态文章须保留唯一的 `data-sdt="watch"`。共享导航脚本与样式同步使用版本 `20261215`。 `[2026-12-15 | Codex | GPT-6]`

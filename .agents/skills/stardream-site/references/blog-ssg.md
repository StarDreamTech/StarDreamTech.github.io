# 博客静态化（SEO/GEO）

## 结论与现状

- 目录的 `blog/index.html` 与主站 `site-overrides/blog/index.html` 保持一致。首批文章和专栏通过匿名 fetch 预加载，第一页参数要与 `blog/library.mjs` 一致。分类数由 `blog/products.mjs` 的 `productCounts` 单次遍历统计，筛选回归用 `node --test scripts/blog-products.test.mjs`。 [2026-12-29 | Codex | GPT-6]
- 公共控件尺寸来源为主站 `public/ui/tokens.css`，快照内嵌在 `blog/blog.css` 开头。进入 stardream-start 运行 `node scripts/sync-blog-tokens.mjs ../StarDreamTech.github.io --check` 验证。更新时去掉 `--check`，同步变更资源版本。 [2026-12-29 | Codex | GPT-6]

- 博客列表为有发布权限的账号显示「写文章」，跳到主站 `/blog/write`。线上刷新服务每轮检查 API 的文章版本，新建或更改后自动生成页面，原有手工排版页在首次网页改稿前沿用。公开文章还未进入静态目录时，列表先用主站的文章阅读页。 [2026-12-28 | Codex | GPT-6]
- `blog/reading-tools.js` 把主站 `/js/blog-copy.mjs?v=2` 的分体按钮挂到公开文章的 `.article > .article-meta` 末尾，随沉浸阅读隐藏。无元信息行时在标题下独立显示。只导出正文区域，Markdown 点击时从匿名接口读取。保留 `.article > h1`、`.article > .md` 和 canonical，受限页面不挂载复制栏。更新入口时同步主站的 `site-overrides/blog/index.html`。 [2027-01-01 | Codex | GPT-6]

- 本次迁移后线上博客为 https://blog.stardreamfly.com/ ，文章规范路径为 /p/<slug>/，源文件仍在 blog/p/<slug>/index.html。博客样式、媒体和模块仍使用 /blog/ 下的静态资源路径。列表和正文内的词条链接指向 https://wiki.stardreamfly.com/term/<id>/ 。 [2026-12-28 | Codex | GPT-6]
- 静态文章共 175 篇，78 篇公开。其余 97 篇保留 noindex，引导读者登录或开通会员。主站旧地址由 Caddy 做 301。登录回跳复用主站允许的 /blog/ 和 /wiki/ 路径，保留词条、文章和筛选条件。发布请同步列表模板、静态页与主站公开页面服务，运行脚本的旧编号映射安装和巡检。 [2026-12-28 | Codex | GPT-6]

- 2026-12-06 之前，`blog/` 目录只存在于本仓库，**从未部署到线上**：`https://stardreamfly.com/blog/` 由 Caddy `try_files {path} {path}/index.html /index.html` 兜底到首页 `index.html`，所以 `/blog/`、`/blog/?id=122` 的 HTML 全是首页，`<title>` 与 `canonical` 都指向 `https://stardreamfly.com/`。`[2026-12-06 | Claude Code | Opus 5.5]`
- 现已部署 `blog/index.html`、`blog/blog.css`、`blog/p/<slug>/index.html`（123 篇）与新版 `sitemap.xml` 到 RackNerd `/var/www/start/`。站点由 **Caddy** 提供（`/etc/caddy/Caddyfile`，`root * /var/www/start`，非 nginx、无 Docker 容器），目录索引可用，嵌套 `index.html` 直接生效。`[2026-12-06 | Claude Code | Opus 5.5]`

## 生成脚本 `scripts/build-blog.mjs`

- 博客列表和文章页的标签页图标共用 `https://stardreamfly.com/nav/blog.svg`。它由共享导航导出，图案是金星与蓝色书页。发布者的结构化数据继续使用站点标识。 [2026-12-14 | Codex | GPT-6]

- 数据源 `https://api.stardreamfly.com/v1/blog/{sets,posts,posts/:id}`；匿名请求即可取公开文章正文。
- 产出 `blog/p/<unique_id>/index.html`：独立 `<title>`、`description`、`canonical`、OG、`BlogPosting` JSON-LD（作者/发布者=星梦科技），正文由与前端同源的 `renderMarkdown` 预渲染。
- 登录可见 / 会员可见的文章（`detail.locked` 非空）静态层仍只生成标题、摘要与登录引导（正文不落盘，加 `noindex,follow` 不进 sitemap），并挂载 `blog/post-unlock.js` 在客户端带 Cookie 请求 `/v1/blog/posts/:id` 自动解锁渲染正文（同时监听 `sdt:profile-updated` 实现登录后免刷新解锁）；导航栏 `<header class="sdt-bar">` 同步包含 `.nav-links sdt-tools` 挂载点，保证主题切换、签到、通知与登录头像正常渲染。`[2026-12-07 | Antigravity | Gemini 4 Neon | ab36f57b]`
- `scripts/build-blog.mjs` 产出 `blog/sitemap.xml`，主站根地图由服务器的 stardream-search 生成。 [2026-12-20 | Codex | GPT-6]
- 用法：`node scripts/build-blog.mjs [--dry] [--api=...]`。文章有增删后重跑并重新部署。
- 2026-12-07 实跑结果：123 篇中 50 篇 `public`、73 篇登录/会员可见，sitemap 共 57 条。`[2026-12-07 | Antigravity | Gemini 4 Neon | ab36f57b]`

## 文章阅读工具

- `scripts/build-blog.mjs` 和 124 个 `blog/p/<slug>/index.html` 引用 `/blog/reading-tools.css?v=3` 与 `/blog/reading-tools.js?v=3`。参照个人博客的 `ArticleTools.vue`，电脑和手机均在客服上方竖排三个独立圆形图标，间距 8px。滚动超过 320px 启用回顶，回顶时聚焦标题并遵循减少动态效果设置。点击中间按钮切换沉浸阅读，保留阅读位置，可按 Esc 退出。链条按钮按个人博客的分享格式复制两行纯文本，首行为文章标题（取 .article > h1，去除多余空白），次行为 canonical 地址（不含跟踪参数或锚点）。成功时短暂显示对勾，剪贴板不可用时在只读多行框中全选同一份文本。 [2026-12-21 | Codex | GPT-6]
- 发布提交 `a4ef803`。核验 124 个标题和 canonical 地址，逐页确认 HTML 只改了两处资源版本。部署前备份并校验 124 个页面和 2 个资源，发布后核对公网文件与主站地图。EgoLite 在 `/blog/p/126/` 和 `/blog/p/Xzhx4/` 模拟剪贴板成功和拒绝，逐字核对写入值与手动选择值，并在本地 320px 视口检查手动复制框。 [2026-12-21 | Codex | GPT-6]

## 前端改动

- blog/library.mjs 与 blog/products.mjs 依据公开 API 返回的 recommend_weight 排序，默认同权重按最新发布，专栏保留章节顺序。blog/media/editions/ 提供 1200×630 SVG，按专题设计，缺图或加载失败使用 default.svg。scripts/blog-editions.py 可重生成本批封面。新增 135–144 号公开文章静态页。 [2026-12-24 | Codex | GPT-6]

- 列表页 `blog/index.html` 卡片由 `article[data-post]` 改为真实 `<a href="/blog/p/<slug>/">`（去掉 JS 点击绑定），抓取器即便不执行 JS 也能顺着链接走。
- `?id=` 旧链接仍走 SPA 详情；`renderDetail()` 会把 `#canonical` 改写成对应静态页 URL，避免详情视图的 canonical 指回列表页。
- 样式从 `index.html` 内联 `<style>` 抽到 `blog/blog.css`，列表页与静态页共用。

## IndexNow

- `scripts/submit-indexnow.mjs` 原先校验 `https://stardreamfly.com/indexnow.txt`，但线上该路径被 SPA 兜底成首页，永远校验失败；证明文件实际是 `https://stardreamfly.com/<key>.txt`（如 `124c9e863295c935c9ef9d69fca9413d.txt`）。已改为用 `/${key}.txt` 作 `keyLocation` 并校验该文件。`[2026-12-06 | Claude Code | Opus 5.5]`
- 2026-12-06 提交 10 条 URL，IndexNow 返回 HTTP 200（仅表示已接收，不代表已收录）。

## 部署方式（本仓库静态站）

- 主域博客只部署受影响的 `blog/p/<slug>/` 和依赖资源至 RackNerd 的 `/var/www/start/`。官网仓库根地图不应覆盖主域地图。按 `ai-server-ops/deploy/racknerd/search/README.md` 刷新目录及地图，新增编号的旧链接跳转通过服务器 `/opt/stardream-search/install.sh` 更新。 [2026-12-20 | Codex | GPT-6]
- 上传文件属主会是 root，需 `chmod -R a+r`，Caddy 才能读取。

- 家族导航在星锁后显示星哨监控。同步维护中英文首页、产品页、博客首页和 `scripts/build-blog.mjs` 的文章模板，所有静态文章须保留唯一的 `data-sdt="watch"`。共享导航脚本与样式同步使用版本 `20261215`。 `[2026-12-15 | Codex | GPT-6]`


## 星锁彩屑题

- 公开文章 [一按暂停，猫就不见了？](https://stardreamfly.com/blog/p/126/) 由博客 API 保存 Markdown。第 126 篇的 `unique_id` 为空，以数字 ID 作为路径。`scripts/build-blog.mjs` 会重新生成全部文章，单篇验证可在隔离目录只提供这一篇的公开 API 响应，不能用单篇产出的地图覆盖全站地图。 [2026-12-20 | Codex | GPT-6]
- `scripts/blog-motion-figures.mjs` 只处理该文三张已知动图，`blog/demos/starlock/` 下的 PNG、JS 和 CSS 提供暂停、播放、离屏暂停与减少动态效果支持。更换图片地址需要同步核对渲染映射。普通 Markdown 可直接展示两张无损 WebP 和一张 GIF。公开页面的三组动画、手机布局、匿名访问、目录、地图和两种数字旧址已验收。 [2026-12-20 | Codex | GPT-6]
- 第 126 篇的 Google Search Console 实际网址测试（2026-12-21 11:54）显示 Google 检查工具智能手机版抓取成功，允许抓取和编入索引。返回的 HTML 包含标题、六个小节和末段。主域 `/robots.txt` 允许该路径，`/sitemap.xml` 和 `/blog/` 均可发现文章。使用 bingbot、Baiduspider、Applebot 和 OAI-SearchBot 标识的匿名请求与普通请求均返回 200 且正文一致。检查当时 Google 索引报告仍显示未收录，实际测试成功只说明具备收录条件。 [2026-12-21 | Codex | GPT-6]
- 第 126 篇的 Markdown 和静态页已统一为「彩屑寻形」。原文三张动图继续使用，试玩链接通过 `type=motion_confetti` 和 `element=cat|dog|star` 选元素。仅在隔离目录构建该篇并核对三张图、三个链接与 BlogPosting。 [2026-12-21 | Codex | GPT-6]

## 产品筛选与图文发布

- 主域博客入口取自本仓库 `blog/index.html`，同时同步到星梦启航的 `site-overrides/blog/index.html`。保留 `<main class="wrap" id="app">` 以便公开页面服务注入初始 HTML 与文章目录。列表样式与交互在 `blog/library.css` 和 `blog/library.mjs`。产品、技术专栏、搜索、公开性、排序、视图和页码通过 URL 恢复。例 [星锁文章](https://stardreamfly.com/blog/?product=starlock)。 [2026-12-21 | Codex | GPT-6]
- 博客列表的 `library` 类挂在 body。将样式变量、按钮及表单重置限定到 `.library > :where(#app)`，避免透明背景覆盖共享顶栏的 `.sky-toggle`。上线后核对过 1349px 和 390px 视口的主题切换，日间底色为 `#3d7eae`，夜间为 `#1d1f2c`。 [2026-12-22 | Codex | GPT-6]
- `blog/products.mjs` 由列表、静态文章生成器共用。产品记录含名称、英文名和 `blog/marks/` 图标，优先匹配明确指定的文章 ID，其余按标题匹配。非标题里明确提及的主题须手动添加 ID。更新后运行 `node --test scripts/blog-products.test.mjs` 并重建相关页面。第 126 至 134 篇加载 `reading-tools.js?v=4`，从同源列表进入时可返回原筛选。 [2026-12-21 | Codex | GPT-6]
- 八篇图文的编号为 127 星梦启航、128 爬虫百战成神、129 星门、130 星匣、131 星镜、132 星笺、133 星哨、134 星锁。配图在 `blog/media/products/`。匿名核对过 8 篇正文、摘要、封面、结构化数据、旧链接 301 以及 126 的三张动图。发布时 132 篇列表中公开 59 篇，与初始目录和主域地图完全相同。IndexNow 对博客入口及 126 至 134 号文章返回 HTTP 200。 [2026-12-21 | Codex | GPT-6]
- 新建时仅传 `is_published: false` 仍可能默认发布。需要预先分配地址时，创建请求同时显式指定 `privacy: "private"` 并检查返回状态，核实正文与互链后通过 PATCH 切为公开。 [2026-12-21 | Codex | GPT-6]

- 爬虫百战成神系列使用 spider- 前缀及 1200 × 630 封面。node scripts/build-blog.mjs --set=10 只刷新该专栏，保留其他文章和全量地图。正文使用匿名 API，受限内容只能通过 post-unlock.js 带全站会话取回。改权限须同步刷新静态页和公开搜索目录，再用 scripts/learnspider-series.test.mjs 核对。入口链接 /wiki/?article= 的参数去掉 spider- 前缀。 [2026-12-28 | Codex | GPT-6]

- 博客首页的写作入口观察导航的 `data-blog-writer` 属性，登录和退出时均由 `js/auth.js` 同步。勿在 `library.mjs` 重复请求 `/v1/me`，服务端仍负责写作鉴权。 [2026-12-29 | Codex | GPT-6]
- 博客主题颜色与圆角复用星梦启航 public/ui/tokens.css，经星梦启航的 scripts/sync-blog-tokens.mjs 写入 blog/blog.css。library.css 只映射局部用途，基础主题来自共享导航读取的 sdt-palette。构建前在前端运行同步脚本的 --check。 [2026-12-29 | Codex | GPT-6]

## 文章目录分页

文章目录的页码和条数保存在 page、size 参数。默认 12 篇，可选 24、48 篇。目录按筛选、排序、切页的顺序处理。静态分页资源在 `blog/media/ui/`，由 stardream-start 的 `pnpm build:wiki` 和 `bash scripts/sync-datatable.sh --blog` 生成。blog 子域只放行指定静态路径，直接请求 `/blog/pager.mjs` 会得到 404。发布时同步检查两个入口 HTML 和子域的脚本及样式响应。 [2026-12-29 | Codex | GPT-6]

## 站内稿件与专属分享图

[iPhone 和安卓群控选型指南](https://blog.stardreamfly.com/p/189/) 对应 `blog/p/189/index.html`。第 189 篇通过编辑器所属博客接口发布，匿名 API 正文与单篇构建输入一致。列表及分享图为 1200 × 630 WebP，正文插图为 1280 × 932。文末 34 个链接含 7 条 X 原帖。本次在发布锁内核对文章版本并验证新目录后切换，公网文章和仓库文件逐字节一致，目录和站点地图可发现，1280 与 390 像素视口无页面横向溢出。文中 Python 示例使用模拟 ADB 测试。 [2026-12-30 | Codex | GPT-6]

[Python Agent 教程](https://blog.stardreamfly.com/p/188/)对应 blog/p/188/index.html。源码、实测数据和回放页在 blog/demos/python-agent/。封面由 API 的 featured_image 提供，列表图和静态页 og:image 均为 1200 × 630 WebP。文章正文与匿名 API、脚本与页面中五段 Python 代码均比对通过。 [2026-12-30 | Codex | GPT-6]

本篇首次刷新时，公开目录已显示新图，站内生成的文章分享图仍指向全站 social.png。核对 ai-server-ops 的 deploy/racknerd/search/build.py 可知，已有版本清单时，新文章默认走 web_article。专属静态页由 scripts/build-blog.mjs 在隔离目录针对匿名回复生成。仅放入源文件不足以改变生成来源。本篇在发布锁内核对 public 状态和当前版本，只将该版的 /p/188/ 登记为静态稿，在新发布目录通过 refresh.validate 后原子切换。后续若经编辑器改稿，需重新核对分享图。 [2026-12-30 | Codex | GPT-6]

快递 Agent 回放页入口为 https://blog.stardreamfly.com/blog/demos/python-agent/ ，数据在同目录 runs.json。该页沿用共享主题初始化，按博客域根路径引用 /js/analytics.js，统计允许域名不变。校验命令为 `node scripts/check-analytics.mjs`。 [2027-01-01 | Codex | GPT-6]

官网与博客的访问统计共用 js/analytics.js，允许 tech.stardreamfly.com、blog.stardreamfly.com 和原有两个兼容域名。官网通过 GitHub Pages 发布，博客还要独立核对服务器 /var/www/start/js/analytics.js 的摘要。node scripts/check-analytics.mjs 校验 204 个 HTML、重复执行只产生一次浏览事件、URL 脱敏和未授权域名拦截。GA4 全局 set 和目标 config 均设 send_page_view=false。只查 dataLayer 会漏掉额外的自动浏览请求，验收须在浏览器按 /g/collect 的 en=page_view 计数，覆盖首条请求之后的约 5 秒。 [2027-01-01 | Codex | GPT-6]

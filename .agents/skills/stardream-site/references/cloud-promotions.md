# 云服务推荐

- `blog/index.html` 中 Dynadot 的支付宝提示使用可换行的 `span`，避免 `.promo-slim em` 的单行截断隐藏中文和人民币（CNY）设置。 [2026-12-14 | Codex | GPT-6]

## 云服务推荐发布（2026-12-04）

- 本轮替换旧海报展示：主站 `/more/support` 把阿里云、腾讯云合入原有五家推荐的同一个 sponsor-grid，共七张卡片。使用本地官方 Logo、精简服务要点、橙/蓝渐变，沿用原卡片的布局、光影和动效；明确两家目前均有在用服务器。
- 主站首页仅保留页脚前的紧凑入口。`stardreamfly.com/blog/` 保留原三条推荐并补两条云服务细条；展开默认折叠的 details 后显示两张 Logo 卡片，文章正文不加广告。
- 补上遗漏的 `cpython666.github.io`：原三张赞助品牌横幅保持，增加两张云服务 Logo 卡片，共五个赞助、十二张推荐卡；共享组件同步用于相关推荐页。GitHub Pages 自动发布成功，正式首页已核对两图、推荐链接、自用文案和 390px 无横溢。
- 阿里云沿用 `userCode=u8dpopon` 长期推荐链接，腾讯云沿用已核对的 CPS 链接；无复制邀请码、无无条件折扣承诺。优惠及适用条件以官方页面为准。
- 两个新增 Logo 合计 1,759 字节，路径为主站 `public/imgs/support/logos/`、个人博客 `docs/public/imgs/recommendations/` 下的 aliyun.png / tencent.png；旧海报仅存档，不再作为本轮展示。无需新增依赖或字体。
- 主站与主域名博客已更新构建 assets、入口和两图，共十四文件；服务器逐文件 SHA-256 校验和公开 HTTPS 校验通过，旧 assets 保留。统一账号 CSS/JS、数据库、Caddy 未改。
- 已通过主站生产构建、定向 lint、博客脚本与链接检查，以及 Ego Lite 的桌面/手机、明暗主题、图片加载和链接验收。个人博客仅做不含文章的独立组件构建；未本地构建全站或读取会员正文。订单计佣未经验证。
- 代码保存于私密仓库 stardream-start 的任务分支；只整理推荐区所需代码和资源，不包含其他会话的页面/接口修改。主域名博客覆盖文件在 `site-overrides/blog/index.html`；个人博客四个发布源文件备份在 `site-overrides/cpython666.github.io/`。工作目录原分支和真实 index 保持。

[2026-12-04 | 星梦科技 PM / OpenBot | GPT-6]

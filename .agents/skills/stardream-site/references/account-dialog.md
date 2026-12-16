# 统一账号弹窗

- `js/auth.js` 的 `openProfileModal` 和 `css/auth.css` 的 `dialog.sdt-auth-dialog.is-wide` 负责登录后的账号中心。桌面高度取 670px 与可用视口高度减 48px 的较小值，宽度不超过 720px 的设备取 740px 与可用视口高度减 24px 的较小值。长内容在面板内滚动，收支列表单独滚动并预留加载更多的位置。 [2026-12-16 | Codex | GPT-6]
- 收支明细使用 `/v1/points/transactions`，每页 20 条。默认显示日常收支，包含星门独立补偿，另有星门用量和全部流水，预扣与结算分列。已在 `/tg#sdt=points:tx` 验证补偿、筛选与加载更多。 [2026-12-15 | Codex | GPT-6]
- 账号操作图标复用内联 SVG，锁定状态用文字说明。带直属 `.sdt-bar` 的页面正文、导航和弹窗通过 `--sdt-font` 选择设备本地字体，展示数字使用 `--sdt-display` 和等宽数字。未引入字体包。 [2026-12-16 | Codex | GPT-6]
- 在 `/blog/#sdt=points:tx` 和 `/blog/#sdt=promo` 实测桌面 1176×847、手机 375×812 下切换六个账号页签、四个星梦币子页和三种收支分类。两种视口的弹窗高度分别为 670px 和 740px，顶部固定，正文没有横向溢出。本地另测 320×568、分页、空数据与请求失败。 [2026-12-16 | Codex | GPT-6]
- 发布先按仓库 AGENTS.md 校验、备份和更新共享资源。主站返回 `no-cache, must-revalidate`，使用旧缓存策略访问过的浏览器仍可能直接复用旧版。切换缓存策略时同步更新官网页面、`scripts/build-blog.mjs` 和主站 HTML 的两个资源版本，验收时保留浏览器缓存。 [2026-12-16 | Codex | GPT-6]

# 统一账号弹窗

- `js/auth.js` 的 `openProfileModal` 和 `css/auth.css` 的 `dialog.sdt-auth-dialog.is-wide` 负责登录后的账号中心。桌面高度取 670px 与可用视口高度减 48px 的较小值，宽度不超过 720px 的设备取 740px 与可用视口高度减 24px 的较小值。长内容在面板内滚动，收支列表单独滚动并预留加载更多的位置。 [2026-12-16 | Codex | GPT-6]
- 收支明细使用 `/v1/points/transactions`，每页 20 条。默认显示日常收支，包含星门独立补偿，另有星门用量和全部流水，预扣与结算分列。已在 `/tg#sdt=points:tx` 验证补偿、筛选与加载更多。 [2026-12-15 | Codex | GPT-6]
- 账号操作图标复用内联 SVG，锁定状态用文字说明。带直属 `.sdt-bar` 的页面正文、导航和弹窗通过 `--sdt-font` 选择设备本地字体，展示数字使用 `--sdt-display` 和等宽数字。未引入字体包。 [2026-12-16 | Codex | GPT-6]
- 在 `/blog/#sdt=points:tx` 和 `/blog/#sdt=promo` 实测桌面 1176×847、手机 375×812 下切换六个账号页签、四个星梦币子页和三种收支分类。两种视口的弹窗高度分别为 670px 和 740px，顶部固定，正文没有横向溢出。本地另测 320×568、分页、空数据与请求失败。 [2026-12-16 | Codex | GPT-6]
- 发布先按仓库 AGENTS.md 校验、备份和更新共享资源。主站返回 `no-cache, must-revalidate`，使用旧缓存策略访问过的浏览器仍可能直接复用旧版。切换缓存策略时同步更新官网页面、`scripts/build-blog.mjs` 和主站 HTML 的两个资源版本，验收时保留浏览器缓存。 [2026-12-16 | Codex | GPT-6]

## 图标与精简顶栏

- 登录后顶栏仅显示头像，保留弹窗入口和头像失败时的首字回退。日历签到、字段编辑与复制推荐链接使用有名称的图标按钮，编辑退出后焦点回到原按钮。文字保留在确认、保存、支付等需要明确说明的动作上。 [2026-12-14 | Codex | GPT-6]
- `starCoin()` 在侧栏、余额卡和签到奖励共用圆角金星 SVG。每个实例使用独立渐变 ID，扫光被限制在币面，动效为位移与透明度变换，系统减少动态效果时停用。 [2026-12-14 | Codex | GPT-6]
- 共享导航与 HTML 回退的中文标签用「博客」。继续保留文章标题、正文、元数据中的技术博客全称。 [2026-12-14 | Codex | GPT-6]

## 头像选择与分享

- `js/auth.js` 与 `css/auth.css` 在 SVG、PNG 和预设库中使用等宽高的 `.sdt-av-thumb`。图片保留懒加载，读取时占位，成功后移除高光，失败时按钮变为单图重试。重试只重新加载当前图，不触发选择或上传。图片状态独立于保存按钮的 `aria-busy`，等待图片时仍可关闭弹窗。回归用例见 `scripts/avatar-picker.test.cjs`。 [2026-12-22 | Codex | GPT-6]

- `js/auth.js` 的 `openAvatarModal` 按需从 `/imgs/avatars/stardream-v1/` 加载 24 对动态 SVG 和 256px 透明 PNG。动态效果遵循系统减少动效设置。同一图案切换动静格式可继续预览，点击确认才向 `/v1/me/avatar` 提交选中的文件。48 个文件均通过 Go 的 `ProcessAvatarMedia` 校验。 [2026-12-21 | Codex | GPT-6]
- 主站及博客的 `#sdt=avatar:svg`、`#sdt=avatar:png`、`#sdt=avatar:gallery` 可直达对应标签，预设库还可追加风格，如 `#sdt=avatar:gallery:pixel-art`。复制分类链接只带公开路径和分类。未登录可预览，登录后返回对应分类。关闭选择器回到基本资料，访客关闭时清除头像片段。 [2026-12-21 | Codex | GPT-6]
- 图库按版本目录缓存。新版本先用 `python3 scripts/publish-avatar-set.py stardream-v1`（参数替换为新版本）校验并发布配对图片，已存在的目录只校验不覆盖。核对跨站访问及响应类型后按仓库规则检查并发布共享账号资源。 [2026-12-21 | Codex | GPT-6]

- `scripts/avatar-picker.test.cjs` 使用 jsdom 和模拟接口验证分类链接、登录后返回、确认保存以及原有收支链接。公网验证博客 SVG 和 PNG 各 24 款、刷新保留机器人风格，主站 375px 下可选中橘猫，博客 320px 下直达像素风，星门跨站预览可用。 [2026-12-21 | Codex | GPT-6]

## 分享名片

- 账号中心基本资料的分享按钮调用 `js/auth.js` 中的 `openShareCard`，在打开预览时请求 `/v1/me/share-card`。序号按现存非服务账号的注册时间排序，同时间按 ID 排序。日期使用上海时区。名片展示昵称、头像、@handle、UID 和个性签名，未设置签名时居中排列身份信息。 [2026-12-14 | Codex | GPT-6]
- `paintShareCard` 用 Canvas 在浏览器本地生成 1200×720 PNG。头像匿名跨域加载，按色相统计主色，无明显色彩时使用蓝紫色，头像缺失或加载失败时使用名字首字。预览、复制和保存共用一份 PNG，关闭时释放对象 URL。模拟账号验证了复制与保存的文件哈希一致、拒绝剪贴板权限时可保存、接口失败可重试及 320px 窄屏布局。 [2026-12-14 | Codex | GPT-6]

- `bindShareTilt` 以固定预览区读取鼠标位置，卡面悬浮倾斜，镭射光带和高光按不同方向移动。触屏与减少动态效果模式停用，导出 PNG 保持静态。币面中央的深色代码符号在 `starCoin()` 内绘制，保留扫光与闪点。 [2026-12-14 | Codex | GPT-6]

- `js/auth.js` 的偏好设置和 `css/auth.css` 中的 `.sdt-privacy` 使用带 18+ 标记的开关，开启后显示年龄和条款确认。关闭时清空勾选，保存成功后广播 `sdt:profile-updated` 给主站更新展示范围。主站与账号入口使用 auth.css v23 和 auth.js v36。 [2026-12-14 | Codex | GPT-6]

## 账号操作反馈

- `js/auth.js` 的 `runSave` 负责锁定相关控件、显示进行中状态并在请求结束后恢复。用 `saveStatus` 把反馈放在弹窗内对应操作旁。偏好保存核对返回的用户和开关值后广播，切换标签再返回时复用同一请求。资料单字段保存保留其他字段草稿。样式见 `css/auth.css` 的 `.sdt-save-status`。 [2026-12-14 | Codex | GPT-6]

## 首屏账号请求

- 主站和 www 主站有 `window.sdtInitialViewer` 时，导航与页面共用首次 `/v1/me`，两端读取后即释放。主站在资料更新、页面离开或超过 10 秒时也会释放。后续刷新独立请求，未接入的页面继续由导航直接读取账号。积分请求保持独立。 [2026-12-28 | Codex | GPT-6]

## 启航星锁 Pro 弹窗

- `js/auth.js` 的 `loadStarLockSDK` 及 `renderChallenge` 根据服务端返回的 SDK 路径分别加载开源与 Pro。Pro 使用独立可见的对话框，统一覆盖邮箱验证码、密码重置、解绑和访问保护。切换语音和出题由 Pro 组件处理。配套样式在 `css/auth.css`，回归测试见 `scripts/starlock-pro.test.cjs`。 [2027-01-01 | Codex | GPT-6]
- 本地移动端已验证 Pro 显示、主动切换语音、无自动播放与关闭弹窗。发布需用 `scripts/deploy-auth-assets.py` 先检查再成对部署，确认正式页面已更新后才可切换 API 出题配置。服务器 SSH 握手中断，部署锁未改动。 [2027-01-01 | Codex | GPT-6]

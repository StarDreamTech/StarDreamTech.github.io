# 星锁公开试玩样题

`projects/starlock/demo/` 的公开演示使用 StarLock 仓库 `examples/static-demo/public/` 下的合成样题，包含演示答案，只供静态试玩。此处旧版聚合文件 `challenges.json` 有 8 类共 32 题。同步立体字时更新了聚合文件及 `challenges/{text,digits,arithmetic,text_click}/` 下的 16 个单题文件，按字节比对上游并逐题核对聚合记录。 [2026-12-31 | Codex | GPT-6]

中英文入口已包含第九种 `gif_letters`。新页面从 `challenges/gif_letters/0.json` 至 `3.json` 加载合成样题，旧聚合文件保持八种。英文页面通过 `scripts/build-english.mjs` 生成 `demo.en.js`，并由 `js/demo-english.js` 翻译题面和播放按钮。核对中英文语言切换、主脚本路径、四份样题与 StarLock 构建结果，以及统计脚本和主题的加载顺序。 [2026-12-31 | Codex | GPT-6]

试玩弹窗的星锁标识由 StarLock 浏览器组件提供。中英文页面同步同一份静态演示构建，加载时循环显示星形与锁形，出题后标题图标再播放一次。英文脚本仅改写样题资源的解析基址。 [2026-12-31 | Codex | GPT-6]

字符、数字、算术、GIF 字母、文字点选共 20 份样题同步自 StarLock 的六种渲染风格。点选在 8 个候选字中按顺序点 3 个，仍用原有点击容差。旧版聚合文件同步其中 16 份非 GIF 样题。中英文入口共用样题目录，不需要复制服务端字体。 [2026-12-31 | Codex | GPT-6]

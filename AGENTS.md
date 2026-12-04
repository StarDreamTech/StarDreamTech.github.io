# AGENTS.md — StarDreamTech.github.io

## 项目知识库与自动维护

- 处理本项目任务前，先读 [项目 skill](.agents/skills/stardream-site/SKILL.md)，再按索引查阅 `references/` 中对应主题资料。
- 每完成一段有结论的工作，主动核对知识库；有新的已确认决策、已核实实现、踩坑或待办就顺手更新，不等用户提醒；没有新信息就不动。
- 只写已核实事实并注明必要的源码/配置路径或验证依据；讨论中的方案、未验证的猜测标「待定」，不把计划写成已完成。
- `SKILL.md` 仅保留项目概览、关键约定与资料索引，细节拆到 `references/`；就地修改旧内容，直接替换过时结论，不堆叠追加，不复制大段代码，写文件路径即可。
- **Agent 留痕标记**：在知识库或进度记录中新增/修订已核实结论时，于条目末尾附来源标记 `[YYYY-MM-DD | <Agent/宿主> | <模型> | <可选短会话ID>]`（例：`[2026-11-26 | T3 Code / Antigravity | Gemini 4 Neon | 4ccf7163]`），便于跨工具快速回溯责任对话；绝不写入密钥或隐私信息。
- 不记录密钥、密码、Token 或隐私信息；更新文档不代表授权提交、推送、发布或部署，这些操作仍须按任务授权执行。
- 用户说「更新skill」时，从头回顾当前整个对话，提取所有值得保留的要点，与现有 skill 及 `references/` 对比：补遗漏、改过时、去重复，完成后列出本次新增与修改内容。
- 实际更新知识库后，在回复末尾用一句话说明本次记录了什么。
- **浏览器操作约定**：需要浏览器访问、截图或页面交互时，统一使用本机 **EgoLite**（`/Users/cpython666/.local/bin/ego-browser`，先读 `~/.codex/skills/ego-browser/SKILL.md` 并运行 `ego-browser skill` 按当场指南操作），**不要使用各 Agent 工具自带的内置浏览器**；user space 0 不得 `finish`，不干扰其他机器人 space。

## 全站统一账号静态资源（`css/auth.css`、`js/auth.js`）唯一真相源与发布规范

- 本仓库的 `css/auth.css` 与 `js/auth.js` 是全站统一账号弹窗（`stardreamfly.com`、`lock.stardreamfly.com`、`learnspider.stardreamfly.com`、`/u/*` 等）的**唯一本地真相源**；禁止直接在线上服务器手改或跳过本地仓库散装 `scp` 覆盖。`[2026-12-03 | Antigravity | Gemini 4 Neon | fd0f27e0]`
- 修改与部署必须严格按顺序执行：**本地修改 → `python3 scripts/deploy-auth-assets.py --check`（校验 JS↔CSS `sdt-*` 类名完整度 + 本地/锁文件/线上三方 SHA-256 漂移检测）→ `python3 scripts/deploy-auth-assets.py --deploy`（自动备份线上到 `/root/backups/auth-assets-*`、成对原子上传并回校验哈希）**；若检测到线上越界漂移，必须先 `--pull` 合并对齐再部署。`[2026-12-03 | Antigravity | Gemini 4 Neon | fd0f27e0]`

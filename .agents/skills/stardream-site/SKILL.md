---
name: stardream-site
description: StarDreamTech.github.io 项目知识库。处理本仓库的开发、配置、验证或运维任务前先读，并按维护规则同步已核实进展。
---

# StarDreamTech.github.io 项目知识库

## 项目概览

StarDreamTech.github.io — 简体中文（默认） | [English](README.en.md) `[2026-11-26 | T3 Code / Antigravity | Gemini 4 Neon | 4ccf7163]`

## 关键约定

- 仅记录已核实事实与源码/配置路径；讨论中或未验证事项标「待定」。
- 细节按主题拆到同目录 `references/`，不在 `SKILL.md` 堆叠长文或复制大段代码。
- 每次新增或修订进展时，附带 Agent 留痕标记 `[YYYY-MM-DD | <Agent/宿主> | <模型> | <可选短会话ID>]`。
- 不写入密钥、Token、Cookie 或隐私信息；更新文档不代表授权提交、推送或部署。

- [统一账号弹窗与收支明细](references/account-dialog.md) 包含响应式布局、字体、缓存更新与回归验收方法。 [2026-12-16 | Codex | GPT-6]

## 资料索引

- 更新项目状态时同步检查中英文项目页、首页筛选数和 llms.txt。先运行 `node scripts/build-english.mjs` 与 `node scripts/check-i18n.mjs`，再运行 `node scripts/check-search.mjs --releases` 通过已登录的 gh CLI 核对 GitHub 正式发行附件及版本。星相和星盘已有下载包，星锁的静态演示与 Cloud 接入入口分开维护。 [2027-01-01 | Codex | GPT-6]

- 项目说明与入口：见仓库根目录 `README.md`。
- 官网首页 `#extensions` 展示星梦启航新标签页和星使独立侧栏，独立于开源项目数量和发布筛选。商店直链和图标对应关系见 `index.html` 和 `scripts/check-search.mjs`。更新时核对 Chrome 应用商店、翻译表、中英文 llms.txt 和星使详情页 `#chrome`，区分独立扩展与桌面版内置配套扩展。 [2027-01-02 | Codex | GPT-6]
- 星使桌面版安装入口由 `index.html`、`projects/starenvoy/index.html` 和相应英文页提供。安装命令只信任 `stardreamtech/tap/starenvoy`，Windows 和 Mac 下载使用 StarEnvoy 正式版的 `releases/latest/download` 固定文件名。更新时核对复制按钮的 `data-copy`、翻译表、首页筛选数量和两个下载地址。 [2026-12-21 | Codex | GPT-6]
- 全站统一账号静态资源发布脚本与锁文件：`scripts/deploy-auth-assets.py`、`scripts/auth-assets.lock.json`（本地唯一真相源 `css/auth.css`、`js/auth.js` → RackNerd `/var/www/start/`，强制执行 JS↔CSS 类名校验、漂移拦截与发布前自动备份）`[2026-12-03 | Antigravity | Gemini 4 Neon | fd0f27e0]`。

- 云推广展示与发布记录：[cloud-promotions.md](references/cloud-promotions.md) `[2026-12-04 | 星梦科技 PM / OpenBot | GPT-6]`。

- [博客预渲染与发布](references/blog-ssg.md) 涵盖星锁互动文章、独立页面与主站目录更新。 [2026-12-20 | Codex | GPT-6]
- [星锁公开试玩样题](references/starlock-demo.md) 说明静态题库的来源与同步检查。 [2026-12-31 | Codex | GPT-6]

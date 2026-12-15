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

- 统一账号「星梦币 → 收支明细」使用 /v1/points/transactions，每页 20 条，默认日常收支（含星门独立补偿），可切换星门用量和全部流水。未合并预扣与结算。已在 /tg#sdt=points:tx 验证补偿显示、分类和加载更多，320/390/1180 像素无横向溢出。主站引用 auth.js?v=29 与 auth.css?v=17，变更后须同步更新版本以避开旧缓存。[2026-12-15 | Codex | GPT-6]

## 资料索引

- 项目说明与入口：见仓库根目录 `README.md`。
- 全站统一账号静态资源发布脚本与锁文件：`scripts/deploy-auth-assets.py`、`scripts/auth-assets.lock.json`（本地唯一真相源 `css/auth.css`、`js/auth.js` → RackNerd `/var/www/start/`，强制执行 JS↔CSS 类名校验、漂移拦截与发布前自动备份）`[2026-12-03 | Antigravity | Gemini 4 Neon | fd0f27e0]`。

- 云推广展示与发布记录：[cloud-promotions.md](references/cloud-promotions.md) `[2026-12-04 | 星梦科技 PM / OpenBot | GPT-6]`。

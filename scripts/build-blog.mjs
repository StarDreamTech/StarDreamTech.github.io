#!/usr/bin/env node
/**
 * 把星梦技术博客的文章预渲染成静态页，供 Google / Bing / AI 抓取器直接读到正文。
 *
 * 数据来源：https://api.stardreamfly.com/v1/blog/*
 * 产出：
 *   blog/p/<unique_id>/index.html   每篇一个可收录的独立网址
 *   blog/sitemap.xml                     同步公开文章 URL（登录/会员可见的篇目不收录）
 *
 * 用法：node scripts/build-blog.mjs [--api=https://api.stardreamfly.com] [--dry] [--set=10]
 * 说明：登录可见 / 会员可见的文章只生成标题与摘要，正文不落盘，并加 noindex。
 */
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { tagsFor, productUrl } from "../blog/products.mjs";
import { renderMotionFigures } from "./blog-motion-figures.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = Object.fromEntries(
  process.argv.slice(2).map((a) => {
    const m = a.match(/^--([^=]+)(?:=(.*))?$/);
    return m ? [m[1], m[2] ?? true] : [a, true];
  }),
);
const API = args.api && args.api !== true ? String(args.api) : "https://api.stardreamfly.com";
// A collection-only build must not remove other pages or replace the full sitemap.
const SET = args.set;
if (SET !== undefined && !/^[1-9]\d*$/.test(String(SET))) throw Error("Invalid --set");
const DRY = Boolean(args.dry);
const BLOG = "https://blog.stardreamfly.com";
const SITE = "https://stardreamfly.com";

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function plainSummary(raw) {
  let s = String(raw ?? "");
  s = s.replace(/!\[[^\]]*]\([^)\n]*\)?/g, " ");
  s = s.replace(/\[([^\]\n]+)\]\(([^)\n]+)\)/g, (_, label, href) => {
    const text = String(label).trim();
    if (!text || text === String(href).trim() || /^https?:\/\//i.test(text)) return " ";
    return " " + text + " ";
  });
  s = s.replace(/(?:Article|Comments)\s+URL\s*:\s*/gi, " ");
  s = s.replace(/Points\s*:\s*\d+/gi, " ");
  s = s.replace(/#\s*Comments\s*:\s*\d+/gi, " ");
  s = s.replace(/https?:\/\/\S+/gi, " ");
  s = s.replace(/<[^>\n]{0,200}>?/g, " ");
  s = s.replace(/(\S{2,})(?:\s+\1\b)+/g, "$1");
  return s.replace(/\s+/g, " ").trim();
}

function inlineMd(s) {
  let out = esc(s);
  out = out.replace(/!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g, '<img src="$2" alt="$1" loading="lazy" decoding="async">');
  out = out.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener nofollow">$1</a>');
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  return out.replace(/href="https:\/\/((?:[a-z0-9-]+\.)*stardreamfly\.com)\/([^"]*)" target="_blank" rel="noopener nofollow"/g,
    'href="https://$1/$2" target="_blank" rel="noopener"');
}

/** 与 blog/index.html 中 renderMarkdown 相同的轻量渲染器 */
function renderMarkdown(md) {
  const blocks = [];
  let text = String(md || "").replace(/\r\n/g, "\n");
  text = text.replace(/```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g, (_, lang, code) => {
    const idx = blocks.length;
    blocks.push(`<pre><code class="lang-${esc(lang)}">${esc(code)}</code></pre>`);
    return `\n@@CODE_${idx}@@\n`;
  });
  const lines = text.split("\n");
  let html = "";
  let inList = false;
  for (const raw of lines) {
    const line = raw.trimEnd();
    const codeM = line.match(/^@@CODE_(\d+)@@$/);
    if (codeM) {
      if (inList) { html += "</ul>"; inList = false; }
      html += blocks[Number(codeM[1])];
      continue;
    }
    if (!line.trim()) { if (inList) { html += "</ul>"; inList = false; } continue; }
    const h = line.match(/^(#{1,4})\s+(.+)$/);
    if (h) {
      if (inList) { html += "</ul>"; inList = false; }
      const lv = h[1].length;
      html += `<h${lv}>${inlineMd(h[2])}</h${lv}>`;
      continue;
    }
    if (line.startsWith("> ")) {
      if (inList) { html += "</ul>"; inList = false; }
      html += `<blockquote>${inlineMd(line.slice(2))}</blockquote>`;
      continue;
    }
    const li = line.match(/^[-*+]\s+(.+)$/);
    if (li) {
      if (!inList) { html += "<ul>"; inList = true; }
      html += `<li>${inlineMd(li[1])}</li>`;
      continue;
    }
    if (inList) { html += "</ul>"; inList = false; }
    html += `<p>${inlineMd(line)}</p>`;
  }
  if (inList) html += "</ul>";
  return html;
}

async function getJSON(path) {
  const res = await fetch(API + path, { headers: { "User-Agent": "stardream-blog-ssg/1.0" } });
  if (!res.ok) throw new Error(`${path} -> HTTP ${res.status}`);
  return res.json();
}

const fmtDate = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const THEME_INIT = `<script>(function(){var t=null,m=document.cookie.match(/(?:^|; )sdt-theme=(light|dark)/);if(m)t=m[1];if(!t){try{var s=localStorage.getItem('sdt-theme');if(s==='light'||s==='dark')t=s;}catch(e){}}if(!t)t=matchMedia('(prefers-color-scheme:light)').matches?'light':'dark';document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem('sdt-theme',t);}catch(e){}})();</script>`;

const NAV = `<header class="sdt-bar">
    <nav class="sdt-links" aria-label="星梦">
      <a data-sdt="start" href="${SITE}/">星梦启航</a>
      <a data-sdt="ai" href="https://ai.stardreamfly.com/">星门 AI</a>
      <a data-sdt="blog" href="${BLOG}/">博客</a>
      <a data-sdt="wiki" href="https://wiki.stardreamfly.com/">星梦百科</a>
      <a data-sdt="learn" href="https://learnspider.stardreamfly.com/">爬虫百战成神</a>
      <a data-sdt="lock" href="https://lock.stardreamfly.com/">星锁 Cloud</a>
      <a data-sdt="watch" href="https://watch.stardreamfly.com/">星哨监控</a>
      <a data-sdt="tech" href="https://tech.stardreamfly.com/">星梦科技</a>
      <a data-sdt="more" href="${SITE}/more/support">+更多</a>
    </nav>
    <div class="nav-links sdt-tools">
      <button type="button" class="sky-toggle" id="theme-btn" aria-label="切换深色/浅色主题" title="切换白昼/星空主题">
        <span class="sky-clouds"></span>
        <span class="sky-stars"><i></i><i></i><i></i><i></i><i></i></span>
        <span class="sky-orb"></span>
      </button>
    </div>
  </header>`;

function page({ image, title, description, canonical, robots, jsonld, body, locked, productTags }) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="utf-8">
  <link rel="stylesheet" href="https://stardreamfly.com/nav/sdt-nav.css?v=content1">
  ${THEME_INIT}
  <style>html{background:#05060f}html[data-theme=light]{background:#f3f0f8}</style>
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${esc(canonical)}">
  ${robots ? `<meta name="robots" content="${esc(robots)}">` : ""}
  <meta property="og:type" content="article">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${esc(canonical)}">
  <meta property="og:site_name" content="星梦科技 StarDreamTech">
  <link rel="icon" type="image/svg+xml" href="https://stardreamfly.com/nav/blog.svg">
  <link rel="stylesheet" href="/blog/blog.css">
  ${productTags.length ? '<link rel="stylesheet" href="/blog/product-article.css?v=1">' : ""}
  ${image ? `<meta property="og:image" content="${esc(image)}">` : ""}
  <link rel="stylesheet" href="/blog/reading-tools.css?v=3">
  <script src="/blog/reading-tools.js?v=5" defer></script>
  <link rel="stylesheet" href="/css/auth.css?v=24">
  <script src="/js/analytics.js" defer></script>
  <script src="/js/auth.js?v=39" defer></script>
  ${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ""}
</head>
<body>
  ${NAV}
  <main class="wrap">
    <div class="article">
      ${body}
    </div>
  </main>
  <script defer src="https://stardreamfly.com/nav/sdt-theme.js?v=content1"></script>
  ${locked ? '<script defer src="/blog/post-unlock.js?v=2"></script>' : ""}
</body>
</html>`.replace(/^ +$/gm, "");
}

function renderPost(post) {
  const html = renderMarkdown(post.content)
    .replace(/href="https:\/\/stardreamfly\.com\/wiki\/\?term=([a-z0-9-]+)"/g, 'href="https://wiki.stardreamfly.com/term/$1/"')
    .replaceAll('href="https://stardreamfly.com/blog/p/', 'href="https://blog.stardreamfly.com/p/');
  return post.id === 126 ? renderMotionFigures(html) : html;
}

async function main() {
  const setsRes = await getJSON("/v1/blog/sets").catch(() => ({ sets: [] }));
  const setTitle = new Map((setsRes.sets || []).map((s) => [s.id, s.title]));

  const posts = [];
  let pageNo = 1;
  let total = Infinity;
  while (posts.length < total && pageNo <= 20) {
    const data = await getJSON(`/v1/blog/posts?page=${pageNo}&page_size=50${SET ? "&set_id=" + SET : ""}`);
    total = data.total ?? posts.length;
    posts.push(...(data.posts || []));
    if (!data.posts || data.posts.length === 0) break;
    pageNo += 1;
  }
  console.log(`列表 ${posts.length} / 总数 ${total}`);

  const outDir = join(ROOT, "blog", "p");
  if (SET && (!posts.length || posts.length !== total)) throw Error("专栏列表不完整");
  if (!DRY && !SET) await rm(outDir, { recursive: true, force: true }).catch(() => {});

  const publicUrls = [];
  let gated = 0;
  let failed = 0;
  for (const p of posts) {
    const slug = String(p.unique_id || p.id);
    let detail;
    try {
      detail = await getJSON(`/v1/blog/posts/${encodeURIComponent(p.id)}`);
    } catch (err) {
      failed += 1;
      console.error("×", slug, err.message);
      continue;
    }
    const post = detail.post || p;
    if (!/^[a-zA-Z0-9_-]+$/.test(slug) || post.id !== p.id) throw Error("Unexpected blog post " + slug);
    const locked = Boolean(detail.locked) || ["登录可见", "会员可见"].includes(post.privacy);
    const lesson = slug.startsWith("spider-");
    const lessonLinks = lesson ? `<div class="back" style="display:flex;flex-wrap:wrap;gap:14px">
        <a href="https://learnspider.stardreamfly.com/#/articles">← 学习目录</a>
        <a href="https://wiki.stardreamfly.com/?article=${slug.slice(7)}">星梦百科 · 本文术语 ↗</a>
      </div>
      <img src="${esc(post.featured_image)}" width="1200" height="630" style="display:block;width:100%;max-width:540px;height:auto;border-radius:14px;margin:18px 0" alt="">
      ${locked ? `<p>${esc(post.summary)}</p>` : ""}` : "";
    const productTags = tagsFor(post);
    const canonical = `${BLOG}/p/${encodeURIComponent(slug)}/`;
    const summary = plainSummary(post.summary) || (!locked && plainSummary(post.content).slice(0, 140)) || `${post.title} —— 星梦技术博客`;
    const description = summary.length > 150 ? summary.slice(0, 147).trimEnd() + "…" : summary;
    const date = fmtDate(post.created_at);
    const updated = post.updated_at ? post.updated_at.slice(0, 10) : date;
    const setNames = (detail.sets || []).map((s) => s.title || setTitle.get(s.id)).filter(Boolean);

    if (locked) gated += 1;

    const topics = [...setNames, ...productTags.map(p => p.name + " " + p.en)];
    const jsonld = locked
      ? null
      : {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description,
          datePublished: post.created_at,
          dateModified: post.updated_at || post.created_at,
          inLanguage: "zh-CN",
          author: { "@type": "Organization", name: "星梦科技 StarDreamTech", url: `${SITE}/` },
          publisher: {
            "@type": "Organization",
            name: "星梦科技 StarDreamTech",
            logo: { "@type": "ImageObject", url: `${SITE}/favicon.svg` },
          },
          mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
          url: canonical,
          ...(post.featured_image ? { image: [post.featured_image] } : {}),
          ...(topics.length ? { about: topics.map((n) => ({ "@type": "Thing", name: n })) } : {}),
        };

    const topicLinks = productTags.map(p =>
      `<a class="product-tag" href="${productUrl(p)}"><img src="${p.logo}" width="21" height="21" alt="">${p.name}</a>`
    ).join("");
    const body = `<div class="back"><a href="/">← 返回文章列表</a></div>
      <h1>${esc(post.title)}</h1>
      <div class="article-meta">
        ${topicLinks}
        ${date ? `<span>发布于 ${esc(date)}</span>` : ""}
        ${post.visit_count != null ? `<span>阅读 ${Number(post.visit_count) || 0}</span>` : ""}
        ${post.privacy && post.privacy !== "公开" && post.privacy !== "public" ? `<span class="pill" style="padding:2px 9px;font-size:12px">${esc(post.privacy)}</span>` : ""}
        ${setNames.map((n) => `<span class="pill" style="padding:2px 9px;font-size:12px">${esc(n)}</span>`).join("")}
      </div>
      ${lessonLinks}
      ${
        locked
          ? `<div id="sdt-post-body" data-post-id="${esc(post.id)}" data-locked="1"><div style="padding:24px;border-radius:14px;border:1px solid var(--border);background:var(--chip-bg);text-align:center">
        <p style="margin:0 0 14px;font-size:15px">${detail.locked === "vip_required" ? "使用全站会员账号即可阅读全文。" : "登录星梦账号后即可免费阅读全文。"}</p>
        <button class="btn" type="button" onclick="document.querySelector('.nav-auth-btn')?.click()">立即登录解锁全文</button>
      </div></div>`
          : `<div class="md">${renderPost(post)}</div>`
      }
      <aside class="sdt-ai-cta" aria-label="星门 StarGate AI 服务推荐">
        <div class="sdt-ai-cta-body">
          <div class="sdt-ai-cta-kicker">✦ 星门 StarGate · 低价不掺水</div>
          <p class="sdt-ai-cta-title">实战需要调用 GPT-5.4 / Claude / Gemini？</p>
          <p class="sdt-ai-cta-desc">OpenAI 0.06× 起 · Gemini 0.22× · Claude 0.25× · AI 生图 ¥0.05/张，1 元起用、不降智，主站星梦币通用。</p>
        </div>
        <div class="sdt-ai-cta-actions">
          <a class="sdt-ai-cta-btn" href="https://ai.stardreamfly.com/" target="_blank" rel="noopener noreferrer">立即体验星门 AI →</a>
          <a class="sdt-ai-cta-sub" href="https://qm.qq.com/q/GOSyPjy4CW" target="_blank" rel="noopener noreferrer">加入交流群</a>
        </div>
      </aside>`;

    const html = page({
      image: post.featured_image,
      title: `${post.title} · 星梦技术博客`,
      description,
      canonical,
      robots: locked ? "noindex,follow" : undefined,
      jsonld,
      body,
      locked,
      productTags,
    });

    if (!DRY) {
      const dir = join(outDir, slug);
      await mkdir(dir, { recursive: true });
      await writeFile(join(dir, "index.html"), html, "utf8");
    }
    if (!locked) publicUrls.push({ loc: canonical, lastmod: updated, title: post.title });
  }

  // 博客属于主站。禁止用文章列表覆盖 tech 产品站地图。
  if (failed) throw new Error("文章构建不完整，保留原地图");
  const sitemapPath = join(ROOT, "blog", "sitemap.xml");
  const block = publicUrls
    .sort((a, b) => (a.lastmod < b.lastmod ? 1 : -1))
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`)
    .join("\n");
  const out = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${block}
</urlset>
`;
  if (SET) {
    console.log(`专栏 ${SET}，公开 ${publicUrls.length} 篇，受限 ${gated} 篇，保留全站地图`);
    return;
  }
  if (!DRY) await writeFile(sitemapPath, out, "utf8");

  console.log(`生成 ${publicUrls.length} 篇公开文章，${gated} 篇登录/会员可见（noindex，不进 sitemap），失败 ${failed} 篇`);
  console.log(`sitemap 条目：${(out.match(/<url>/g) || []).length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

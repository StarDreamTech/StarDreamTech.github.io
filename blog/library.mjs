import { products, tagsFor, productUrl, productCounts, selectPosts } from "./products.mjs?v=5";

const API = "https://api.stardreamfly.com";
const app = document.getElementById("app");
function esc(s) {
  return String(s ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );
}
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
const vid = (() => {
  try {
    let v = localStorage.getItem("sdt_vid");
    if (!v) {
      v = crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2);
      localStorage.setItem("sdt_vid", v);
    }
    return v;
  } catch {
    return "anon";
  }
})();
function track(eventType, target = "", meta = {}) {
  fetch(API + "/v1/events", {
    method: "POST",
    credentials: "include",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      visitor_id: vid,
      site: "blog.stardreamfly.com",
      event_type: eventType,
      target: String(target || ""),
      meta,
    }),
  }).catch(() => {});
}

const paths = {
  search: '<circle cx="10.4" cy="10.4" r="6.8"/><path d="m15.5 15.5 5 5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.3M3 12h.3M3 19h.3"/>',
  book: '<path d="M12 6C8 3 5 3 2 4v15c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-6-1-10 2Zm0 0v15"/>',
  eye: '<path d="M2 12c4.5-9.5 15.5-9.5 20 0-4.5 9.5-15.5 9.5-20 0Z"/><circle cx="12" cy="12" r="3"/>',
  clear: '<path d="m6 6 12 12m0-12L6 18"/>',
};
function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}

const productLabel = (p) =>
  p.id === "learnspider"
    ? '<span><span class="lib-prefix">爬虫</span>百战成神</span>'
    : `<span>${p.name}</span>`;
const logo = (p) => `<img class="lib-logo" src="${p.logo}" width="25" height="25" alt="">`;
const $ = (selector) => app.querySelector(selector);
const requests = new Map();
let sets = [];
let serial = 0;
let state;
let inputTimer;

async function read(path) {
  const response = await fetch(API + "/v1/blog/" + path, { signal: AbortSignal.timeout?.(15000) });
  if (!response.ok) throw Error("文章读取失败");
  return response.json();
}

// Only public list metadata is fetched. No restricted article bodies are cached.
function collection(set) {
  if (!requests.has(set)) {
    const page = (n) => read(`posts?page_size=50&page=${n}${set ? "&set_id=" + set : ""}`);
    requests.set(
      set,
      page(1)
        .then(async (first) => {
          const count = Math.ceil(first.total / 50);
          const rest = await Promise.all(
            Array.from({ length: Math.max(count - 1, 0) }, (_, i) => page(i + 2)),
          );
          const all = [first, ...rest].flatMap((r) => r.posts || []);
          return Array.from(new Map(all.map((p) => [p.id, p])).values());
        })
        .catch((error) => {
          requests.delete(set);
          throw error;
        }),
    );
  }
  return requests.get(set);
}

function parse() {
  const q = new URLSearchParams(location.search);
  const product = products.find((p) => p.id === q.get("product"))?.id || "";
  return {
    product,
    set: product ? 0 : Math.max(0, parseInt(q.get("set") || q.get("set_id"), 10) || 0),
    sort: ["views", "oldest", "latest", "recommended"].includes(q.get("sort")) ? q.get("sort") : "",
    q: q.get("q") || "",
    view: q.get("view") === "list" ? "list" : "grid",
    publicOnly: q.get("access") === "public",
    page: Number(q.get("page")) || 1,
  };
}

function save(replace) {
  const q = new URLSearchParams();
  if (state.product) q.set("product", state.product);
  if (state.set) q.set("set", state.set);
  if (state.q.trim()) q.set("q", state.q.trim());
  if (state.sort) q.set("sort", state.sort);
  if (state.view === "list") q.set("view", "list");
  if (state.publicOnly) q.set("access", "public");
  if (state.page > 1) q.set("page", state.page);
  const link = location.pathname + (q.toString() ? "?" + q : "");
  if (link !== location.pathname + location.search)
    history[replace ? "replaceState" : "pushState"](null, "", link);
}

function change(patch, replace = false) {
  clearTimeout(inputTimer);
  state = { ...state, q: $("#blog-q").value, page: 1, ...patch };
  save(replace);
  render();
}

function shell() {
  app.innerHTML = `
  <section class="lib-top">
    <div><h1>星梦技术博客</h1><p>产品图解、技术教程与开发记录</p></div>
    <form class="lib-search" role="search">${icon("search")}
      <input id="blog-q" type="search" aria-label="搜索文章" autocomplete="off" placeholder="搜索文章、产品或关键词">
      <kbd>/</kbd>
    </form>
  </section>
  <div class="lib-frame">
    <aside class="lib-side">
      <nav aria-label="按产品筛选" class="lib-products">
        <a href="/" data-product="">${icon("grid")}<span>全部文章</span><small></small></a>
        ${products.map((p) => `<a href="${productUrl(p)}" title="${p.name} · ${p.en}" data-product="${p.id}">${logo(p)}${productLabel(p)}<small></small></a>`).join("")}
      </nav>
      <nav class="lib-sets" aria-label="按专栏筛选"></nav>
    </aside>
    <section class="lib-feed" aria-label="文章列表">
      <div class="lib-bar">
        <div class="lib-result" role="status"></div>
        <div class="lib-controls">
          <label class="lib-free"><input type="checkbox">只看公开</label>
          <details class="lib-sort">
            <summary aria-label="排序方式"><span>推荐排序</span><svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m3 6 5 5 5-5"/></svg></summary>
            <div role="group" aria-label="文章排序"></div>
          </details>
          <div role="group" aria-label="视图" class="lib-switch">
            <button type="button" data-view="grid" aria-label="卡片视图" title="卡片视图">${icon("grid")}</button>
            <button type="button" data-view="list" aria-label="列表视图" title="列表视图">${icon("list")}</button>
          </div>
        </div>
      </div>
      <div class="lib-current"></div>
      <div id="lib-posts"></div>
      <nav class="lib-pages" aria-label="文章分页"></nav>
    </section>
  </div>`;
  app.append(document.querySelector("#recommendations").content.cloneNode(true));
  const input = $("#blog-q");
  $(".lib-search").onsubmit = (e) => {
    e.preventDefault();
    change({ q: input.value.trim() }, true);
    if (state.q) track("blog_search", state.q);
  };
  input.oninput = (e) => {
    clearTimeout(inputTimer);
    if (!e.isComposing) inputTimer = setTimeout(() => change({}, true), 140);
  };
  input.oncompositionend = () => {
    clearTimeout(inputTimer);
    change({}, true);
  };
  const picker = $(".lib-sort");
  picker.onclick = (e) => {
    const button = e.target.closest("[data-sort]");
    if (!button) return;
    picker.open = false;
    picker.querySelector("summary").focus();
    change({sort: button.dataset.sort});
  };
  document.addEventListener("click", (e) => { if (!picker.contains(e.target)) picker.open = false; });
  picker.onkeydown = (e) => {
    if (e.key === "Escape") {
      picker.open = false;
      picker.querySelector("summary").focus();
    }
  };
  picker.onfocusout = (e) => { if (!picker.contains(e.relatedTarget)) picker.open = false; };
  $("#lib-posts").addEventListener("error", (e) => {
    if (e.target.matches("img.lib-cover") && !e.target.dataset.fallback) {
      e.target.dataset.fallback = "1";
      e.target.src = "/blog/media/editions/default.svg";
    }
  }, true);
  $(".lib-free input").onchange = (e) => change({ publicOnly: e.target.checked });
  app.addEventListener("click", (e) => {
    const t = e.target.closest(
      "[data-product],[data-set],[data-view],[data-page],[data-reset],[data-retry],[data-remove]",
    );
    if (!t || e.metaKey || e.shiftKey || e.ctrlKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const d = t.dataset;
    if ("product" in d) {
      if (!d.product) change({ product: "", set: 0, q: "", publicOnly: false });
      else change({ product: d.product, set: 0 });
    }
    if ("set" in d) change({ set: Number(d.set), product: "" });
    if (d.view) change({ view: d.view, page: state.page });
    if (d.page) change({ page: Number(d.page) });
    if ("reset" in d) change({ product: "", set: 0, q: "", publicOnly: false });
    if ("remove" in d) change({ [d.remove]: d.remove === "set" ? 0 : "" });
    if ("retry" in d) render();
    const feed = $(".lib-feed");
    if (d.page || t.closest(".lib-card") || t.closest(".lib-side")) {
      if (feed.getBoundingClientRect().top < 0) feed.scrollIntoView({ block: "start" });
    }
  });
  document.addEventListener("keydown", (e) => {
    if (
      e.key !== "/" ||
      e.metaKey ||
      e.ctrlKey ||
      e.altKey ||
      e.target.closest("input,textarea,[contenteditable]")
    )
      return;
    e.preventDefault();
    input.focus();
  });
}

const dateFormatter = new Intl.DateTimeFormat("zh-CN", {
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
// A new article is already available through the API while the next static
// build is pending. Use the site's reader until its permanent URL is ready.
const directory = document.querySelector("details.wrap");
const publicPages = new Set([...directory?.querySelectorAll('a[href^="/p/"]') || []].map(a => a.pathname));
function articleURL(post) {
  const path = "/p/" + encodeURIComponent(post.unique_id || post.id) + "/";
  if (directory && post.privacy === "public" && !publicPages.has(path)) {
    return "https://stardreamfly.com/blog/" + encodeURIComponent(post.id);
  }
  return path;
}
function card(post, index) {
  const tags = tagsFor(post);
  const src = /^https:\/\/(?:oss\.)?stardreamfly\.com\//.test(post.featured_image)
    ? post.featured_image
    : "/blog/media/editions/default.svg";
  const link = articleURL(post);
  const summary = plainSummary(post.summary)
    .replace(/[#*`]+/g, " ")
    .trim();
  const localDate = dateFormatter.format(new Date(post.created_at));
  return `<article class="lib-card${src ? " has-cover" : ""}">
    ${src ? `<img class="lib-cover" alt="" src="${esc(src)}" width="1200" height="630" decoding="async" fetchpriority="${index === 0 ? "high" : "auto"}" loading="${index < 2 ? "eager" : "lazy"}">` : ""}
    <div class="lib-text">
      <div class="lib-meta">
        ${tags.map((p) => `<a class="lib-tag" data-product="${p.id}" href="${productUrl(p)}">${logo(p)}${p.name}</a>`).join("")}
        <time>${esc(localDate)}</time>
        ${post.privacy !== "public" && post.privacy !== "公开" ? `<small>${esc(post.privacy)}</small>` : ""}
        <span class="lib-count" title="阅读量">${icon("eye")}${Number(post.visit_count) || 0}</span>
      </div>
      <h3><a class="lib-link" href="${link}">${esc(post.title)}</a></h3>
      ${summary ? `<p>${esc(summary)}</p>` : ""}
    </div>
  </article>`;
}

async function render() {
  const version = ++serial;
  const display = $("#lib-posts");
  const product = products.find((p) => p.id === state.product);
  const set = sets.find((s) => s.id === state.set);
  if ($("#blog-q").value !== state.q) $("#blog-q").value = state.q;
  $(".lib-free input").checked = state.publicOnly;
  const sorts = [["", state.set ? "专栏顺序" : "推荐排序"], ["latest","最新发布"], ["views","阅读最多"], ["oldest","最早发布"]];
  if (state.set) sorts.splice(1,0,["recommended","推荐排序"]);
  const active = !state.set && state.sort === "recommended" ? "" : state.sort;
  $(".lib-sort summary span").textContent = sorts.find(([key]) => key === active)[1];
  $(".lib-sort div").innerHTML = sorts.map(([key, label]) =>
    `<button type="button" data-sort="${key}" aria-pressed="${active === key}">${label}</button>`).join("");
  app
    .querySelectorAll(".lib-side [data-product]")
    .forEach((a) =>
      a.setAttribute("aria-current", String(!state.set && state.product === a.dataset.product)),
    );
  app
    .querySelectorAll(".lib-side [data-set]")
    .forEach((a) => a.setAttribute("aria-current", String(Number(a.dataset.set) === state.set)));
  app
    .querySelectorAll("[data-view]")
    .forEach((b) => b.setAttribute("aria-pressed", String(state.view === b.dataset.view)));
  document.title =
    (product?.name || set?.title || "星梦技术博客") +
    " · " +
    (product || set ? "星梦技术博客" : "星梦科技");
  display.setAttribute("aria-busy", "true");
  if (!display.children.length) display.innerHTML = '<div class="lib-wait" role="status">正在读取文章…</div>';
  try {
    const posts = await collection(state.set);
    if (version !== serial) return;
    const result = selectPosts(posts, state);
    if (result.page !== state.page) {
      state.page = result.page;
      save(true);
    }
    const name = product?.name || set?.title || (state.q.trim() ? "搜索结果" : "全部文章");
    const selected = product ? "product" : state.set ? "set" : "";
    const remove = selected
      ? `<button data-remove="${selected}" aria-label="移除筛选 ${esc(name)}" title="移除筛选">${icon("clear")}</button>`
      : "";
    $(".lib-result").innerHTML = `<h2>${esc(name)}</h2><span>${result.total} 篇</span>${remove}`;
    $(".lib-current").innerHTML = state.q.trim()
      ? `<button data-remove="q" aria-label="移除搜索词"><span>${esc(state.q.trim())}</span>${icon("clear")}</button>`
      : "";
    display.className = state.view === "grid" ? "lib-grid" : "lib-list";
    display.innerHTML =
      result.rows.map(card).join("") ||
      '<div class="lib-empty" role="status"><b>没有匹配的文章</b><button data-reset>清除筛选</button></div>';
    const { page, pages } = result;
    const pageButton = (n, label, disabled = false) =>
      `<button data-page="${n}" ${disabled ? "disabled" : ""} ${n === page ? 'aria-current="page"' : ""}>${label}</button>`;
    $(".lib-pages").innerHTML =
      pages < 2
        ? ""
        : pageButton(page - 1, "上一页", page === 1) +
          Array.from({ length: pages }, (_, i) => i + 1)
            .map((n) =>
              n === 1 || n === pages || Math.abs(n - page) <= 1
                ? pageButton(n, n)
                : Math.abs(n - page) === 2
                  ? "…"
                  : "",
            )
            .join("") +
          pageButton(page + 1, "下一页", page === pages);
    display.removeAttribute("aria-busy");
  } catch {
    if (version !== serial) return;
    display.removeAttribute("aria-busy");
    display.innerHTML =
      '<div class="lib-empty"><b>暂时无法加载文章</b><button data-retry>重试</button></div>';
    $(".lib-pages").innerHTML = "";
    $(".lib-result").textContent = "";
  }
}

async function boot() {
  const id = new URLSearchParams(location.search).get("id");
  if (id && /^[\w-]+$/.test(id)) {
    try {
      const post = (await read("posts/" + encodeURIComponent(id))).post;
      location.replace(articleURL(post));
      return;
    } catch {
      /* keep the catalog available */
    }
  }
  state = parse();
  shell();
  // Check the site permission only for signed-in readers.
  const nav = document.querySelector(".nav-links");
  async function writerLink() {
    if (!nav?.querySelector(".nav-auth-avatar")) return;
    observer.disconnect();
    try {
      const res = await fetch(API + "/v1/me", { credentials: "include", cache: "no-store" });
      if (!res.ok || !(await res.json()).user?.can_publish_blog) return;
      const link = document.createElement("a");
      link.textContent = "写文章";
      link.href = "https://stardreamfly.com/blog/write";
      link.className = "lib-write";
      $(".lib-controls").prepend(link);
    } catch { /* read-only browsing remains available */ }
  }
  const observer = new MutationObserver(writerLink);
  if (nav) observer.observe(nav, {childList: true, subtree: true});
  void writerLink();
  window.addEventListener("popstate", () => {
    clearTimeout(inputTimer);
    state = parse();
    render();
  });
  const firstRender = render();
  collection(0)
    .then((posts) => {
      const counts = productCounts(posts);
      app.querySelectorAll(".lib-products a").forEach((a) => {
        const id = a.dataset.product;
        a.querySelector("small").textContent = id
          ? (counts.get(id) ?? 0)
          : posts.length;
      });
    })
    .catch(() => {});
  try {
    sets = (await read("sets")).sets.filter((s) => s.post_count);
    $(".lib-sets").innerHTML =
      "<h2>技术专栏</h2>" +
      sets
        .map(
          (s) =>
            `<a href="/?set=${s.id}" data-set="${s.id}" aria-current="${s.id === state.set}">${icon("book")}<span>${esc(s.title.replace(/-合集$/, ""))}</span><small>${s.post_count}</small></a>`,
        )
        .join("");
    if (state.set) {
      $(".lib-sets [aria-current=true]")?.scrollIntoView({ block: "nearest", inline: "nearest" });
      render();
    }
  } catch {
    /* products remain available if collections are offline */
  }
  await firstRender;
}
boot();

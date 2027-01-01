(() => {
  const title = document.querySelector(".article > h1");
  const url = document.querySelector('link[rel="canonical"]')?.href;
  if (!title || !url || document.querySelector(".reading-tools")) return;

  const back = document.querySelector('.back a[href="/"]');
  if (back && document.referrer) {
    const from = new URL(document.referrer);
    if (from.origin === location.origin && from.pathname === "/" && !from.searchParams.has("id")) {
      back.href = from.pathname + from.search;
    }
  }

  // Only the public article itself. Do not include paywalls, navigation or promotions.
  const body = document.querySelector(".article > .md");
  const slug = new URL(url).pathname.match(/^\/p\/([a-zA-Z0-9_-]+)\/$/)?.[1];
  if (body && slug && !document.querySelector("#sdt-post-body")) {
    const host = document.createElement("div");
    host.className = "blog-copy";
    const meta = document.querySelector(".article > .article-meta");
    if (meta) {
      host.dataset.inline = "";
      meta.append(host);
    } else {
      title.after(host);
    }
    import("/js/blog-copy.mjs?v=2").then(({ mountCopy }) => {
      mountCopy(host, () => ({
        title: title.textContent.trim(), url,
        html: () => body.innerHTML,
        markdown: async () => {
          const response = await fetch("https://api.stardreamfly.com/v1/blog/posts/" + encodeURIComponent(slug),
            { credentials: "omit", cache: "no-store" });
          if (!response.ok) throw Error("无法获取公开正文，请刷新重试");
          const { post, locked } = await response.json();
          if (locked || !post?.is_published || post.privacy !== "public" ||
              String(post.unique_id || post.id) !== slug) throw Error("这篇文章暂不提供 Markdown");
          return post.content.split("<!-- vip -->", 1)[0];
        },
      }));
    }).catch(() => host.remove());
  }

  const tools = document.createElement("div");
  tools.className = "reading-tools";
  tools.setAttribute("role", "group");
  tools.setAttribute("aria-label", "文章阅读工具");
  tools.innerHTML = `
    <button type="button" aria-label="回到顶部" title="回到顶部" disabled>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V4m-7 7 7-7 7 7"/></svg>
    </button>
    <button type="button" aria-label="沉浸式阅读" title="沉浸式阅读" aria-pressed="false">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5"/>
        <path d="M5 5l14 14M19 5 5 19"/>
      </svg>
    </button>
    <button type="button" aria-label="复制文章标题和链接" title="复制文章标题和链接">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10 13.5a4.5 4.5 0 0 0 6.6.3l3.1-3.1a4.5 4.5 0 0 0-6.4-6.4l-1.8 1.8M14 10.5a4.5 4.5 0 0 0-6.6-.3l-3.1 3.1a4.5 4.5 0 0 0 6.4 6.4l1.8-1.8"/>
        <path d="m4 12 5 5L20 6"/>
      </svg>
    </button>
    <div class="reading-status" role="status"></div>
    <div class="reading-manual" hidden>
      <label for="reading-share-text">请手动复制标题和链接</label>
      <textarea id="reading-share-text" rows="5" readonly></textarea>
      <button type="button" aria-label="关闭">×</button>
    </div>`;
  document.body.append(tools);

  const [top, reading, copy, close] = tools.querySelectorAll("button");
  const status = tools.querySelector(".reading-status");
  const manual = tools.querySelector(".reading-manual");
  const input = manual.querySelector("textarea");
  const shareText = `${title.textContent.trim().replace(/\s+/g, " ")}\n${url}`;
  let timer;

  function updateTop() {
    top.disabled = window.scrollY <= 320;
  }
  updateTop();
  window.addEventListener("scroll", updateTop, { passive: true });
  top.addEventListener("click", () => {
    manual.hidden = true;
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: instant ? "instant" : "smooth" });
  });

  function toggleReading() {
    manual.hidden = true;
    // Keep the same line in view when the header and metadata disappear.
    const content = document.querySelector(".article > .md, #sdt-post-body") || title;
    const before = content.getBoundingClientRect().top;
    const scrolled = window.scrollY > 0;
    const active = document.body.classList.toggle("article-reading-mode");
    reading.setAttribute("aria-pressed", String(active));
    reading.title = active ? "退出沉浸式阅读" : "沉浸式阅读";
    reading.setAttribute("aria-label", reading.title);
    if (scrolled) {
      window.scrollBy({ top: content.getBoundingClientRect().top - before, behavior: "instant" });
    }
  }
  reading.addEventListener("click", toggleReading);

  function closeManual() {
    manual.hidden = true;
    copy.focus({ preventScroll: true });
  }
  close.addEventListener("click", closeManual);
  input.addEventListener("click", () => input.select());
  document.addEventListener("keydown", event => {
    if (event.key !== "Escape" || event.defaultPrevented) return;
    if (!manual.hidden) closeManual();
    else if (reading.getAttribute("aria-pressed") === "true") toggleReading();
  });

  function clearFeedback() {
    copy.classList.remove("copied");
    status.textContent = "";
  }
  copy.addEventListener("click", async () => {
    clearTimeout(timer);
    clearFeedback();
    manual.hidden = true;
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      input.value = shareText;
      manual.hidden = false;
      input.focus({ preventScroll: true });
      input.select();
      return;
    }
    copy.classList.add("copied");
    status.textContent = "文章标题和链接已复制";
    timer = setTimeout(clearFeedback, 1800);
  });
})();

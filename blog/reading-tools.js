(() => {
  const title = document.querySelector(".article > h1");
  const url = document.querySelector('link[rel="canonical"]')?.href;
  if (!title || !url || document.querySelector(".reading-tools")) return;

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
    <button type="button" aria-label="复制分享链接" title="复制分享链接">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10 13.5a4.5 4.5 0 0 0 6.6.3l3.1-3.1a4.5 4.5 0 0 0-6.4-6.4l-1.8 1.8M14 10.5a4.5 4.5 0 0 0-6.6-.3l-3.1 3.1a4.5 4.5 0 0 0 6.4 6.4l1.8-1.8"/>
        <path d="m4 12 5 5L20 6"/>
      </svg>
    </button>
    <div class="reading-status" role="status"></div>
    <div class="reading-manual" hidden>
      <label>请手动复制链接<input type="text" readonly></label>
      <button type="button" aria-label="关闭">×</button>
    </div>`;
  document.body.append(tools);

  const [top, reading, copy, close] = tools.querySelectorAll("button");
  const status = tools.querySelector(".reading-status");
  const manual = tools.querySelector(".reading-manual");
  const input = manual.querySelector("input");
  input.value = url;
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
      await navigator.clipboard.writeText(url);
    } catch {
      manual.hidden = false;
      input.focus({ preventScroll: true });
      input.select();
      return;
    }
    copy.classList.add("copied");
    status.textContent = "分享链接已复制";
    timer = setTimeout(clearFeedback, 1800);
  });
})();

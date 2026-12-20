(() => {
  const title = document.querySelector(".article > h1");
  const url = document.querySelector('link[rel="canonical"]')?.href;
  if (!title || !url || document.querySelector(".reading-tools")) return;

  const tools = document.createElement("div");
  tools.className = "reading-tools";
  tools.setAttribute("role", "group");
  tools.setAttribute("aria-label", "文章工具");
  tools.innerHTML = `
    <button type="button" aria-label="复制分享链接" title="复制分享链接">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M10 13.5a4.5 4.5 0 0 0 6.6.3l3.1-3.1a4.5 4.5 0 0 0-6.4-6.4l-1.8 1.8M14 10.5a4.5 4.5 0 0 0-6.6-.3l-3.1 3.1a4.5 4.5 0 0 0 6.4 6.4l1.8-1.8"/>
      </svg>
      <span>复制分享链接</span>
    </button>
    <button type="button" aria-label="回到顶部" title="回到顶部">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14M12 21V8m-6 6 6-6 6 6"/></svg>
      <span>回到顶部</span>
    </button>
    <div class="reading-status" role="status"></div>
    <div class="reading-manual" hidden>
      <label>请手动复制链接<input type="text" readonly></label>
      <button type="button" aria-label="关闭">×</button>
    </div>`;
  document.body.append(tools);

  const [copy, top, close] = tools.querySelectorAll("button");
  const status = tools.querySelector(".reading-status");
  const manual = tools.querySelector(".reading-manual");
  const input = manual.querySelector("input");
  input.value = url;
  let timer;

  function closeManual() {
    manual.hidden = true;
    copy.focus({ preventScroll: true });
  }
  close.addEventListener("click", closeManual);
  input.addEventListener("click", () => input.select());
  tools.addEventListener("keydown", event => {
    if (event.key === "Escape" && !manual.hidden) closeManual();
  });

  copy.addEventListener("click", async () => {
    clearTimeout(timer);
    status.textContent = "";
    manual.hidden = true;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      manual.hidden = false;
      input.focus({ preventScroll: true });
      input.select();
      return;
    }
    status.textContent = "分享链接已复制";
    timer = setTimeout(() => { status.textContent = ""; }, 2000);
  });

  top.addEventListener("click", () => {
    manual.hidden = true;
    title.tabIndex = -1;
    title.focus({ preventScroll: true });
    const instant = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: instant ? "instant" : "smooth" });
  });
})();

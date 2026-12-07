(() => {
  const API = "https://api.stardreamfly.com";
  const box = document.getElementById("sdt-post-body");
  if (!box || box.getAttribute("data-locked") !== "1") return;
  const postId = box.getAttribute("data-post-id");
  if (!postId) return;

  function esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[c]));
  }

  function inlineMd(s) {
    let out = esc(s);
    out = out.replace(
      /!\[([^\]]*)\]\((https?:\/\/[^)\s]+)\)/g,
      '<img src="$2" alt="$1" loading="lazy" decoding="async">'
    );
    out = out.replace(
      /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener nofollow">$1</a>'
    );
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return out;
  }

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
      if (!line.trim()) {
        if (inList) { html += "</ul>"; inList = false; }
        continue;
      }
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

  let unlocked = false;
  let inflight = false;

  async function tryUnlock() {
    if (unlocked || inflight) return;
    inflight = true;
    try {
      const res = await fetch(API + "/v1/blog/posts/" + encodeURIComponent(postId), {
        credentials: "include",
      });
      if (!res.ok) return;
      const data = await res.json();
      if (!data.locked && data.post && typeof data.post.content === "string") {
        unlocked = true;
        box.removeAttribute("data-locked");
        box.innerHTML = `<div class="md">${renderMarkdown(data.post.content)}</div>`;
      }
    } catch {
      // keep static locked card
    } finally {
      inflight = false;
    }
  }

  tryUnlock();
  window.addEventListener("sdt:profile-updated", (ev) => {
    if (ev && ev.detail) tryUnlock();
  });
})();

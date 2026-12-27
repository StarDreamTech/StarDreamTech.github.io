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

  const lockedCard = box.innerHTML;
  let revision = 0;

  function relock() {
    revision++;
    box.setAttribute("data-locked", "1");
    box.innerHTML = lockedCard;
  }

  async function refresh() {
    relock();
    const token = revision;
    try {
      const res = await fetch(API + "/v1/blog/posts/" + encodeURIComponent(postId), {
        credentials: "include",
        cache: "no-store",
      });
      if (!res.ok) return;
      const data = await res.json();
      if (token !== revision || String(data.post?.id) !== postId) return;
      if (!data.locked && typeof data.post.content === "string") {
        box.removeAttribute("data-locked");
        box.innerHTML = `<div class="md">${renderMarkdown(data.post.content)}</div>`;
      } else if (data.locked === "vip_required" && document.querySelector(".nav-auth-btn.is-authed")) {
        const button = box.querySelector("button");
        if (button) {
          button.textContent = "查看全站会员权益";
          button.onclick = () => { location.hash = "sdt=points:vip"; };
        }
      }
    } catch {
      // Revalidate on the next visit or profile change.
    }
  }

  // Email login updates the account button without reloading the page.
  const nav = document.querySelector(".nav-auth-btn");
  if (nav) {
    let signedIn = nav.classList.contains("is-authed");
    new MutationObserver(() => {
      const active = nav.classList.contains("is-authed");
      if (active === signedIn) return;
      signedIn = active;
      if (active) refresh();
      else relock();
    }).observe(nav, { attributes: true, attributeFilter: ["class"] });
  }
  refresh();
  window.addEventListener("sdt:profile-updated", ({ detail }) => detail ? refresh() : relock());
  window.addEventListener("pagehide", relock);
  window.addEventListener("pageshow", (ev) => { if (ev.persisted) refresh(); });
})();

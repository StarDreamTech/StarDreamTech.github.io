(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  if (reduced.matches) {
    document.querySelector(".md p")?.append(" 准备好后按「播放」。");
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle("in-view", entry.isIntersecting);
  });
  for (const figure of document.querySelectorAll(".motion-demo")) {
    const button = figure.querySelector("button");
    const fallback = figure.nextElementSibling;
    function setPlaying(active) {
      figure.classList.toggle("playing", active);
      button.textContent = active ? "暂停" : "播放";
      button.setAttribute("aria-label", button.textContent + button.dataset.label);
    }
    let start;
    button.addEventListener("click", () => {
      clearTimeout(start);
      setPlaying(!figure.classList.contains("playing"));
    });
    reduced.addEventListener("change", () => {
      clearTimeout(start);
      setPlaying(false);
    });
    Promise.all([...figure.querySelectorAll("img")].map(img => img.decode())).then(() => {
      figure.classList.add("ready");
      button.hidden = false;
      observer.observe(figure);
      // Start with a still frame so the reader can try to find the cat first.
      const hold = figure.dataset.step === "01" && !reduced.matches;
      setPlaying(!hold && !reduced.matches);
      if (hold) start = setTimeout(() => setPlaying(true), 1800);
    }).catch(() => {
      if (fallback?.tagName === "NOSCRIPT" && !reduced.matches) {
        const content = new DOMParser().parseFromString(fallback.textContent, "text/html");
        const image = content.querySelector("img");
        if (image) figure.replaceWith(image);
      }
    });
  }
})();

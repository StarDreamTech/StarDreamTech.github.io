// The post retains normal animated images for Markdown readers. Enhance only the
// matching images, so a later editorial replacement still renders as written.
const figures = new Map([
  ["bf1b84512d53e3724326.webp", ["01", "奔跑的小猫", ["cat"]]],
  ["946f78ff5aa0b54e172f.webp", ["02", "小狗和星星", ["dog", "star"]]],
  ["a64f95cf50bf15f88d23.gif", ["03", "静止的猫与移动的背景", ["still"]]],
]);

export function renderMotionFigures(html) {
  const root = "/blog/demos/starlock";
  const pattern = /<p><img src="https:\/\/oss\.stardreamfly\.com\/stardream\/blog\/2026\/12\/([\w.]+)" alt="([^"]*)" loading="lazy" decoding="async"><\/p>/g;
  const enhanced = html.replace(pattern, (original, file, alt) => {
    const entry = figures.get(file);
    if (!entry) return original;
    const [number, label, names] = entry;
    const images = names.map(name =>
      `<div class="motion-frame"><img src="${root}/${name}-frames.png" width="256" height="3200" alt="" decoding="async"></div>`
    ).join("");
    return `<figure class="motion-demo" data-step="${number}">
      <div class="motion-scene" role="img" aria-label="${alt}">${images}</div>
      <figcaption><span>${number}</span>${label}<button hidden type="button" data-label="${label}">播放</button></figcaption>
    </figure><noscript>${original}</noscript>`;
  });
  if (enhanced === html) return html;
  return `<link rel="stylesheet" href="${root}/demo.css">${enhanced}<script defer src="${root}/demo.js"></script>`;
}

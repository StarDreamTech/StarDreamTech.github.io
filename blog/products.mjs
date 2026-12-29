// The page and static article builder share one product vocabulary.
export const products = [
  ["starlock", "星锁", "StarLock", "svg"],
  ["starwatch", "星哨", "StarWatch", "svg"],
  ["starclip", "星笺", "Starclip", "png"],
  ["starshot", "星镜", "Starshot", "png"],
  ["starvault", "星匣", "StarVault", "png"],
  ["stargate", "星门", "StarGate", "svg"],
  ["learnspider", "爬虫百战成神", "LearnSpider", "svg"],
  ["stardream-start", "星梦启航", "StarDream Start", "svg"],
].map(([id, name, en, ext]) => ({ id, name, en, logo: "/blog/marks/" + id + "." + ext }));

// Historical articles and titles which don't mention their product explicitly.
const tags = new Map([
  [126, ["starlock"]],
  [127, ["stardream-start"]],
  [128, ["learnspider"]],
  [129, ["stargate"]],
  [130, ["starvault"]],
  [131, ["starshot"]],
  [132, ["starclip"]],
  [133, ["starwatch"]],
  [134, ["starlock"]],
]);

export function tagsFor(post) {
  const assigned = post.unique_id?.startsWith("spider-") ? ["learnspider"] : tags.get(Number(post.id));
  if (assigned) return products.filter((p) => assigned.includes(p.id));
  const title = (post.title || "").toLowerCase();
  return products.filter((p) => title.includes(p.name) || title.includes(p.en.toLowerCase()));
}

export function productUrl(p) {
  return "/?product=" + encodeURIComponent(p.id);
}

export function productCounts(posts) {
  const counts = new Map();
  for (const post of posts) {
    for (const tag of tagsFor(post)) counts.set(tag.id, (counts.get(tag.id) || 0) + 1);
  }
  return counts;
}

export const pageSizes = [12, 24, 48];
export const pageSize = pageSizes[0];
export function selectPosts(posts, state) {
  const terms = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const matches = posts.filter((p) => {
    if (state.publicOnly && p.privacy !== "public" && p.privacy !== "公开") return false;
    if (!state.product && !terms.length) return true;
    const tags = tagsFor(p);
    if (state.product && !tags.some((t) => t.id === state.product)) return false;
    if (!terms.length) return true;
    const text = [p.title, p.summary, p.seo_keywords, ...tags.flatMap((t) => [t.name, t.en])]
      .join(" ")
      .toLowerCase();
    return terms.every((term) => text.includes(term));
  });
  // Preserve the original chapter order unless the reader picks another sort.
  const latest = (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at) ||
    (a.created_at && b.created_at ? b.id - a.id : 0);
  if (state.sort === "views") matches.sort((a, b) => b.visit_count - a.visit_count || latest(a, b));
  else if (state.sort === "oldest") matches.sort((a, b) => latest(b, a));
  else if (state.sort === "latest") matches.sort(latest);
  else if (!state.set || state.sort === "recommended")
    matches.sort((a,b) => (b.recommend_weight || 0) - (a.recommend_weight || 0) || latest(a,b));
  const size = pageSizes.includes(state.size) ? state.size : pageSize;
  const pages = Math.max(1, Math.ceil(matches.length / size));
  const page = Math.min(Math.max(1, Math.floor(Number(state.page)) || 1), pages);
  return {
    total: matches.length,
    pages,
    page,
    rows: matches.slice((page - 1) * size, page * size),
  };
}

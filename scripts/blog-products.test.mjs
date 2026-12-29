import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { products, tagsFor, productUrl, productCounts, selectPosts, pageSize } from "../blog/products.mjs";

const posts = [
  { id: 134, title: "注册流程", summary: "服务端复核", privacy: "public", visit_count: 3 },
  { id: 133, title: "版本监控", privacy: "公开", visit_count: 8 },
  { id: 126, title: "彩屑寻形", privacy: "public", visit_count: 12 },
  { id: 40, title: "StarLock 与星哨", privacy: "登录可见", visit_count: 5 },
  { id: 41, title: "其他文章", summary: "提到星锁", privacy: "会员可见", visit_count: 0 },
];
const results = (state = {}) => selectPosts(posts, { q: "", ...state }).rows.map((p) => p.id);

test("each product has a unique canonical link, a real logo and a published guide", () => {
  assert.equal(new Set(products.map(productUrl)).size, products.length);
  for (const product of products) {
    assert.ok(existsSync(new URL(".." + product.logo, import.meta.url)));
    assert.ok(productUrl(product).startsWith("/?product="));
    assert.ok(
      Array.from({ length: 8 }, (_, n) => tagsFor({ id: 127 + n }))
        .flat()
        .includes(product),
    );
  }
});

test("product tags are independent of incidental mentions in summaries", () => {
  assert.deepEqual(results({ product: "starlock" }), [134, 126, 40]);
  assert.deepEqual(results({ product: "starwatch" }), [133, 40]);
  assert.deepEqual(results({ q: "星锁" }), [134, 126, 40, 41]);
});

test("public access, bilingual terms and sort order combine without mutating the collection", () => {
  assert.deepEqual(results({ q: "STARlock  复核", product: "starlock", publicOnly: true }), [134]);
  assert.deepEqual(results({ sort: "views", publicOnly: true }), [126, 133, 134]);
  assert.deepEqual(results({ q: "不存在的搜索词" }), []);
  assert.deepEqual(results(), [134, 133, 126, 40, 41]);
});

test("pagination is applied after filtering and handles a stale page number", () => {
  const articles = Array.from({ length: pageSize + 1 }, (_, n) => ({ id: 200 + n, title: "星锁" }));
  const state = { product: "starlock", q: "", page: 99 };
  const page = selectPosts([...posts.slice(1, 2), ...articles], state);
  assert.equal(page.total, pageSize + 1);
  assert.equal(page.page, 2);
  assert.deepEqual(page.rows, [articles.at(-1)]);
  assert.equal(selectPosts([], state).page, 1);
});

test("recommendations apply before pagination, separate from chronology and series", () => {
  const rows = Array.from({length: 16}, (_,i) => ({
    id: i+1, created_at: "2026-01-" + String(i+1).padStart(2, "0"),
    recommend_weight: i < 2 ? 100 : 0, visit_count: i === 6 ? 9 : 0,
  }));
  const first = (params) => selectPosts(rows, {q:"",...params}).rows[0].id;
  assert.equal(first({}), 2);
  assert.equal(first({sort:"latest"}), 16);
  assert.equal(first({sort:"views"}), 7);
  assert.equal(first({set:3}), 1);
  assert.equal(first({set:3,sort:"recommended"}), 2);
});

test("product counts agree with every filter, including posts with multiple tags", () => {
  const counts = productCounts(posts);
  for (const product of products) {
    assert.equal(counts.get(product.id) || 0, posts.filter(p => tagsFor(p).some(tag => tag.id === product.id)).length);
  }
});

test("articles keep their order across pages, clamp stale links and reject invalid sizes", () => {
  const all = Array.from({ length: 33 }, (_, i) => ({ ...posts[0], id: i+1 }));
  const pick = (page, size) => selectPosts(all, { q: "", page, size });
  assert.deepEqual([1,2,3].flatMap(n=>pick(n,12).rows), pick(1,48).rows);
  assert.equal(pick(2,24).rows.length,9);
  assert.equal(pick(999,24).page,2);
  assert.equal(pick(1,0).rows.length,12);
});

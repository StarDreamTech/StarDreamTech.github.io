import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { tagsFor, selectPosts } from "../blog/products.mjs";

const blog = new URL("../blog/", import.meta.url);
const read = path => readFileSync(new URL(path, blog), "utf8");
const entries = readdirSync(new URL("p/", blog)).filter(slug => slug.startsWith("spider-"));

test("all lessons have a cover and term link, only public pages include code", () => {
  assert.ok(entries.length >= 33);
  for (const slug of entries) {
    const html = read("p/" + slug + "/index.html");
    assert.deepEqual(tagsFor({unique_id: slug}).map(p => p.id), ["learnspider"]);
    assert.ok(existsSync(new URL("media/learnspider/" + slug.slice(7) + ".png", blog)));
    assert.ok(html.includes("https://wiki.stardreamfly.com/?article=" + slug.slice(7)));
    if (/<span class="pill"[^>]*>(登录可见|会员可见)</.test(html)) {
      assert.match(html, /noindex,follow/);
      assert.match(html, /data-locked="1"/);
      assert.doesNotMatch(html, /BlogPosting|<pre>|class="md"/);
    } else {
      assert.match(html, /BlogPosting/);
      assert.match(html, /<pre><code/);
      assert.match(html, /wiki\.stardreamfly\.com\/term\//);
      assert.match(html, /#\/challenges\//);
    }
  }
});

test("a late response cannot restore the body after logout", async () => {
  const events = {}, pending = [];
  const box = { innerHTML: "locked", getAttribute: () => "1", setAttribute() {}, removeAttribute() {} };
  const window = { addEventListener(key, fn) { events[key] = fn; } };
  const document = { getElementById: () => box, querySelector: () => null };
  const fetch = () => new Promise(resolve => pending.push(resolve));
  runInNewContext(read("post-unlock.js"), { window, document, fetch });
  const complete = async () => {
    pending.shift()({ ok: true, json: async () => ({ post: { id: 1, content: "visible" }, locked: "" }) });
    await new Promise(resolve => setImmediate(resolve));
  };
  await complete();
  assert.match(box.innerHTML, /visible/);
  events["sdt:profile-updated"]({ detail: {} });
  events["sdt:profile-updated"]({ detail: null });
  await complete();
  assert.equal(box.innerHTML, "locked");
});

test("find a lesson by a term that is absent from its title", () => {
  const post = { unique_id: "spider-vm", title: "栈顶的方向", seo_keywords: "JSVMP,Bytecode,Stack", privacy: "会员可见" };
  const state = { q: "jsvmp stack", product: "learnspider" };
  assert.deepEqual(selectPosts([post], state).rows, [post]);
  assert.deepEqual(selectPosts([post], { ...state, publicOnly: true }).rows, []);
});

// Run with node --test in an environment with jsdom 29 or later available.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM } = require('jsdom');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'js/auth.js'), 'utf8');
const settle = () => new Promise(done => setImmediate(done));

async function page(t, hash, signedIn = true) {
  const dom = new JSDOM('<html lang="zh"><body><div class="nav-links"></div></body></html>', {
    url: 'https://stardreamfly.com/blog/?source=example' + hash, runScripts: 'outside-only',
  });
  const w = dom.window;
  t.after(() => w.close());
  const user = { id: 123, handle: 'demo', nickname: 'Demo', timezone: 'Asia/Shanghai' };
  const uploads = [];
  const q = selector => w.document.querySelector(selector);
  const click = selector => q(selector).click();
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  w.HTMLDialogElement.prototype.close = function () {
    this.open = false;
    this.dispatchEvent(new w.Event('close'));
  };
  w.URL.createObjectURL = () => 'blob:preview';
  w.URL.revokeObjectURL = () => {};
  w.sessionStorage.setItem('sdt_fp_sent_v2', '1');
  w.fetch = async (url, opts = {}) => {
    const p = new URL(url).pathname;
    if (p.startsWith('/imgs/avatars/')) {
      return new Response(fs.readFileSync(path.join(root, p)), {
        headers: { 'Content-Type': p.endsWith('.svg') ? 'image/svg+xml' : 'image/png' }
      });
    }
    if (p === '/v1/me/avatar') uploads.push(opts.body.get('file'));
    if (p === '/v1/auth/providers') return Response.json({ github: true });
    if (p === '/v1/me' && !signedIn) return Response.json({}, {status: 401});
    return Response.json({ user });
  };
  w.eval(source);
  await settle();
  return { w, q, click, uploads };
}

test('originals have paired files and only the confirmed format is submitted', async t => {
  const {w, q, click, uploads} = await page(t, '#sdt=avatar:svg');
  for (const format of ['svg', 'png']) {
    click('[data-av-tab="' + format + '"]');
    const items = w.document.querySelectorAll('[data-preset] img');
    assert.equal(items.length, 24);
    assert.equal(new Set(Array.from(items, img => img.src)).size, 24);
    for (const img of items) {
      const file = new URL(img.src).pathname;
      assert.equal(path.extname(file), '.' + format);
      assert.ok(fs.statSync(path.join(root, file)).size > 0);
    }
    if (format === 'svg') click('[data-preset="0"]');
    await settle();
    assert.ok(q('[data-preset="0"][aria-pressed="true"]'));
    assert.equal(q('#sdt-av-confirm').disabled, false);
  }
  assert.equal(uploads.length, 0);
  click('#sdt-av-confirm');
  await settle();
  assert.equal(uploads.length, 1);
  assert.equal(uploads[0].name, 'astro-cat.png');
  assert.equal(uploads[0].type, 'image/png');
  assert.equal(w.location.hash, '#sdt=profile');
  assert.equal(q('#sdt-av-overlay'), null);
  click('#sdt-avatar-trigger');
  click('[data-preset="2"]');
  await settle();
  click('#sdt-av-confirm');
  await settle();
  assert.equal(uploads[1].name, 'fox.svg');
  assert.equal(uploads[1].type, 'image/svg+xml');
});

test('shared links select the category without copying the page query or saving an avatar', async t => {
  const {w, q, click, uploads} = await page(t, '#sdt=avatar:gallery:pixel-art', false);
  assert.ok(q('[data-av-style="pixel-art"].is-active'));
  let copy;
  Object.defineProperty(w.navigator, 'clipboard', {value: {writeText: text => { copy = text; }}});
  click('[data-av-style="bottts"]');
  click('.sdt-av-link');
  await settle();
  assert.equal(copy, 'https://stardreamfly.com/blog/#sdt=avatar:gallery:bottts');
  click('#sdt-av-confirm');
  const oauth = new URL(q('.sdt-oauth-btn').href);
  assert.equal(oauth.searchParams.get('return_to'), copy);
  assert.equal(uploads.length, 0);
});

test('login returns to the requested picker and cancelling preserves the profile', async t => {
  const {w, q, click, uploads} = await page(t, '#sdt=avatar:png', false);
  click('#sdt-av-confirm');
  click('[data-tab="password"]');
  q('#sdt-ident').value = 'test';
  q('#sdt-pwd').value = 'mock';
  q('#sdt-agree').checked = true;
  q('#sdt-login-form').dispatchEvent(new w.Event('submit', {bubbles:true,cancelable:true}));
  await settle();
  assert.ok(q('[data-av-tab="png"].is-active'));
  assert.equal(q('#sdt-av-drop').hidden, false);
  click('#sdt-av-cancel');
  assert.equal(w.location.hash, '#sdt=profile');
  assert.equal(uploads.length, 0);
});

test('unknown styles are ignored and existing account links still resolve', async t => {
  const { w, q } = await page(t, '#sdt=avatar:gallery:invalid');
  assert.equal(q('dialog[open]'), null);
  w.history.replaceState(null, '', '#sdt=points:tx');
  w.dispatchEvent(new w.HashChangeEvent('hashchange'));
  assert.ok(q('[data-ptab="points"].is-active'));
  assert.equal(w.location.hash, '#sdt=points:tx');
});

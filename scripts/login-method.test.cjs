// Run with node --test and jsdom available. No external requests or real logins.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { JSDOM, CookieJar } = require('jsdom');
const source = fs.readFileSync(path.join(__dirname, '../js/auth.js'), 'utf8');
const settle = () => new Promise(done => setImmediate(done));
const user = { id: 42, handle: 'sample', nickname: 'Sample' };

async function page(t, jar, { url = 'https://stardreamfly.com/', lang = 'zh', viewer = false,
  providers = { github: true, google: true }, reject = false } = {}) {
  const { window: w } = new JSDOM('<html lang="' + lang + '"><body><div class="nav-links"></div>', {
    url, cookieJar: jar, runScripts: 'outside-only',
  });
  t.after(() => w.close());
  const q = selector => w.document.querySelector(selector);
  w.HTMLElement.prototype.scrollIntoView = () => {};
  w.HTMLDialogElement.prototype.showModal = function () { this.open = true; };
  w.HTMLDialogElement.prototype.close = function () { this.open = false; };
  w.sessionStorage.setItem('sdt_fp_sent_v2', '1');
  w.fetch = async input => {
    const p = new URL(input).pathname;
    if (p === '/v1/auth/providers') return Response.json(await providers);
    if (p === '/v1/me') return viewer ? Response.json({ user }) : Response.json({}, {status: 401});
    if (p === '/v1/auth/email/verify' || p === '/v1/auth/password/login') {
      return reject ? Response.json({}, {status: 401}) : Response.json({ user });
    }
    return Response.json({});
  };
  w.eval(source);
  w.document.addEventListener('click', e => { if (e.target.closest('a')) e.preventDefault(); });
  await settle();
  const open = () => q('.nav-auth-btn').click();
  return { w, q, open, badge: () => q('.sdt-last-login'), agree: () => q('#sdt-agree').click() };
}

test('Google and GitHub are remembered only after a successful redirect with a viewer, across subdomains', async t => {
  const jar = new CookieJar();
  for (const [provider, status] of [['google', 'ok'], ['github', 'new']]) {
    const start = await page(t, jar, {url: 'https://blog.stardreamfly.com/p/191/'});
    start.open();
    const previous = start.badge()?.parentElement.href;
    if (provider === 'google') assert.equal(previous, undefined);
    start.agree();
    start.q('a[href*="/' + provider + '/start"]').click();
    const before = await page(t, jar);
    before.open();
    assert.equal(before.badge()?.parentElement.href?.includes('/google/'), previous ? true : undefined);
    await page(t, jar, {url: 'https://stardreamfly.com/?auth=' + status, viewer: true});
    const next = await page(t, jar, {url: 'https://lock.stardreamfly.com/', lang: 'en'});
    next.open();
    assert.equal(next.badge().textContent, 'Last used');
    assert.ok(next.badge().parentElement.href.includes('/' + provider + '/start'));
    assert.equal(next.q('#sdt-login-form').firstElementChild, next.q('.sdt-oauth-grid'));
    assert.equal(next.w.document.querySelectorAll('.sdt-last-login').length, 1);
    assert.ok(!next.w.document.cookie.includes('sample'));
  }
});

test('terms, denied OAuth, binding, and missing viewer never overwrite the last login', async t => {
  const jar = new CookieJar();
  jar.setCookieSync('sdt_last_login=github; Path=/; Domain=stardreamfly.com', 'https://stardreamfly.com');
  for (const [result, viewer, consent] of [['auth=ok', true, false], ['auth_err=OAUTH_DENIED', false, true],
    ['auth=bound', true, true], ['auth=ok', false, true]]) {
    const start = await page(t, jar);
    start.open();
    if (consent) start.agree();
    start.q('a[href*="/google/start"]').click();
    const end = await page(t, jar, {url: 'https://stardreamfly.com/?' + result, viewer});
    assert.match(end.w.document.cookie, /sdt_last_login=github/);
    assert.doesNotMatch(end.w.document.cookie, /sdt_login_pending/);
  }
});

test('password and code default to the last successful tab, never a failed submission or a tab switch', async t => {
  const jar = new CookieJar();
  for (const [method, reject] of [['password', false], ['code', true], ['code', false]]) {
    const form = await page(t, jar, {reject});
    form.open();
    form.q('[data-tab="' + method + '"]').click();
    form.agree();
    if (method === 'password') {
      form.q('#sdt-ident').value = '@sample';
      form.q('#sdt-pwd').value = 'example';
    } else {
      form.q('#sdt-email').value = 'sample@example.org';
      form.q('#sdt-code').value = '123456';
    }
    form.q('#sdt-login-submit').click();
    await settle();
    const next = await page(t, jar);
    next.open();
    assert.equal(next.q('.sdt-tab.is-active').dataset.tab, reject ? 'password' : method);
    assert.equal(next.q('.sdt-tab.is-active .sdt-last-login').textContent, '上次使用');
    assert.doesNotMatch(next.w.document.cookie, /sample|example|123456/);
  }
});

test('unavailable and invalid hints fall back; late providers respect existing input', async t => {
  for (const hint of ['google', 'unknown', '%zz']) {
    const jar = new CookieJar();
    jar.setCookieSync('sdt_last_login=' + hint + '; Path=/', 'https://stardreamfly.com');
    let complete;
    const form = await page(t, jar, {providers: new Promise(resolve => { complete = resolve; })});
    form.open();
    form.q('#sdt-email').value = 'draft@example.org';
    complete({github: true});
    await settle();
    assert.ok(form.q('a[href*="/github/start"]'));
    assert.equal(form.badge(), null);
    assert.equal(form.q('#sdt-email').value, 'draft@example.org');
  }
});

test('a browser that blocks cookie access still shows all available methods', async t => {
  const form = await page(t, new CookieJar());
  Object.defineProperty(form.w.document, 'cookie', {
    get() { throw new Error('blocked'); },
    set() { throw new Error('blocked'); },
  });
  form.open();
  assert.equal(form.badge(), null);
  assert.equal(form.w.document.querySelectorAll('.sdt-oauth-btn').length, 2);
  form.agree();
  form.q('a[href*="/google/start"]').click();
  form.q('[data-tab="password"]').click();
  assert.ok(form.q('#sdt-pwd'));
});

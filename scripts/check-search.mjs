import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFile, readdir, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const origin = 'https://tech.stardreamfly.com';
const cname = (await readFile(`${root}CNAME`, 'utf8')).trim();
assert.equal(cname, new URL(origin).host, 'CNAME must match canonical site host');
const folders = (await readdir(`${root}projects`, { withFileTypes: true }))
  .filter(entry => entry.isDirectory() && !entry.name.startsWith('.'))
  .map(entry => entry.name);
const chinesePaths = ['', ...folders.map(folder => `projects/${folder}/`), 'projects/starlock/demo/'];
const paths = ['', 'en/'].flatMap(prefix => chinesePaths.map(path => prefix + path));
const sitemap = await readFile(`${root}sitemap.xml`, 'utf8');
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert.equal(new Set(locations).size, paths.length, 'Sitemap must list each page once');
const titles = new Set();
const home = await readFile(`${root}index.html`, 'utf8');
const homeData = JSON.parse(home.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
const catalog = homeData['@graph'].find(item => item['@type'] === 'ItemList').itemListElement;
const projectSection = home.match(/<section id="projects"[\s\S]*?<\/section>/)[0];
assert.equal(folders.length, 10, 'The public product catalog must contain 10 projects');
assert.equal(catalog.length, folders.length, 'Structured catalog must match project pages');
assert.equal((projectSection.match(/<article\b/g) || []).length, folders.length, 'Every product must have one homepage card');
assert.ok(home.includes(`<dt>公开产品项目</dt><dd>${folders.length}</dd>`), 'Homepage count must match the catalog');
assert.doesNotMatch(projectSection + sitemap, /stargate|starscout|starport/i, 'Private projects must stay out of the public catalog');
// Keep offline checks deterministic. Use --releases when reviewing the public catalog.
const cards = [...projectSection.matchAll(/<article\b[^>]*data-stage="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)];
assert.equal(cards.length, folders.length, 'Every card needs a release stage');
for (const stage of ['released', 'active', 'planned']) {
  const count = cards.filter(([, value]) => value === stage).length;
  const button = projectSection.split(`data-filter="${stage}"`)[1]?.split('</button>')[0];
  assert.ok(button?.includes(`class="filter-count">${count}</span>`), `Stale filter count: ${stage}`);
}
for (const [, stage, card] of cards) {
  const repo = card.match(/href="https:\/\/github\.com\/(StarDreamTech\/[\w.-]+)(?=["/])/i)?.[1];
  assert.ok(repo, 'Missing project repository');
  if (stage === 'released') assert.ok(card.includes('/releases/'), `Missing download link for ${repo}`);
  if (!process.argv.includes('--releases')) continue;
  const releases = JSON.parse(execFileSync('gh', [
    'api', '--hostname', 'github.com', `repos/${repo}/releases?per_page=10`,
    '--jq', '[.[] | select(.draft == false and .prerelease == false and (.assets | length) > 0) | .tag_name]',
  ], { encoding: 'utf8', timeout: 15000 }));
  const latest = releases[0];
  if (!latest && stage !== 'released') continue;
  assert.ok(latest, `No public download found for ${repo}`);
  assert.equal(stage, 'released', `${repo} has released ${latest}`);
  assert.ok(card.includes(`>${latest}</span>`), `Check the version on ${repo}: ${latest}`);
}
for (const folder of folders) {
  assert.equal(catalog.filter(item => item.url === `${origin}/projects/${folder}/`).length, 1, folder);
  assert.ok(projectSection.includes(`href="projects/${folder}/"`), `${folder} needs an introduction link`);
}
for (const path of paths) {
  const html = await readFile(`${root}${path}index.html`, 'utf8');
  const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? '';
  assert.equal((header.match(/data-sdt="watch" href="https:\/\/watch\.stardreamfly\.com\/"/g) ?? []).length, 1, path);
  if (header.includes('data-sdt="lock"')) {
    assert.match(header, /data-sdt="lock"[\s\S]*?data-sdt="watch"[\s\S]*?data-sdt="tech"/, path);
  }
  const url = `${origin}/${path}`;
  const isEnglish = path.startsWith('en/');
  assert.equal((html.match(/rel="canonical"/g) || []).length, 1, path);
  assert.ok(html.includes(`<link rel="canonical" href="${url}">`), path);
  assert.ok(locations.includes(url), path);
  assert.match(html, /name="robots" content="index, follow/);
  assert.doesNotMatch(html, /noindex|localhost|127\.0\.0\.1/);
  assert.equal((html.match(/<h1(?:\s|>)/g) || []).length, 1, path);
  const title = html.match(/<title>(.*?)<\/title>/s)[1];
  assert.ok(!titles.has(title), `Repeated title in ${path}`);
  titles.add(title);
  const data = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
  const webpage = data['@graph'].find(item => item['@type'] === 'WebPage');
  assert.equal(webpage.url, url);
  assert.equal(webpage.name, title);
  assert.equal(webpage.inLanguage, isEnglish ? 'en' : 'zh-CN');
  const image = new URL(html.match(/property="og:image" content="([^"]+)"/)[1]);
  assert.equal(image.origin, origin);
  await access(`${root}${image.pathname}`);
  assert.ok(html.includes(`href="${origin}/${isEnglish ? 'en/' : ''}llms.txt"`), path);
}
const robots = await readFile(`${root}robots.txt`, 'utf8');
assert.match(robots, /User-agent: \*\s+Allow: \//);
assert.ok(robots.includes(`Sitemap: ${origin}/sitemap.xml`));
// The standalone extensions are separate from the desktop release catalog.
const storeLinks = {
  newtab: 'https://chromewebstore.google.com/detail/nohfdbbdmdnafdpmbnooogninmlngpga',
  'starenvoy-chrome': 'https://chromewebstore.google.com/detail/aoaobpajkblgoinchkbeiodgcjmjdjkm',
};
for (const prefix of ['', 'en/']) {
  const landing = await readFile(`${root}${prefix}index.html`, 'utf8');
  const envoy = await readFile(`${root}${prefix}projects/starenvoy/index.html`, 'utf8');
  for (const [id, url] of Object.entries(storeLinks)) {
    const card = landing.split(`<article id="${id}"`)[1]?.split('</article>')[0];
    assert.ok(card?.includes(`href="${url}"`), `Missing store link on ${prefix}${id}`);
  }
  assert.ok(envoy.includes(`href="${storeLinks['starenvoy-chrome']}"`), `${prefix}StarEnvoy side panel`);
}

const index = await readFile(`${root}llms.txt`, 'utf8');
for (const path of chinesePaths.slice(1)) assert.ok(index.includes(`${origin}/${path}`));
const englishIndex = await readFile(`${root}en/llms.txt`, 'utf8');
for (const path of chinesePaths.slice(1)) assert.ok(englishIndex.includes(`${origin}/en/${path}`));
const css = await readFile(`${root}css/style.css`, 'utf8');
assert.match(css, /\.reveal\{opacity:1;transform:none/);
console.log(`PASS: ${folders.length} public projects, homepage cards and count, ${paths.length} static pages, canonical URLs, JSON-LD, sitemap, crawler access, image assets and document index.`);

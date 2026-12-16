import assert from 'node:assert/strict';
import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const product = process.argv[2];
assert(!product || ['notes', 'editor'].includes(product));
const origin = product ? `https://${product}.shellcosmos.com` : 'https://joeshang.github.io';
const root = product ? resolve('dist-sites', product) : resolve('dist');
const base = product ? '/' : '/turtle-notes-site/';
const pages = ['index.html', 'privacy/index.html', 'support/index.html', 'downloads/index.html', 'changelog/index.html', '404.html'];
if (product !== 'editor') pages.push('web-clipper/index.html', 'import/index.html');
let checked = 0;
async function checkRef(ref, current) {
  ref = ref.replaceAll('&amp;', '&');
  if (/^(?:https?:|mailto:|data:)/.test(ref)) return;
  assert(ref.startsWith(base) || ref.startsWith('#'), `Reference escapes the Pages base: ${ref}`);
  const url = new URL(ref, `${origin}${base}${current}`);
  let target = resolve(root, decodeURIComponent(url.pathname.slice(base.length)));
  if ((await stat(target)).isDirectory()) target = join(target, 'index.html');
  if (url.hash) {
    const linked = await readFile(target, 'utf8');
    assert(linked.includes(`id="${url.hash.slice(1)}"`), `${current}: missing anchor ${ref}`);
  }
  checked++;
}
for (const page of pages) {
  const html = await readFile(join(root, page), 'utf8');
  if (product) {
    assert(!html.includes('joeshang.github.io/turtle-notes-site/'), page);
    assert(!html.includes('rel="stylesheet"'), `${page}: render-blocking external stylesheet`);
    assert(html.includes('.site-header{'), `${page}: missing inline layout styles`);
    assert.equal(html.includes("preload.rel = 'preload'"), page === 'index.html', `${page}: only the homepage should preload screenshots`);
    if (page === '404.html' || page === 'downloads/index.html') assert(html.includes('noindex'));
    else assert(html.includes(`rel="canonical" href="${origin}/${page.replace(/index\.html$/, '')}"`), page);
    assert(html.includes(`property="og:image" content="${origin}/images/${product}-app.png`), page);
  }
  assert(!html.includes(`href="${base}downloads/`), `${page}: avoid the legacy download page`);
  assert.match(html, /<html lang="zh-CN"/);
  assert.match(html, /<title>[^<]+<\/title>/);
  assert.match(html, /name="description"/);
  assert(html.includes(`href="${base}support/"`), `${page}: missing support navigation`);
  assert.doesNotMatch(html, /github\.com\/joeshang\/turtle-notes(?:["/])/, 'Private App repository must not be a public download destination');
  for (const match of html.matchAll(/(?:href|src)="([^"\s]+)"/g)) await checkRef(match[1], page);
  for (const [, srcset] of html.matchAll(/srcset="([^"]+)"/g)) {
    for (const candidate of srcset.split(',')) await checkRef(candidate.trim().split(/\s+/)[0], page);
  }
  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    const src = match[0].match(/src="([^"]+)"/)?.[1];
    const width = Number(match[0].match(/\bwidth="(\d+)"/)?.[1]);
    const height = Number(match[0].match(/\bheight="(\d+)"/)?.[1]);
    if (!src?.startsWith(base) || !width || !height) continue;
    const imageURL = new URL(src, origin);
    if (!imageURL.pathname.endsWith('.png')) continue;
    const bytes = await readFile(join(root, imageURL.pathname.slice(base.length)));
    const actualWidth = bytes.readUInt32BE(16), actualHeight = bytes.readUInt32BE(20);
    assert(Math.abs((width / height) / (actualWidth / actualHeight) - 1) < 0.001, `${page}: image dimensions distort ${src}`);
  }
}
async function inspect(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) await inspect(path);
    else {
      assert(!/\.(?:m|h|sh|env|sqlite|map|mobileprovision|p12|dmg)$/.test(entry.name), `Internal or installer file in Pages artifact: ${path}`);
      if (entry.name.endsWith('.css')) {
        const css = await readFile(path, 'utf8');
        for (const match of css.matchAll(/url\(["']?([^"')]+)["']?\)/g)) await checkRef(match[1], 'index.html');
      }
    }
  }
}
await inspect(root);
const releases = JSON.parse(await readFile('src/data/releases.json', 'utf8'));
const home = await readFile(join(root, 'index.html'), 'utf8');
assert.doesNotMatch(home, /--preview:|data:image\/webp;base64,/, 'Do not inline blurred screenshot placeholders');
if (product) {
  const other = product === 'notes' ? 'editor' : 'notes';
  const header = home.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1] ?? '';
  assert(header.includes(`href="https://${other}.shellcosmos.com/"`), 'Link to the other product in the header');
  assert(!home.includes(`id="${other}"`));
  assert(!home.includes('class="product-choice"'));
  const files = await readdir(root);
  if (files.includes('deployment.json')) {
    const receipt = JSON.parse(await readFile(join(root, 'deployment.json'), 'utf8'));
    assert.equal(receipt.tag, releases[product].tag);
    assert.equal(receipt.build, releases[product].build);
  }
  assert(!files.includes('updates'));
  if (product === 'editor') {
    assert(!(await readdir(root)).some(dir => ['web-clipper', 'import'].includes(dir)));
    assert(!home.includes('龙龟剪藏'));
  }
}
if (product !== 'notes') {
  assert.match(home, /龙龟载文/);
  assert.match(home, /落笔成章/);
}
if (product !== 'editor') {
  const notes = home.split('id="notes"')[1]?.split('id="editor"')[0] ?? '';
  const features = [...notes.matchAll(/<article\b[^>]*>([\s\S]*?)<\/article>/g)];
  assert.equal(features.length, 8, 'Expected eight Notes features');
  assert(notes.indexOf('</figure>') >= 0 && notes.indexOf('</figure>') < features[0].index, 'Notes screenshots must precede the feature list');
  assert(features.some(([, item]) => item.includes('双向链接') && item.includes('全库关系图')), 'Keep links and graph in one feature');
  assert.doesNotMatch(notes, /新版预览|今日笔记|仍在开发中/);
}
const optimized = await readdir(join(root, 'optimized'));
if (product) {
  const favicon = home.match(/<link rel="icon" href="([^"]+)"/)?.[1];
  assert(favicon, 'Missing product favicon');
  const prefix = 'data:image/png;base64,';
  assert(favicon.startsWith(prefix) && home.includes(`<img src="${favicon}"`), 'Share one inline icon between the tab and header');
  const bytes = Buffer.from(favicon.slice(prefix.length), 'base64');
  assert(bytes.length < 4096, 'Keep the inline icon small');
  const { data, info } = await sharp(bytes).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const alpha = (x, y) => data[(y * info.width + x) * info.channels + info.channels - 1];
  for (const x of [0, info.width - 1]) {
    for (const y of [0, info.height - 1]) assert.equal(alpha(x, y), 0, 'Favicon corners must be transparent');
  }
  assert.equal(alpha(Math.floor(info.width / 2), 0), 255, 'Favicon must fill the top edge between corners');
}
for (const width of [460, 920]) {
  const mask = optimized.find(file => file.startsWith(`dragon-turtle-inspiration-${width}.`));
  assert(mask && home.includes(`${base}optimized/${mask}`), `Missing ${width}px mask`);
}
if (product) {
  const headers = await readFile(join(root, '_headers'), 'utf8');
  assert.match(headers, /\/optimized\/\*\n +Cache-Control: public, max-age=31536000, immutable/);
}
const changelog = await readFile(join(root, 'changelog/index.html'), 'utf8');
const downloadPage = await readFile(join(root, 'downloads/index.html'), 'utf8');
assert(downloadPage.includes(`href="${base}changelog/"`), 'Download page must link to the changelog');
const changelogSource = await readFile('CHANGELOG.md', 'utf8');
const listedVersions = [...changelog.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)]
  .map(([, heading]) => heading.replace(/<[^>]+>/g, '').match(/^\d+\.\d+\.\d+/)?.[0]);
const expectedVersions = [...changelogSource.matchAll(/^## \[?(\d+\.\d+\.\d+)/gm)]
  .map(([, version]) => version)
  .filter(version => !/^(0\.\d+|1\.[012])\./.test(version));
assert.deepEqual(listedVersions, expectedVersions, 'Show all builds starting with 1.3.0');
const hero = home.match(/<section class="hero container"[^>]*>([\s\S]*?)<\/section>/)?.[1] ?? '';
if (product === 'editor') assert.doesNotMatch(hero, /href="#editor"/, 'Keep the feature shortcut in the navigation only');
if (product !== 'editor') assert.match(hero, /href="https:\/\/apps\.apple\.com\/[^"]+\/id6826869505"/, 'Link directly to the Notes App Store listing');
for (const id of product ? [product] : ['notes', 'editor']) {
  if (releases[id]) {
    const href = `href="${releases[id].downloadURL}"`;
    assert(hero.includes(href), `${id}: the homepage must link directly to the installer`);
    if (product) assert.equal(home.split(href).length - 1, 1, `${id}: show only one installer link on the homepage`);
    assert(downloadPage.includes(href), `${id}: download details must offer the same installer`);
    assert(downloadPage.includes(`href="${releases[id].checksumURL}"`), `${id}: missing checksum download`);
  }
  const scenes = id === 'notes' ? ['app', 'local', 'graph', 'table'] : ['app'];
  for (const scene of scenes) {
    for (const suffix of ['', '-dark']) {
      const file = `images/${id}-${scene}${suffix}.png`;
      const version = createHash('sha256').update(await readFile(join(root, file))).digest('hex').slice(0, 12);
      const url = `${base}${file}?v=${version}`;
      assert(home.includes(`src="${url}"`) && home.includes(`href="${url}"`), `Missing preview or full-size link for ${file}`);
      const source = sharp(join(root, file));
      const meta = await source.metadata();
      const widths = id === 'notes' ? [800, 1200, meta.width] : [meta.width];
      for (const width of widths) {
        const name = optimized.find(f => f.startsWith(`${id}-${scene}${suffix}-${width}.`) && f.endsWith('.webp'));
        assert(name && home.includes(`${base}optimized/${name}`), `Missing ${width}px preview of ${file}`);
        const encoded = sharp(join(root, 'optimized', name));
        const output = await encoded.metadata();
        assert.equal(output.width, width);
        if (product && scene === 'app') {
          assert(home.split('</head>')[0].includes(`${base}optimized/${name}`), `Missing preload candidate for ${name}`);
        }
        if (width === meta.width) {
          assert.equal(output.height, meta.height);
          assert.deepEqual(output.icc, meta.icc, `Color profile changed for ${file}`);
          const rgba = image => image.ensureAlpha().raw().toBuffer();
          assert((await rgba(source)).equals(await rgba(encoded)), `Pixel mismatch for ${file}`);
        }
      }
    }
  }
}
if (product !== 'editor') {
  const privacy = await readFile(join(root, 'web-clipper/privacy/index.html'), 'utf8');
  assert(privacy.includes('href="../"'));
  for (const page of [home, downloadPage]) {
    assert(page.split('</main>')[0].includes(`href="${base}import/"`), 'Missing link to the import guide in the main content');
  }
  const guide = await readFile(join(root, 'import/index.html'), 'utf8');
  // The Mac import dialog links directly to these sections.
  for (const source of ['notion', 'evernote', 'onenote', 'apple-notes', 'apple-journal', 'logseq', 'obsidian', 'day-one', 'bear', 'markdown']) {
    assert(guide.includes(`id="${source}"`), `Missing Mac import guide anchor: ${source}`);
  }
}
const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8');
assert(!sitemap.includes(`${base}downloads/`), 'Legacy download page is not a navigation destination');
for (const page of pages.filter(path => path !== '404.html' && path !== 'downloads/index.html')) {
  assert(sitemap.includes(`<loc>${origin}${base}${page.replace(/index\.html$/, '')}</loc>`), page);
}
if (product === 'editor') assert.doesNotMatch(sitemap, /web-clipper|\/import\//);
const robots = await readFile(join(root, 'robots.txt'), 'utf8');
assert(robots.includes(`Sitemap: ${origin}${base}sitemap.xml`));
console.log(`Verified ${pages.length} routes and ${checked} links/assets for ${origin}${base}`);

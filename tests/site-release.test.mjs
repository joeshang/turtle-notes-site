import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { verifyFeedDirectory, releaseFetch, readGitHubApi, validateRequestedRelease } from '../scripts/site-release.mjs';

test('local publisher reads GitHub metadata through the existing gh login', async () => {
  const calls = [];
  const response = await releaseFetch('https://api.github.com/repos/joeshang/turtle-notes-site/releases?per_page=100', {},
    async endpoint => { calls.push(endpoint); return '[]'; },
    async () => { throw new Error('API request was anonymous'); });
  assert.deepEqual(calls, ['repos/joeshang/turtle-notes-site/releases?per_page=100']);
  assert.deepEqual(await response.json(), []);
});

test('release downloads remain anonymous and do not use gh credentials', async () => {
  let called = false;
  const options = { headers: { Accept: 'application/octet-stream' } };
  const response = await releaseFetch('https://github.com/joeshang/turtle-notes-site/releases/download/v1.2.0/test.dmg', options,
    async () => { throw new Error('Download must not use authenticated API'); },
    async (_url, passed) => { called = true; assert.equal(passed, options); return new Response('bytes'); });
  assert.ok(called); assert.equal(await response.text(), 'bytes');
});

test('release integration accepts only the requested version and both build numbers', () => {
  const result = { notes: { version: '1.2.0', build: '5' }, editor: { version: '1.2.0', build: '5' } };
  const options = { releaseTag: 'v1.2.0', releaseBuild: '5' };
  validateRequestedRelease(result, options);
  assert.throws(() => validateRequestedRelease(result, { ...options, releaseTag: 'v1.3.0' }), /differs/);
  assert.throws(() => validateRequestedRelease(result, { ...options, releaseBuild: '6' }), /differs/);
  assert.throws(() => validateRequestedRelease({ ...result, editor: { ...result.editor, build: '6' } }, options), /editor build/);
  assert.throws(() => validateRequestedRelease({ notes: { version: '1.2.0' }, editor: { version: '1.2.0' } }, options), /build differs/);
});

test('Actions token is used only for API reads and authentication errors fail closed', async () => {
  const calls = [];
  assert.equal(await readGitHubApi('repos/example/site/releases', 'test-token', async (url, options) => {
    calls.push({ url, options }); return Response.json([]);
  }), '[]');
  assert.equal(calls[0].url, 'https://api.github.com/repos/example/site/releases');
  assert.equal(calls[0].options.headers.Authorization, 'Bearer test-token');
  await assert.rejects(readGitHubApi('repos/example/site/releases', 'test-token', async () => new Response('', { status: 403 })), /403/);
});

test('workflow distinguishes a rebuild from the original version tag', () => {
  const product = { version: '1.3.0', tag: 'v1.3.0-build.14', build: '14' };
  const result = { notes: product, editor: product };
  validateRequestedRelease(result, { releaseTag: product.tag, releaseBuild: product.build });
  assert.throws(() => validateRequestedRelease(result, { releaseTag: 'v1.3.0' }), /differs/);
});

test('Pages accepts only product appcasts and requires both current feeds', async t => {
  const root = await mkdtemp(join(tmpdir(), 'turtle-feeds-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const releases = { notes: { architecture: 'Apple Silicon' }, editor: { architecture: 'Apple Silicon' } };
  for (const product of ['notes', 'editor']) {
    const dir = join(root, 'updates', product, 'arm64');
    await mkdir(dir, { recursive: true });
    await writeFile(join(dir, 'appcast.xml'), '<rss/>');
    if (product === 'notes') await assert.rejects(verifyFeedDirectory(root, releases), /Missing editor/);
  }
  await verifyFeedDirectory(root, releases);
  for (const file of ['index.html', 'deployment.json', 'sitemap.xml', 'updates/notes/arm64/other.xml']) {
    await writeFile(join(root, file), '');
    await assert.rejects(verifyFeedDirectory(root, releases), /Unexpected Pages file/);
    await rm(join(root, file));
  }
});

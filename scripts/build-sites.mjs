import { execFileSync } from 'node:child_process';
import { readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { prepareRelease } from './site-release.mjs';

const receipt = process.argv.includes('--release') ? await prepareRelease() : null;
for (const product of ['notes', 'editor']) {
  execFileSync('npm', ['run', 'build'], {
    env: { ...process.env, SITE_PRODUCT: product }, stdio: 'inherit',
  });
  const root = join('dist-sites', product);
  // Only content-addressed assets are immutable. Pages, release data and originals stay fresh.
  await writeFile(join(root, '_headers'), [
    '/optimized/*', '  Cache-Control: public, max-age=31536000, immutable',
    '/_astro/*', '  Cache-Control: public, max-age=31536000, immutable', '',
  ].join('\n'));
  // Update feeds are deployed separately, never from a local public/ directory.
  const excluded = product === 'editor' ? ['updates', 'import', 'web-clipper'] : ['updates'];
  for (const dir of excluded) await rm(join(root, dir), { recursive: true, force: true });
  if (receipt) await writeFile(join(root, 'deployment.json'), JSON.stringify(receipt, null, 2) + '\n');
  for (const file of await readdir(join(root, 'images'))) {
    const unused = product === 'editor' ? /^(notes-|web-clipper-|app-icon)/ : /^editor-/;
    if (unused.test(file)) await rm(join(root, 'images', file));
  }
  execFileSync(process.execPath, ['scripts/verify-build.mjs', product], { stdio: 'inherit' });
}

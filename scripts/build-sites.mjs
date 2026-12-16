import { execFileSync } from 'node:child_process';
import { readdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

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
  // The original GitHub Pages workflow is the sole owner of Sparkle feeds.
  const excluded = product === 'editor' ? ['updates', 'import', 'web-clipper'] : ['updates'];
  for (const dir of excluded) await rm(join(root, dir), { recursive: true, force: true });
  for (const file of await readdir(join(root, 'images'))) {
    const unused = product === 'editor' ? /^(notes-|web-clipper-|app-icon)/ : /^editor-/;
    if (unused.test(file)) await rm(join(root, 'images', file));
  }
  execFileSync(process.execPath, ['scripts/verify-build.mjs', product], { stdio: 'inherit' });
}

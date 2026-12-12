import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { withBase } from './paths';

export function screenshotURL(product: 'notes' | 'editor', scene: string, mode: string) {
  const file = `${product}-${scene}${mode === 'dark' ? '-dark' : ''}.png`;
  const version = createHash('sha256').update(readFileSync(`public/images/${file}`)).digest('hex').slice(0, 12);
  return `${withBase(`/images/${file}`)}?v=${version}`;
}

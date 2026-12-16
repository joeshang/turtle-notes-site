import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { withBase } from './paths';

// The URL includes the input, width and recipe revision because these files are immutable.
function preview(file: string, width: number, kind: 'screen' | 'icon' | 'mask') {
  const revision = kind === 'icon' ? 'v2' : 'v1';
  const hash = createHash('sha256').update(`${revision}:${kind}:${width}:`)
    .update(readFileSync(`public/images/${file}.png`)).digest('hex').slice(0, 12);
  const name = `${file}-${width}.${hash}.${kind === 'icon' ? 'png' : 'webp'}`;
  return { file, width, kind, name, url: withBase(`/optimized/${name}`) };
}

export type Preview = ReturnType<typeof preview>;

export function screenPreviews(file: string) {
  // Resizing the editor's flat-color screenshots can increase the lossless encoding size.
  const widths = file.startsWith('notes-') ? [800, 1200, 2400] : [1980];
  return widths.map(width => preview(file, width, 'screen'));
}

export const mobileMedia = '(max-width: 680px)';
export const mobileSizes = 'calc(100vw - 66px)';

export function screenshotSources(file: string) {
  const variants = screenPreviews(file);
  return {
    full: variants[variants.length - 1].url,
    mobile: variants.length > 1 ? variants.map(v => `${v.url} ${v.width}w`).join(', ') : '',
  };
}

export const heroMasks = [460, 920].map(width => preview('dragon-turtle-inspiration', width, 'mask'));
export const headerIcon = (editor: boolean) => preview(editor ? 'editor-icon' : 'app-icon', 128, 'icon');
export const maskStyle = { '--mask': `url("${heroMasks[0].url}")`, '--mask-hd': `url("${heroMasks[1].url}")` };

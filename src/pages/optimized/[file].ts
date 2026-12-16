import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { roundedIcon } from '../../lib/inline-images';
import { readdirSync } from 'node:fs';
import { headerIcon, heroMasks, screenPreviews, type Preview } from '../../lib/previews';
import { target } from '../../lib/product';

export function getStaticPaths() {
  const files = readdirSync('public/images').filter(file =>
    /^(notes|editor)-(app|local|graph|table)(-dark)?\.png$/.test(file) &&
    (target === 'pages' || file.startsWith(target + '-')));
  const assets = [
    ...heroMasks,
    ...(target === 'pages' ? [headerIcon(false), headerIcon(true)] : [headerIcon(target === 'editor')]),
    ...files.flatMap(file => screenPreviews(file.slice(0, -4))),
  ];
  return assets.map(props => ({ params: { file: props.name }, props }));
}

export const GET: APIRoute = async ({ props }) => {
  const { file, width, kind } = props as Preview;
  if (kind === 'icon') {
    const png = await roundedIcon(file, width).png({ compressionLevel: 9 }).toBuffer();
    return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
  }
  const input = sharp(`public/images/${file}.png`).resize({ width, withoutEnlargement: true });
  // The illustration is a CSS alpha mask. Its RGB channels never reach the display.
  let pixels = input;
  if (kind === 'mask') {
    const alpha = await input.extractChannel('alpha').raw().toBuffer();
    pixels = sharp({ create: { width, height: width, channels: 3, background: 'white' } })
      .joinChannel(alpha, { raw: { width, height: width, channels: 1 } });
  }
  const webp = await pixels.keepIccProfile().webp({ lossless: true, exact: true, effort: 5 }).toBuffer();
  return new Response(new Uint8Array(webp), { headers: { 'Content-Type': 'image/webp' } });
};

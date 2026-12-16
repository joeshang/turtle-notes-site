import sharp from 'sharp';

export function roundedIcon(file: string, width: number) {
  const mask = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${width}" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="15" fill="white"/>
  </svg>`);
  return sharp(`public/images/${file}.png`).resize(width).composite([{ input: mask, blend: 'dest-in' }]);
}

// Keep the small navigation icon and favicon identical. The Apple touch icon stays full-size.
export async function inlineIcon(file: string) {
  const png = await roundedIcon(file, 96).png({ palette: true, quality: 80, dither: 0, compressionLevel: 9 }).toBuffer();
  return `data:image/png;base64,${png.toString('base64')}`;
}

export async function placeholder(file: string) {
  const tiny = await sharp(`public/images/${file}.png`).resize(26).blur(0.7).webp({ quality: 35 }).toBuffer();
  return `url("data:image/webp;base64,${tiny.toString('base64')}")`;
}

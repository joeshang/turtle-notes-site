import { defineConfig } from 'astro/config';

const product = process.env.SITE_PRODUCT;
if (product && !['notes', 'editor'].includes(product)) throw new Error('Invalid SITE_PRODUCT');

// The combined preview is local only. Cloudflare deploys the two product directories.
export default defineConfig({
  site: product ? `https://${product}.shellcosmos.com` : 'https://joeshang.github.io',
  base: product ? '/' : '/turtle-notes-site',
  outDir: product ? `./dist-sites/${product}` : './dist',
  output: 'static',
  build: { inlineStylesheets: product ? 'always' : 'auto' },
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: { define: { 'import.meta.env.SITE_PRODUCT': JSON.stringify(product || 'pages') } },
});

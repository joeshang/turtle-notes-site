import { defineConfig } from 'astro/config';

const product = process.env.SITE_PRODUCT;
if (product && !['notes', 'editor'].includes(product)) throw new Error('Invalid SITE_PRODUCT');

// The original Pages build and release receipt always stay in dist/.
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

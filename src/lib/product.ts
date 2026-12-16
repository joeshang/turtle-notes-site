import { products, type Product } from '../data/site';

export const target: Product['id'] | 'pages' = import.meta.env.SITE_PRODUCT;
export const product = products.find(item => item.id === target);
export const sibling = target === 'notes' ? 'editor' : 'notes';
export const siblingURL = `https://${sibling}.shellcosmos.com/`;
export const siblingName = sibling === 'notes' ? '龙龟笔记' : '龙龟编辑器';
export const productDescription = target === 'notes'
  ? '在 Mac、iPhone 和 iPad 上写 Markdown 笔记，用标签、双向链接与关系图整理想法。'
  : '在 Mac 上直接打开 Markdown 文件，专注写作，随时导出 PDF。';

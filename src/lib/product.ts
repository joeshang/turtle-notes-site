import { products, type Product } from '../data/site';

export const target: Product['id'] | 'pages' = import.meta.env.SITE_PRODUCT;
export const product = products.find(item => item.id === target);
export const sibling = target === 'notes' ? 'editor' : 'notes';
export const siblingURL = `https://${sibling}.shellcosmos.com/`;
export const siblingName = sibling === 'notes' ? '龙龟笔记' : '龙龟编辑器';
export const productIntro = [
  '原生渲染，让 Markdown 书写流畅自然。',
  target === 'notes'
    ? '笔记保存在本机，可用 iCloud 同步，随时导出。'
    : '在 Mac 上打开 Markdown 文件，写完导出 PDF。',
  '完全免费，无订阅，无广告。',
];
export const productDescription = productIntro.join('');

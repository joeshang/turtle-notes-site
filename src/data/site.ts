export const brand = {
  name: '龙龟',
  chineseName: '龙龟',
  slogan: '龙龟载文，落笔成章',
  description: '龙龟笔记与龙龟编辑器都采用原生渲染，让 Markdown 书写流畅自然。用龙龟笔记整理和同步想法，用龙龟编辑器直接编辑文件、导出 PDF。两款应用完全免费，无订阅，无广告。',
  supportEmail: 'shangchuanren@gmail.com',
  operatorType: '个人开发者',
  operatorName: 'Chuanren Shang',
  distributionRegion: '中国大陆',
  policyUpdated: '2026 年 11 月 1 日',
};

export type PublicRelease = {
  version: string;
  minimumMacOS: string;
  architecture: 'Apple Silicon' | 'Intel' | 'Universal';
  downloadURL: string;
  checksumURL: string;
};
export type Product = {
  id: 'notes' | 'editor';
  name: string;
  chineseName: string;
  slogan: string;
  description: string;
  icon: string;
  minimumMacOS: string;
  release: PublicRelease | null;
};

// Each product has an independent release. Populate only after a real public
// artifact has passed signing, upload, checksum and installation verification.
import releaseData from './releases.json';

export const products: Product[] = [
  {
    id: 'notes', name: 'Turtle Notes', chineseName: '龙龟笔记',
    slogan: '龙龟载思，灵感相连',
    description: '本地保存 Markdown 笔记，支持 iCloud 同步',
    icon: '/images/app-icon.png', minimumMacOS: '14.0', release: releaseData.notes as PublicRelease | null,
  },
  {
    id: 'editor', name: 'Turtle Markdown Editor', chineseName: '龙龟编辑器',
    slogan: '龙龟载文，落笔成章',
    description: '直接编辑 Markdown 文件，随时导出 PDF',
    icon: '/images/editor-icon.png', minimumMacOS: '14.0', release: releaseData.editor as PublicRelease | null,
  },
];

export const notesMacURL = products.find(item => item.id === 'notes')?.release?.downloadURL;

// Add only verified official distribution URLs when iOS distribution is available.
export const notesIOS = {
  minimumIOS: '18.0',
  appStoreURL: 'https://apps.apple.com/cn/app/%E9%BE%99%E9%BE%9F%E7%AC%94%E8%AE%B0/id6826869505',
  testFlightURL: null as string | null,
};
export const iosDownloadLinks = [
  { label: '在 App Store 获取', url: notesIOS.appStoreURL },
  { label: '通过 TestFlight 体验', url: notesIOS.testFlightURL },
].filter((link): link is { label: string; url: string } => link.url !== null);

export const webClipper = {
  name: '龙龟剪藏',
  storeURL: 'https://chromewebstore.google.com/detail/eoghfopmieoalphdgicomogfmdbfocem',
  icon: '/images/web-clipper-icon.png',
  minimumNotesVersion: '1.2.0',
};

export const nativeRendering = '采用系统原生 API 渲染和编辑文本，让 Markdown 书写更流畅，内存占用更低。';

export const faqs = [
  {
    question: '为什么叫「龙龟」？',
    answer: '我的孩子特别喜欢小乌龟，所以我也想给这款写作工具取个和小乌龟有关的名字。后来想到龙龟又叫赑屃，有驮碑载文的寓意，就取名叫「龙龟」。',
  },
  {
    question: '原生渲染，写起来有什么不同？',
    answer: '采用系统原生 API 进行文本渲染与编辑，追求极致的性能，而不使用 Electron 承载整个应用，提供更流畅的书写体验与更节省的内存占用。',
  },
  {
    question: '内容存在哪里？可以离线使用吗？',
    answer: {
      notes: '笔记和附件保存在你的设备上，离线也能读写。开启 iCloud 同步后，联网时会自动同步到使用同一 Apple 账户的其他设备。',
      editor: '文稿保存在你选择的文件夹里。即使没有网络，也能在 Mac 上打开、编辑和保存本地 Markdown 文件。',
      pages: '两款应用都能离线读写。龙龟笔记将笔记和附件保存在设备上，可按需开启 iCloud 同步。龙龟编辑器直接读写你选择的 Markdown 文件。',
    },
  },
  {
    question: '可以写表格、公式和图表吗？',
    answer: '可以。除了标题、列表和待办清单，还支持 Markdown 表格、LaTeX 公式和 Mermaid 图表。',
  },
  {
    question: '怎样导出笔记？',
    answer: {
      notes: '在 Mac 上选择「导出全部笔记」，就能把笔记保存为 Markdown 文件，附件和文件夹层级也会保留。只想分享一篇笔记时，可以单独导出 PDF。',
      pages: '在 Mac 版龙龟笔记中选择「导出全部笔记」，就能得到按原有文件夹层级整理的 Markdown 文件和附件。单篇笔记也可以导出为 PDF。',
    },
  },
  {
    question: '导出 PDF 后，还能修改原稿吗？',
    answer: {
      editor: '可以。导出 PDF 会生成一份单独的文件。你可以继续编辑原来的 Markdown 文稿，修改后再导出新版 PDF。',
    },
  },
  {
    question: '需要付费或注册账号吗？',
    answer: {
      notes: '龙龟笔记完全免费，无订阅，无广告。无需注册。如需 iCloud 同步，使用设备上已登录的 Apple 账户即可。',
      editor: '龙龟编辑器完全免费，无订阅，无广告。无需注册。打开文件就能写，导出 PDF 也免费。',
      pages: '两款应用都完全免费，无订阅，无广告。无需注册龙龟账号。龙龟笔记的 iCloud 同步使用你在设备上登录的 Apple 账户。',
    },
  },
];

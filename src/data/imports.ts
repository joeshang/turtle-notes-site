export type ImportGuide = {
  id: string;
  name: string;
  format: string;
  retained: string;
  steps: string[];
  notes: string[];
  source?: { label: string; url: string };
};

export const importGuides: ImportGuide[] = [
  {
    id: 'notion', name: 'Notion', format: 'HTML / Markdown & CSV 导出的 ZIP 或完整目录',
    retained: '页面层级、正文、附件、页面链接；HTML 标签属性与 CSV 多维表格',
    steps: [
      '在 Notion 中打开要迁移的页面，通过右上角 ••• → Export 导出。迁移整个工作区时，在 Settings → General 中选择 Export all workspace content，需要相应的工作区权限。',
      '如果要迁移数据库，选择 Markdown & CSV。需要保留页面排版和标签属性时，可选 HTML。包含全部内容，并启用子页面及子页面文件夹。',
      '保留下载的完整 ZIP。不要先删除文件名后的页面 ID，也不要把图片目录与页面分开；大型导出中的嵌套 ZIP 可一起导入。',
      '在龙龟笔记选择 文件 → 导入 → Notion，选中 ZIP 或完整解压目录。尽量一次导入相互链接的全部页面。',
    ],
    notes: [
      '内容归入 Notion 文件夹。页面 ID 会用于匹配内部链接，标题与文件夹名称会移除导出文件名中的 ID。同名页面保持独立身份。',
      '导出中的标题锚点会转换为龙龟的章节链接；其他块链接定位到所属笔记。未包含在导出中的页面会保留 Notion 网页链接，并在结果中提示。',
      '数据库导出的 CSV 会变成原生多维表格。龙龟笔记会自动识别数字、日期、复选框等列类型，并把匹配到的同名子页面关联到对应行。导入后请核对列类型和行页面。原有视图配置、公式计算、自动化和协作权限不会迁移。',
      'HTML 提供可识别的创建／修改时间属性时会使用这些时间，否则使用导出文件时间。原应用未导出的信息无法还原；外部网络图片保留网址，不会自动下载。',
    ],
    source: { label: 'Notion 官方导出说明', url: 'https://www.notion.com/help/export-your-content' },
  },
  {
    id: 'evernote', name: 'Evernote', format: '.enex；也可选包含 ENEX 的目录或 ZIP',
    retained: '笔记本、正文、清单、标签、创建与修改日期、图片及文件附件',
    steps: [
      '在 Mac 或 Windows 版 Evernote 中选择笔记本，打开笔记本的更多操作或右键菜单，选择导出。网页端不提供这项导出。',
      '选择 ENEX 格式，并勾选希望保留的标签、创建日期等属性。每个笔记本分别导出，使用笔记本名称命名 ENEX 文件。',
      '包含加密片段的笔记，需要先在 Evernote 中解密后重新导出。请保留完整资源，不要手动改动 ENEX 内的附件数据。',
      '在龙龟笔记选择 文件 → 导入 → Evernote，可同时选择多个 ENEX，或选择包含它们的目录／ZIP。',
    ],
    notes: [
      '每个 ENEX 文件成为 Evernote 文件夹下的一个笔记本。标签会转为正文中可编辑的 #标签；笔记本堆栈与标签的层级取决于导出提供的信息。',
      'ENEX 经常不包含内部链接的目标 ID。导入器会尝试通过导出 ID 或唯一标题匹配目标，无法唯一匹配的链接保留 Evernote 地址。',
      '发现加密正文、损坏资源或缺失附件时，会停止本批导入并显示原因。',
    ],
    source: { label: 'Evernote 官方导出说明', url: 'https://help.evernote.com/hc/en-us/articles/209005557-Export-Notes-and-Notebooks-as-ENEX-or-HTML' },
  },
  {
    id: 'onenote', name: 'Microsoft OneNote', format: '.one 分区 / .onepkg 笔记本 / 备份目录 / ZIP',
    retained: '分区与子页面、文字样式、表格、任务、图片与内嵌文件附件、页面日期',
    steps: [
      '在 Mac 版 OneNote 中，先完成同步，再进入 OneNote → Settings / Preferences → Backups，执行 Back Up All Notebooks Now。通过备份设置或 File → Open Backups 找到备份位置。',
      '选择要迁移的最新备份目录或其中的 .one 分区文件。也可以使用已有的 .onepkg；Windows 桌面版可通过 File → Export → Notebook → OneNote Package 导出。',
      '在龙龟笔记选择 文件 → 导入 → OneNote，选择分区、笔记本包或完整备份目录。若使用网页端下载的 ZIP，也可选择该 ZIP，但仍需其中的分区为受支持的 .one 格式。',
      '导入完成后，检查几篇包含图片、表格和子页面的笔记；保留原始备份，以便核对。',
    ],
    notes: [
      '采用离线文件导入，不需要登录 Microsoft 账号。Mac 版 OneNote 的备份与 Windows 的“导出笔记本”菜单不同，不能照搬 Windows 的导出步骤。',
      '分区与子页面转换成 OneNote 下的文件夹。备份中的相同页面按来源 ID 合并，保留最新修改版本；再次运行导入仍会在龙龟中创建新副本。',
      '支持桌面分区的 revision-store 格式及未压缩、MSZIP 或 LZX 压缩的 OneNote Package。云端 FSSHTTP 缓存、受密码或组织权限保护的分区、无法解码的 .onex 文件会明确报错；请在 OneNote 中解除保护，或先取得可读取的 .one 分区后迁移。',
      '原始手写笔迹目前需要先在 OneNote 中转换为文字或图片，否则本批会停止导入并提示处理方法。页面自由画布的精确位置、协作历史和原应用专属交互不保证一致。',
    ],
    source: { label: '微软关于 Mac 备份工具的说明', url: 'https://support.microsoft.com/en-gb/onenote/how-to-transfer-onenote-notebooks-between-accounts' },
  },
  {
    id: 'apple-notes', name: 'Apple Notes（备忘录）', format: 'Mac 上的 group.com.apple.notes 数据目录',
    retained: '账户、嵌套文件夹、正文格式、清单、表格、置顶、日期、笔记链接与已下载附件',
    steps: [
      '在 Mac 的备忘录中等待 iCloud 同步完成。打开带有图片、扫描件、绘图或文件的笔记，确认内容已经下载到这台 Mac。',
      '在龙龟笔记选择 文件 → 导入 → Apple Notes（备忘录）。在文件选择器中按 ⇧⌘G，输入 ~/Library/Group Containers/group.com.apple.notes，然后选择该目录。',
      '也可选择这个目录的完整备份副本。副本应包含 NoteStore.sqlite、存在的 -wal / -shm 文件，以及 Media、Accounts、Previews、FallbackImages 等原有资源目录；不要只复制数据库文件。',
      '如果提示无权访问，在 macOS 系统设置 → 隐私与安全性 → 完全磁盘访问权限中允许龙龟笔记，退出并重新打开龙龟笔记后重试。',
    ],
    notes: [
      '这项直接读取功能仅在 Mac 上提供。导入器对来源建立一致的数据库快照，所有转换后的内容写入龙龟笔记库。',
      '内容归入 Apple Notes 下的账户与文件夹。已删除内容和智能文件夹不作为普通笔记导入。',
      '锁定的笔记会跳过，并在完成提示中报告数量。若要迁移它们，请先在备忘录中移除锁定，再重新导入所需来源；仅临时解锁窗口可能仍保留数据库加密状态。',
      '扫描件会根据本机存储的版本成为图片或 PDF，绘图保留本机已有的预览。缺失的云端附件会导致本批导入停止，请下载后重试；旧版邮件／IMAP 备忘录库不属于支持的新版数据库。',
    ],
    source: { label: 'Obsidian 的 Apple Notes 迁移参考', url: 'https://obsidian.md/help/import/apple-notes' },
  },
  {
    id: 'apple-journal', name: 'Apple Journal（手记）', format: 'HTML 导出的 ZIP 或完整 AppleJournalEntries 目录',
    retained: '条目正文、反思提示、条目日期、导出提供的媒体与地点等可读文字',
    steps: [
      '在提供手记 App 的 Mac 上打开手记，选择日志或条目，通过 File → Export → Export 导出。具体可选项取决于系统版本。',
      '也可以在 iPhone 手记中选择日志或“所有条目”，通过更多按钮 → Export 导出，然后用隔空投送或文件 App 把完整导出传到 Mac。',
      '保留 HTML 条目和资源目录的相对位置。选择完整 ZIP，或包含 Entries 与资源文件的最外层导出目录，不要只选择索引页。',
      '在龙龟笔记选择 文件 → 导入 → Apple Journal（手记），选择完整导出。index.html 仅用于导航，不会成为笔记。',
    ],
    notes: [
      '条目归入 Apple Journal 文件夹。日期来自可识别的条目日期或标准日期文件名；其他情况保留导出文件时间。',
      '地点、活动、音乐等信息以导出提供的可读文字保留，照片、音视频等本地媒体随笔记归档。原手记 App 的交互卡片不会继续运行。',
      '请选择 HTML 导出。打印生成的 PDF 可作为普通附件保存，但不属于本项结构化条目导入。',
    ],
    source: { label: 'Apple 官方 Mac 手记导出说明', url: 'https://support.apple.com/en-ie/guide/journal/dev883fc2329/mac' },
  },
  {
    id: 'logseq', name: 'Logseq', format: '文件型 Graph（Markdown）的根目录',
    retained: '页面、日记、命名空间、别名、标签、任务状态、块引用和本地附件',
    steps: [
      '找到 Logseq 的文件型 Graph 根目录，通常包含 pages、journals、assets、logseq。先备份整个 Graph。',
      '确认页面使用 Markdown。若 logseq/config.edn 配置了自定义页面／日记目录，保持配置和这些目录一起提供。',
      '在龙龟笔记选择 文件 → 导入 → Logseq，选择 Graph 根目录，保留 assets 与页面的相对位置。',
      '导入后到 Logseq/pages 与 Logseq/journals 中查看。命名空间按文件夹组织，常见的 yyyy_MM_dd 日记标题规范为 yyyy-MM-dd。',
    ],
    notes: [
      'TODO、DONE 等状态变成任务复选框；进行中和取消等状态保留可读状态文字。页面属性中的标签变成正文标签，别名用于重写本次导入的页面链接。',
      '块引用和块嵌入保留引用文字，并链接到所属笔记。页面嵌入转换为笔记链接；不会重建 Logseq 的动态块视图。代码块中的语法保持原样。',
      '当前支持文件型 Markdown Graph；Org 文件会跳过并报告，数据库型 Graph 需先导出为可迁移的 Markdown。白板、查询执行、闪卡调度和 PDF 批注等专属功能不迁移，正文中的相关文字仍保留。',
    ],
    source: { label: 'Obsidian 的 Logseq 迁移参考', url: 'https://obsidian.md/help/import/logseq' },
  },
  {
    id: 'obsidian', name: 'Obsidian', format: 'Vault 文件夹',
    retained: 'Properties、文件夹、Markdown、附件、路径与别名链接、章节链接',
    steps: [
      '找到 Vault 根目录，并确认本地附件已下载。保留 Markdown、媒体目录及它们之间的相对位置。',
      '在龙龟笔记选择 文件 → 导入 → Obsidian，选择完整 Vault。',
      '检查 Properties 标题、标签及几条跨目录、带章节的链接。',
    ],
    notes: ['插件、主题、工作区布局和运行时查询不随笔记迁移。未包含在所选 Vault 中的链接目标可能保留原始文字，请与来源核对。'],
  },
  {
    id: 'bear', name: 'Bear', format: 'Bear 笔记包、TextBundle / TextPack、.bearbk / .bear2bk 备份',
    retained: '正文、日期、标签、附件、笔记链接和支持的笔记状态',
    steps: [
      '在 Bear 中导出笔记包、包含资源的 TextBundle / TextPack，或创建完整 .bearbk / .bear2bk 备份。加密内容需先解密。',
      '在龙龟笔记选择 文件 → 导入 → Bear，选择笔记包、导出目录或备份。',
      '迁移后核对标签、附件和指向其他 Bear 笔记的链接。',
    ],
    notes: ['Bear 备份在导入时作为新笔记合并到当前库。龙龟自己的完整库备份，应使用“恢复”入口。'],
  },
  {
    id: 'day-one', name: 'Day One', format: 'JSON 导出文件或包含媒体的 JSON ZIP',
    retained: '条目正文、日期、标签、星标及已导出的照片、视频与音频',
    steps: [
      '在 Day One 中使用 JSON 格式导出日志，并包含要迁移的媒体。',
      '在龙龟笔记选择 文件 → 导入 → Day One，选择完整 ZIP，或与媒体目录放在一起的 JSON 文件。',
      '导入后核对条目日期和媒体。Day One 星标会转换为龙龟笔记中的置顶。',
    ],
    notes: ['不要单独移动 JSON 而遗漏 photos、videos 或 audio 等媒体目录。'],
  },
  {
    id: 'markdown', name: 'Markdown / TXT 文件夹', format: '包含 .md / .markdown / .txt 的目录',
    retained: '目录结构、正文、文件时间、本地附件及共同导入的 Markdown 链接',
    steps: [
      '从原应用导出 Markdown 或 TXT，并把本地图片和附件保留在其相对路径下。',
      '在龙龟笔记选择 文件 → 导入 → Markdown / TXT 文件夹，选择最外层目录。',
      '相互引用的 Markdown 请同时导入；文件名可作为没有独立标题的笔记名称。',
    ],
    notes: ['通用文件夹导入适合其他能导出 Markdown 的应用。若来源带有专属格式和标识，请优先选择对应的导入入口。'],
  },
];

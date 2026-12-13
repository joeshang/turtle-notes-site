# 更新日志

## [1.3.0](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.3.0-build.14) · 构建 14 — 2026-12-13

- 龙龟笔记新增多维表格，可切换视图、调整列宽并查看汇总。
- 在「笔记关联」中查看双向链接和局部关系图，或打开全库关系图浏览笔记之间的联系。
- 新增「今日笔记」入口，支持自定义日期标题格式。精简侧栏，移除归档入口。
- 新增 Notion、印象笔记 / Evernote、OneNote、Apple 备忘录、Apple 手记和 Logseq 导入，改进单篇分享与全库导出。
- 支持将笔记发布为网页，新增 turtle-notes-cli 和 turtle-notes-mcp 工具。
- 改进 Markdown 编辑和滚动位置保持，修复 Mermaid、LaTeX 及附件显示问题。

已安装 1.3.0（构建 13）的用户可在应用内检查更新。

## [1.3.0](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.3.0) — 2026-11-29

### 龙龟笔记

- 新增收件箱和嵌套文件夹。正文中的 `#标签` 会自动归类，支持按层级浏览。
- 重新设计 Mac 三栏工作区，调整侧栏、搜索框、编辑工具和概览页。标签默认收起。
- 更新笔记存储、导入导出、备份和冲突恢复，加快笔记切换和长内容粘贴。

### 两款 Mac 应用

- 改进 Markdown 标题、待办事项、标签和中文输入体验。

## [1.2.6](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.2.6) — 2026-11-06

### 改进

- 统一两款 Mac 应用的主题、排版和离线渲染资源。
- 改善表格、待办事项、公式和图表的渲染一致性。

## [1.2.5](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.2.5) — 2026-11-02

### 改进

- 龙龟笔记默认开启龙龟剪藏接收，启动时自动完成浏览器接收程序注册，无需手动启用。
- 移除剪藏的启用、停用入口，保留「帮助 → 安装龙龟剪藏」。
- 移动 App 后再次启动会自动更新接收程序路径。

## [1.2.4](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.2.4) — 2026-11-01

### 改进

- 正文与标题改用系统内置的 Avenir Next，界面使用系统字体；代码保留 Roboto Mono Regular。
- 字体设置显示实际使用的字体名称，旧字体选择自动使用新的默认值，并保留字号与段落设置。
- 改进嵌套有序列表的编号显示。

## [1.2.3](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.2.3) — 2026-10-30

### 新增

- 龙龟笔记的「帮助」菜单新增「安装龙龟剪藏」，可直接打开 Chrome 应用商店安装页面。

### 修复

- 修复龙龟编辑器「文件」菜单同时出现中英文最近文稿入口的问题，统一显示「打开最近使用」，保留系统最近文稿记录与清除功能。

### 改进

- 统一两款应用的菜单、按钮、空状态和进度提示文案，去掉固定名称末尾的省略号。
- 补齐「检查更新」菜单图标，使菜单外观保持一致。

## [1.2.2](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.2.2) — 2026-10-29

### 修复

- 修正龙龟编辑器安装包图标的圆角与留白，与龙龟笔记保持一致；补齐完整高分辨率 ICNS。
- 两款应用默认勾选并执行「跟随系统」，旧主题与工作区迁移不再意外关闭自动外观；保留明确保存的手动模式。
- 龙龟笔记关闭最后一个窗口后继续运行，新增 `⌘W` 关闭窗口；点击 Dock 或 `⌘N` 可重新打开，`⌘Q` 仍退出应用，保存失败时阻止关闭。
- iCloud 未开启时显示带斜线的云朵，修正各同步状态图标在按钮内的水平与垂直居中。

### 改进

- 安装说明补充从英文应用名迁移到中文名的方法，避免旧版与新版并存造成混淆。
- 官网下载页新增更新日志入口，可查看当前及历史版本变更。

## [1.2.1](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.2.1) — 2026-10-29

### 新增

- 两款应用新增演示模式：通过「显示」菜单或 `⌘⌥P` 临时切换为 24 pt，收起辅助界面；退出后恢复原字号与布局。演示期间的排版调整不会覆盖日常设置。
- 两款应用新增整体字号快捷键：`⌘⇧+` 增大 2 pt，`⌘⇧-` 减小 2 pt，正文、标题、代码及源码模式同步调整；演示期间也可使用。

### 修复

- Editor 正确处理本地文件链接，中文文件名及 `../` 相对路径按当前文稿目录解析，不再误加 `https://`。支持表格中的链接；未保存的文稿会提示先保存。Notes 的链接行为保持不变。

## [1.2.0](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.2.0) — 2026-10-29

### 新增

- 两款 macOS 官网版新增「检查更新…」和「设置 → 更新」，支持后台检查、可选的自动下载及退出时安装。
- Notes 新增浏览器网页剪藏接收，支持保存标题、来源链接、标签和图片附件。

### 改进

- 更新安装遵循应用正常保存与退出流程，保留笔记库、独立文稿和偏好设置。

## [1.1.0](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.1.0) — 2026-10-28

### 新增

- Notes 支持从 Obsidian、Day One、BearNotes 和文件夹导入笔记，兼容 Obsidian Properties、路径与章节双链，以及 Bear 笔记包和备份中的正文、附件、日期与笔记状态。
- Notes 支持多选及全部笔记的 Markdown 导出，自动处理同名文件，并携带本地附件。
- Notes 新增 `.turtlebackup` 整库备份与恢复，包含归档、废纸篓、附件和元数据。恢复前校验内容，相同快照跳过；遇到冲突时停止恢复，保留当前数据。

### 改进

- 统一两款应用的日夜外观、中文菜单和查找替换体验。
- 增加缩进、减少缩进和上下移动行的编辑命令。
- 精简 Notes 文件菜单、补齐菜单图标，将「插入图片或文件」移至「编辑」菜单，保留自动保存。

## [1.0.2](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.0.2) — 2026-10-26

### 修复

- 修复 macOS 15 上正文的水平边距，改善窗口缩窄及不同窗口尺寸下的编辑布局。

## [1.0.1](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.0.1) — 2026-10-26

### 修复

- 修复宽窗口下正文偏右的问题：书写区域按设置行宽居中、左右留白对称，短笔记从书写列左侧开始。
- 改善 Notes 图标在 macOS 14 上的圆角与留白，补齐高分辨率图像。
- 保留窗口缩放后的顶部留白与阅读位置，PDF 继续按纸张尺寸独立排版。

## [1.0.0](https://github.com/joeshang/turtle-notes-site/releases/tag/v1.0.0) — 2026-10-26

### 新增

- 首次发布 Notes 与 Editor 两款原生 macOS Markdown 应用。
- Notes 提供笔记库、标签、搜索、双向链接和附件管理，支持可选的 iCloud 同步。
- Editor 提供独立 Markdown 文稿编辑，支持表格、公式、Mermaid 图表及 Markdown / PDF 导出。
- 提供 `turtle-cli` 笔记命令行工具和 `turtle-editor` 文稿打开命令。

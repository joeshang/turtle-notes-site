# Turtle · 龙龟官网

**龙龟载文，落笔成章。**

龙龟笔记与龙龟编辑器的独立 Astro 静态站点，同时介绍配套的龙龟剪藏 Chrome 扩展。官网源码在本仓库根目录维护；App 源码、签名、公证和内部构建记录独立管理。

## 产品站与兼容站

| 站点 | 部署目标 | 构建目录 |
| --- | --- | --- |
| [龙龟笔记](https://notes.shellcosmos.com/)（含剪藏和导入指南） | `turtle-notes-site` Worker | `dist-sites/notes/` |
| [龙龟编辑器](https://editor.shellcosmos.com/) | `turtle-editor-site` Worker | `dist-sites/editor/` |
| [GitHub Pages](https://joeshang.github.io/turtle-notes-site/)（双产品及 Sparkle） | GitHub Actions Pages | `dist/` |

三套站点共用 Astro 页面、组件和发行数据。产品站使用根路径和独立的 canonical、站点地图、图标及分享预览。两款应用的 DMG 和 SHA-256 文件继续使用 GitHub Releases。只有原 GitHub Pages 站点发布更新清单及部署回执。

### Workers Static Assets

在 Node.js 24 下运行 `npm ci`。可分别用 `SITE_PRODUCT=notes npm run dev` 和 `SITE_PRODUCT=editor npm run dev` 预览。发布命令如下。

```sh
npm run build:sites
npm run dry-run:sites
# 确认账号及 shellcosmos.com 区域已激活后执行
npm run deploy:sites
```

`cloudflare.config.ts` 将两个模式绑定到不同 Worker 和自定义域名。单独发布可运行 `npx cf deploy dist-sites/notes --mode notes` 或 `npx cf deploy dist-sites/editor --mode editor`。只上传静态文件，使用目录斜杠和自定义 404 页面。

`sites.yml` 在 PR 上检查两站，主分支的 Pages 发布成功后重新校验公开 Release 并构建两站，也可在 main 手动触发。配置仓库变量 `CLOUDFLARE_ACCOUNT_ID` 和仓库密钥 `CLOUDFLARE_API_TOKEN` 才会自动上传，未配置时只校验。在 Cloudflare 选择指定的两个 Worker，授予 Individual Workers Editor 权限即可。GitHub Actions 仅更新静态文件，保留已绑定的域名。首次绑定或更换域名请在本地执行部署。令牌仅供部署步骤使用，不放入仓库或网页。原 `pages.yml` 独立运行，App 发布流程无需等待 Cloudflare。

## 本地开发与检查

需要 Node.js 24 LTS 和 npm。

```sh
npm ci
npm run dev
# http://127.0.0.1:4321/turtle-notes-site/
npm test
npm run verify
npm run preview
```

本地也使用 `/turtle-notes-site/` 前缀，便于验证 Pages 的真实路径。`verify` 检查类型、静态构建、8 个页面、站内锚点、图片、脚本、CSS 资源与日夜截图，拒绝越出前缀的路径和不应进入 Pages 的安装包或内部文件。

## 外观与内容

- 使用与 App 品牌一致的蓝色强调色，日间为浅色画布，夜间为中性炭灰画布。默认跟随系统日夜外观；右上角按钮可切换并在浏览器本地记住选择。没有访客追踪或外部字体。
- 两款 App 分别展示真实日间 / 夜间界面；可独立切换截图，默认跟随网站外观。图片中的内容为虚构示例。
- 首页的 Mac 截图使用同一组虚构的「城市漫步」笔记，展示三栏写作、笔记关联侧栏、全库关系图和多维表格。正文 `#标签` 自动归类，支持层级浏览。图片位于 `public/images/notes-{app,local,graph,table}{,-dark}.png`，均为 2400 × 1520。点击预览始终打开原始 PNG。
- 构建时，`src/pages/optimized/[file].ts` 用 Sharp 生成无损 WebP。笔记站为手机提供 800 和 1200 像素宽的候选图，编辑器使用 1980 像素原尺寸。桌面版会校验每幅原尺寸预览的像素和 ICC 配置是否与原图一致。只加载当前场景和主题，关闭脚本时仍显示日间截图。
- `/optimized/` 和 `/_astro/` 的文件名含摘要，Cloudflare 为这些资源设置一年浏览器缓存。图片源文件变化时 URL 自动更新。修改编码方式时请同步调整 `src/lib/previews.ts` 里的版本标记。
- 首页先展示截图，再列出八项功能。双向链接与关系图合并介绍。下载信息由正式 Release 校验生成。
- 页面：主页、`downloads/`、`web-clipper/`、`import/`、`changelog/`、`support/`、`privacy/`、`404.html`。
- 龙龟剪藏在首页笔记区、主导航与下载页提供入口；`web-clipper/` 展示支持文件夹路径输入与确认新建（留空为收件箱）的整页与选区截图、Chrome 商店安装链接及 Mac 接收说明，扩展专用隐私说明保留在 `web-clipper/privacy/`。商店链接及 Notes 最低版本集中维护在 `src/data/site.ts`。
- `import/` 为 macOS 导入指南，按十种来源列出导出步骤、可保留内容与限制，覆盖 Notion、Evernote、OneNote、Apple Notes、Apple Journal、Logseq 和已有来源。正文数据位于 `src/data/imports.ts`；支持页、页脚与 App 帮助菜单链接到该地址。
- 联系邮箱、产品文案、命名由来和 iOS 入口配置：`src/data/site.ts`；macOS 发行下载信息：`src/data/releases.json`。
- 龙龟笔记 iOS 入口位于首屏产品下载卡片和 `downloads/#ios`。正式地址确认后填写 `notesIOS.appStoreURL` / `notesIOS.testFlightURL`；未配置时显示准备中，不放虚构跳转。
- 隐私政策仍为预览稿。个人开发者真实署名、生效日期、服务处理关系与跨境安排需在正式发行前落实；代码和托管配置变更也需同步复核政策。

## GitHub Pages：混合发布

公开官网使用标准 Ubuntu Actions runner 构建部署，GitHub Free 可用，无需 Pro。macOS App 仍在本机签名、公证；App 仓库 release.sh 完成公开 Release 后显式派发本 workflow 并等待线上验证。

Pages Source 选择 GitHub Actions，启用 pages.yml，github-pages 环境允许 main。首次编辑 workflow 需 CLI workflow OAuth 权限；日常派发只用仓库／Actions 权限。

workflow_dispatch 接收 release_tag、release_build、source_sha、request_id，两个产品均匹配后才构建。API 使用只读 GITHUB_TOKEN，下载不携带令牌，App 私钥和公证凭据不进入 workflow。部署 job 只使用 Pages 写入及 OIDC 权限。

协议 v2 的 dist/deployment.json 记录官网源码、版本、构建号、请求及 run ID。release.sh 同时核对 workflow 结论、线上下载页、更新清单和回执，恢复失联派发，--resume 不重建 App。main 更新也可部署，PR 仅测试；Release 事件不另起重复部署。旧 gh-pages 分支保留历史，本地 npm run publish:pages 仅保留为手动静态输出工具。

## 正式 Release 与官网更新

公开 Release 接收**同一次正式构建**的两份 DMG、两份 `.sha256`、两份 Sparkle appcast，以及 `turtle-downloads.json`。旧版没有 appcast 的五附件格式继续兼容。不要将 DMG 放到 Git 历史、`public/` 或 Pages artifact。

正式发布脚本应在所有本地签名、公证、票据与安装包验证完成后：

1. 在内部归档仓库保留原 Release；在本仓库以相同版本创建草稿，public tag 指向本仓库官网 commit。
2. 上传上述七个公开文件。下载元数据含产品、版本、最低系统、架构、文件名、大小、SHA-256，以及构建号和 appcast 的文件名、大小、摘要，不含 App 源码 commit、团队签名信息或内部构建路径。
3. 校验附件集合、大小与 SHA-256 后发布；完整元数据的 SHA-256 同时记录在 Release 正文的 `turtle-public-release` 标记中。不要覆盖正式版本。

`npm run sync-release` 在**构建时**读取本仓库公开的稳定 Release：

- 忽略草稿和预发布；按数字版本选择最新版本。
- 校验仓库、tag、版本、产品、架构、系统要求、附件集合、元数据标记、DMG 大小与摘要、校验文件内容。GitHub 没有返回 DMG digest 时，流式下载计算 SHA-256。
- 两个产品全部通过后才原子替换下载配置。缺文件、损坏、网络或权限错误会让构建失败，已有 Pages 部署不受影响。
- 仓库保留已验证的下载快照，保证本地与 PR 预览也能展示真实下载入口；正式部署仍会校验并同步最新稳定 Release。没有正式 Release 时保留现有配置，不会虚构安装包链接。
- 首页下载按钮统一进入 `downloads/`，并定位到对应产品。页面集中展示两款 App 的版本、系统要求、安装包和 SHA-256 校验入口，以及共用的 macOS 安装说明；笔记 iOS 未开放时显示“准备中”。旧的独立下载页面已移除。

公开 DMG 下载使用 `https://github.com/joeshang/turtle-notes-site/releases/download/<tag>/<filename>`，不要求访问者登录。运行时没有向 GitHub API 查询版本的客户端请求。

带更新清单的 Release 还会验证 appcast 的 XML、版本、系统要求、DMG 地址和大小、EdDSA 签名格式，拒绝 DTD、跨产品清单与未知附件。两产品及所选历史架构都验证完成后，才将清单写到 `public/updates/<notes|editor>/<arm64|x86_64>/appcast.xml`，由 Astro 复制到 Pages。保留另一架构最近的已验证清单；失败时不部署部分更新。应用内 Sparkle 另外用公钥验证实际下载 DMG 的 EdDSA 签名。

先合并本仓库的兼容改动，再发布带更新器的 macOS App。应用更新源包含项目 base，例如 `https://joeshang.github.io/turtle-notes-site/updates/notes/arm64/appcast.xml`。生成的 `public/updates/` 不提交 Git。

如需本地核对：

```sh
npm run sync-release
npm run verify
```

一次上传中途失败，应在原构建环境使用保存的产物续传同版本；不得重新构建、重签或覆盖已经公开的版本。先修复失败阶段，再以原参数加 --resume 继续 release.sh。大陆备用镜像另行验证，不属于当前主下载源。

参考：[Astro GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)、[GitHub Pages 分支发布](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。

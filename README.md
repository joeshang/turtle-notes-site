# 龙龟官网

[龙龟笔记](https://notes.shellcosmos.com/) 和 [龙龟编辑器](https://editor.shellcosmos.com/) 共用一套 Astro 静态页面。笔记站还提供[网页剪藏](https://notes.shellcosmos.com/web-clipper/)和[导入指南](https://notes.shellcosmos.com/import/)。

## 本地预览

使用与 CI 一致的 Node.js 24，先运行 `npm ci`。选择一个站点启动，访问终端输出的地址。

| 站点 | 开发命令 | 构建目录 |
| --- | --- | --- |
| 龙龟笔记 | `SITE_PRODUCT=notes npm run dev` | `dist-sites/notes/` |
| 龙龟编辑器 | `SITE_PRODUCT=editor npm run dev` | `dist-sites/editor/` |
| 综合预览（仅本地） | `npm run dev` | `dist/` |

产品站使用根路径，综合站使用 `/turtle-notes-site/`。核对截图、图标和下载链接时，先构建，再用相同的 `SITE_PRODUCT` 运行 `npm run preview`。

## 修改与检查

- [首页](src/pages/index.astro)和[首屏文案](src/lib/product.ts)按产品展示。[站点数据](src/data/site.ts)维护常见问题、商店链接和联系方式。
- [导入指南](src/data/imports.ts)的章节锚点供 Mac 应用直接跳转。[更新日志](CHANGELOG.md)保留完整历史，网站从 1.3.0 开始展示。
- [原图](public/images/)在构建时生成带内容摘要的预览图。修改编码或裁剪规则时，同步更新[资源版本](src/lib/previews.ts)。

提交前运行以下检查。

```sh
npm test                # 单元测试
npm run verify          # 类型检查、综合站构建与校验
npm run build:sites     # 构建并校验两个产品站
npm run dry-run:sites   # 预检 Cloudflare 部署，不上传
```

## 发布

[发布工作流](.github/workflows/sites.yml)在推送到 `main` 或手动派发时运行。PR 仅测试、构建和预检，不部署。

- `npm run build:release` 校验公开 Release 的安装包、校验和及 Sparkle 清单，再生成两个产品站。Mac 发版脚本通过协议 v3 派发 `sites.yml`，并核对两个站点的 `deployment.json`。
- Cloudflare Workers Static Assets 分别部署 `dist-sites/notes/` 和 `dist-sites/editor/`。首页直接链接到 GitHub Releases 和 App Store，`/downloads/` 提供校验文件和系统要求。
- GitHub Pages 只部署 `dist-sites/feeds/` 中的 `updates/<产品>/<架构>/appcast.xml`，供已安装的 Mac 应用检查更新。综合预览、跳转页和部署回执均不上传到 Pages。

Cloudflare 需要仓库变量 `CLOUDFLARE_ACCOUNT_ID` 和密钥 `CLOUDFLARE_API_TOKEN`，GitHub Pages 的发布源应设为 GitHub Actions。请勿提交令牌、安装包或生成的更新清单。

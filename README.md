# 龙龟官网

[龙龟笔记](https://notes.shellcosmos.com/) 和 [龙龟编辑器](https://editor.shellcosmos.com/) 共用一套 Astro 静态页面。笔记站还提供[网页剪藏](https://notes.shellcosmos.com/web-clipper/)和[导入指南](https://notes.shellcosmos.com/import/)。

## 本地预览

使用与 CI 一致的 Node.js 24，先运行 `npm ci`。选择一个站点启动，访问终端输出的地址。

| 站点 | 开发命令 | 构建目录 |
| --- | --- | --- |
| 龙龟笔记 | `SITE_PRODUCT=notes npm run dev` | `dist-sites/notes/` |
| 龙龟编辑器 | `SITE_PRODUCT=editor npm run dev` | `dist-sites/editor/` |
| [综合站](https://joeshang.github.io/turtle-notes-site/) | `npm run dev` | `dist/` |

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

推送到 `main` 后，[Pages 工作流](.github/workflows/pages.yml)校验最新稳定版、发布综合站和 Sparkle 更新清单。成功后，[产品站工作流](.github/workflows/sites.yml)将两个站点部署到 Cloudflare Workers Static Assets，并核对线上文件。PR 只运行检查。

首页直接链接到 GitHub Releases 的 DMG 和笔记的 App Store 页面。`/downloads/` 保留给旧链接、SHA-256 校验和发布脚本。预览使用[下载快照](src/data/releases.json)，正式构建由[同步脚本](scripts/sync-release.mjs)校验并更新。

Cloudflare 部署需要仓库变量 `CLOUDFLARE_ACCOUNT_ID` 和密钥 `CLOUDFLARE_API_TOKEN`。缺少配置时工作流只做校验。请勿提交令牌、安装包或生成的更新清单。

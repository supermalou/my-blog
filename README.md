# 我的博客

用 [Hexo](https://hexo.io/) 生成的静态博客，源码托管在 GitHub，由 Cloudflare Pages 自动构建发布。
不需要服务器，也不需要备案（用默认域名时）。

- 线上地址：<https://malou-blog.pages.dev>
- 仓库地址：<https://github.com/supermalou/my-blog>

## 当前状态

- [x] 本地项目初始化、构建通过（18 个静态文件）
- [x] 两篇示例文章 + 关于页 + 中文导航
- [x] 本地静态服务验收：首页/文章页/归档/标签/分类/样式全部 200
- [x] 已推送到 GitHub（`main` 分支）
- [x] Cloudflare Pages 项目 `malou-blog`，已连接仓库并自动部署
- [x] `_config.yml` 的 `url:` 已回填，线上页面实测 200

## 目录结构

```
blog/
├─ _config.yml            # 站点配置：标题、作者、URL、永久链接
├─ _config.landscape.yml  # （已并入主题）主题覆盖配置
├─ package.json           # 依赖与脚本
├─ scaffolds/             # 新建文章/页面的模板
├─ source/
│  ├─ _posts/             # 文章（Markdown）
│  └─ about/index.md      # 「关于」页面
├─ themes/landscape/      # 主题（已本地化，可直接改样式和菜单）
├─ wrangler.jsonc         # Cloudflare Pages 输出目录声明
└─ public/                # 构建产物，不提交到 Git
```

## 本地预览

```bash
npm install
npm run server      # http://localhost:4000
npm run build       # 生成 public/
```

Windows 下如果 `npm` 报 `spawn EPERM` 之类的错误，用 `npm install --ignore-scripts` 即可，本项目没有需要编译的依赖。

## 写一篇新文章

1. 新建 `source/_posts/我的标题.md`，或执行 `npx hexo new "我的标题"`；
2. 头部 front-matter：

```yaml
---
title: 标题
date: 2026-12-01 09:00:00
tags: [标签]
categories: [分类]
---
```

3. 正文用 Markdown；
4. 提交发布：

```bash
git add .
git commit -m "post: 新文章"
git push
```

推送后 Cloudflare Pages 会自动构建，约 1 分钟上线。

## 首次上线（已完成）

仓库 <https://github.com/supermalou/my-blog> 已推送，`main` 分支就是源文件。
如果换了电脑，先 `git clone` 再 `npm install --ignore-scripts` 即可恢复环境。

Cloudflare 侧已建好 Pages 项目 `malou-blog`（连的是 `supermalou/my-blog` 的 `main` 分支），
构建设置如下，日常只 `git push` 就会自动重新部署：

| 字段 | 填写 |
| --- | --- |
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `public` |
| 环境变量 | `NODE_VERSION` = `22` |
| 生产分支 | `main` |

> 附注：账户里另有一个同名 Worker 项目 `my-blog`（`my-blog.2454650543.workers.dev`），
> 属于新控制台的 Workers 流程，`workers.dev` 域名国内多数网络解析被污染，不要作为对外地址。
> 对外统一用 Pages 的 `https://malou-blog.pages.dev`。

## 部署配置（Cloudflare Pages）

| 项目 | 值 |
| --- | --- |
| 项目名 | `malou-blog` |
| 访问地址 | <https://malou-blog.pages.dev> |
| 构建命令 | `npm run build` |
| 输出目录 | `public` |
| Node 版本 | `22`（环境变量 `NODE_VERSION=22`） |
| 生产分支 | `main` |

`wrangler.jsonc` 只对 Workers 流程生效，Pages 流程不读它；保留不影响构建。

## 常见问题

- **页面 404**：确认输出目录是 `public`，且仓库根目录是 `blog/`（`_config.yml` 与 `package.json` 同级）。
- **构建失败**：看构建日志里 Node 版本，必要时显式设置 `NODE_VERSION=22`。
- **国内访问慢**：`*.pages.dev` 没有国内节点，绑定自定义域名 + Cloudflare CDN 改善有限；
  需要更好的国内速度可考虑腾讯云 EdgeOne Pages（绑定自定义域名，大陆加速需备案）。
- **样式丢失**：检查 `url` 配置是否与真实域名一致，别停在 `https://YOUR_PROJECT.pages.dev`。

## 内容约定

- 文章只放 `source/_posts/`，文件名即 permanent link 的最后一段（`permalink: :year/:month/:day/:title/`）。
- 图片放 `source/images/`，文章内用 `/images/xxx.png` 引用。

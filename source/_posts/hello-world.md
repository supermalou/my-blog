---
title: 开篇：这个博客是怎么搭起来的
date: 2026-12-01 09:00:00
tags:
  - 随笔
  - Hexo
categories:
  - 搭建笔记
---

这个博客用 [Hexo](https://hexo.io/) 生成静态页面，源码放在 GitHub，由 Cloudflare Pages 自动构建并托管。
没有任何服务器需要维护，费用为零。

<!-- more -->

## 整条链路只有三步

1. 在本地写 Markdown 文章；
2. `git push` 到 GitHub；
3. Cloudflare Pages 自动执行 `npm run build`，把 `public/` 目录发布出去。

## 为什么是这个组合

- **Hexo**：Node 生态，配置和主题都是纯文本，改起来没有心智负担。
- **GitHub**：文章源码本身就是版本历史，误删可以回滚。
- **Cloudflare Pages**：免费额度足够个人博客，自带 HTTPS 和全球 CDN，推代码即发布。

## 下一篇写什么

先把「怎么写文章」的常用语法记下来，免得每次都要翻文档：

- [Markdown 写作速查](/2026/12/01/markdown-guide/)

写博客最难的部分从来不是工具，而是持续输出。共勉。

---
title: Markdown 写作速查
date: 2026-12-01 09:10:00
tags:
  - Markdown
  - 写作
categories:
  - 搭建笔记
---

Hexo 的文章就是带 front-matter 的 Markdown 文件，放在 `source/_posts/` 下。
这篇留作语法备忘。

<!-- more -->

## 标题与强调

`#` 到 `######` 是标题；`**加粗**`、`*斜体*`、`~~删除线~~`。

## 列表与引用

- 无序列表用 `-`
- 有顺序的用 `1.` `2.`

> 引用块适合放结论或原文摘录。

## 代码

行内代码：`npm run build`。

```js
// 代码块带上语言名就能高亮
function greet(name) {
  return `你好，${name}`;
}
```

## 链接与图片

- 站内链接直接写路径：`[关于我](/about/)`
- 外链：`[Hexo 文档](https://hexo.io/docs/)`
- 图片放在 `source/images/`，用 `/images/xxx.png` 引用

## 文章的 front-matter

```yaml
---
title: 标题
date: 2026-12-01 09:00:00
tags: [标签A, 标签B]
categories: [分类]
---
```

`title` 和 `date` 建议都写，日期决定文章排序。

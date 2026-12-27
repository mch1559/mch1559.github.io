---
title: "Markdown 常用小技巧"
description: "一些让 Markdown 写作更高效的技巧备忘。"
created: 2026-07-25T09:00:00+08:00
updated: 2026-07-25T09:00:00+08:00
lang: zh
stage: seedling
tags:
  - markdown
---

## 任务列表

```markdown
- [x] 已完成
- [ ] 待办
```

## 表格对齐

```markdown
| 左对齐 | 居中 | 右对齐 |
| :----- | :--: | -----: |
| 1      | 2    | 3      |
```

## 数学公式（KaTeX）

行内公式使用 `$E = mc^2$`，块级公式使用 `$$...$$`：

$$
\gamma = \frac{(1-\alpha)\,\mathrm{SNR}}{1 + \alpha\,\mathrm{SNR}}
$$

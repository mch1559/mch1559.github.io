---
title: "Git 改写历史操作速查"
description: "rebase、commit --amend、reset 等改写历史命令的速查笔记。"
created: 2026-07-20T10:00:00+08:00
updated: 2026-07-28T14:30:00+08:00
lang: zh
stage: evergreen
tags:
  - git
---

## 修改最近一次提交

```bash
git commit --amend            # 修改提交信息
git commit --amend --no-edit  # 保留提交信息，仅暂存新内容
```

## 交互式变基

```bash
git rebase -i HEAD~3   # 改写最近 3 个提交
```

常用操作：`pick`（保留）、`reword`（改信息）、`squash`（合并到前一个）。

## 撤销提交但保留改动

```bash
git reset --soft HEAD~1   # 撤销提交，改动保留在暂存区
```

## 铁律

> **不要改写已推送的共享分支的历史**——除非你确定团队知道并且愿意承担后果。

# Contributing to RoboIndex / 贡献指南

Thank you for your interest in RoboIndex! We welcome contributions from the robotics research community.

感谢你对 RoboIndex 的关注！我们欢迎来自机器人学研究社区的贡献。

## How to Contribute / 如何贡献

### 1. Fork & Branch

1. Fork the repo and clone it locally
2. Create a feature branch from `dev`:
   ```bash
   git checkout dev
   git checkout -b feat/your-feature-name
   ```
3. Branch naming: `feat/xxx`, `fix/xxx`, `docs/xxx`

### 2. Make Changes

- Verify locally: `npm run build`
- Follow commit message format: `feat:`, `fix:`, `docs:`, `chore:`

### 3. Submit PR

- Submit a PR to the `dev` branch (not `master`)
- Fill in the PR template
- All PRs are reviewed before merge

## Content Contributions / 内容贡献

You can add content without writing code — just create a YAML file.

### Add a Paper / 添加论文

Create `src/content/papers/your-paper-slug.yaml`:

```yaml
title: "Paper Title"
authors:
  - Author One
  - Author Two
venue: "RA-L"          # e.g. RA-L, ICRA, IROS, CoRL, RSS
year: 2025
tags:
  - manipulation
  - reinforcement-learning
date_added: "2025-01-01"
# Optional:
# abstract: "..."
# repo: "https://github.com/..."
# arxiv: "https://arxiv.org/abs/..."
# pdf: "https://..."
# project_page: "https://..."
```

### Add a Tool / 添加工具

Create `src/content/tools/your-tool-slug.yaml`:

```yaml
name: "Tool Name"
category: "bash"          # agentic | bash | openclaw
description: "中文描述"
description_en: "English description"
repo: "https://github.com/..."
tags:
  - ros2
  - simulation
date_added: "2025-01-01"
# Optional:
# install: "pip install ..."
# language: "Python"
# license: "MIT"
```

**Note**: Tools and guides require bilingual fields (`description` + `description_en`).

### Add a Guide / 添加投稿攻略

Guides have a complex structure. See `src/content/guides/ra-l.yaml` as a template. Required fields: `title`, `title_en`, `venue`, `author`, `updated`, `summary`, `summary_en`, `phases`, `checklist`, `pitfalls`, `links`.

## Code of Conduct

Please read our [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). We are committed to a welcoming community.

请阅读我们的 [行为准则](CODE_OF_CONDUCT.md)。

## Questions?

Open a [GitHub Issue](https://github.com/fly-pigTH/RoboIndex.github.io/issues) or start a discussion.

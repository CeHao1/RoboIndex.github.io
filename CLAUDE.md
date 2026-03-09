# RoboIndex

Robotics research paper index and community site with CLI tools and AI skill integrations.

## Data

- Papers: `src/content/papers/*.yaml` — robotics papers with metadata
- Guides: `src/content/guides/*.yaml` — submission experience guides
- Tools: `src/content/tools/*.yaml` — curated CLI tools
- API endpoints (built at deploy): `/api/papers.json`, `/api/tools.json`, `/api/guides.json`

## Stack

- Astro 5 (static site generator), TypeScript
- Monorepo with npm workspaces: `packages/cli`, `packages/mcp-server`, `packages/shared`
- Deployed to GitHub Pages at `https://fly-pigth.github.io/RoboIndex.github.io/`

## Conventions

- Bilingual (zh/en) via `src/i18n/index.ts`, toggled with `?lang=en`
- Content schemas defined in `src/content.config.ts` (Zod)
- Commit messages: `feat:` / `fix:` / `docs:` / `chore:`

## Packages

- `roboindex` — npm CLI for searching papers, tools, and guides from the terminal
- `@roboindex/mcp-server` — MCP server for Claude Code and OpenClaw integration

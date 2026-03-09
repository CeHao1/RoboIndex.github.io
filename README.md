# RoboIndex

> Bilingual robotics research index with submission guides, curated tools, and AI-native access (CLI + MCP).

**Open-source knowledge infrastructure for the robotics research community.**

Site: [fly-pigth.github.io/RoboIndex.github.io](https://fly-pigth.github.io/RoboIndex.github.io/)

## Features

- **Paper Index** — 25+ robotics papers with metadata, filters, and search
- **CLI Tools** — curated command-line tools for ROS 2, simulation, and visualization
- **Submission Guides** — structured submission experience (RA-L, etc.)
- **API** — JSON endpoints at `/api/papers.json`, `/api/tools.json`, `/api/guides.json`
- **RoboIndex CLI** — search everything from the terminal
- **MCP Server** — AI skill for Claude Code and OpenClaw

## RoboIndex CLI

```bash
npm install -g @roboindex/cli
```

```bash
roboindex papers                        # list all papers
roboindex papers --tag manipulation     # filter by tag
roboindex papers gamma                  # detail view
roboindex tools                         # list CLI tools
roboindex tools --category bash         # filter by category
roboindex search "reinforcement"        # cross-collection search
roboindex guides ra-l                   # view submission guide
roboindex stats                         # collection statistics
roboindex open gamma                    # open in browser
```

Use `--json` for machine-readable output, `--lang zh` for Chinese.

## MCP Server (Claude Code / OpenClaw)

```bash
npm install -g @roboindex/mcp-server
```

Add to your Claude Code settings (`.claude/settings.json`):

```json
{
  "mcpServers": {
    "roboindex": {
      "command": "npx",
      "args": ["@roboindex/mcp-server"]
    }
  }
}
```

Available tools: `search_papers`, `get_paper`, `search_tools`, `get_tool`, `list_guides`, `get_guide`, `get_stats`

## Local Development

```bash
npm install
npm run dev            # start Astro dev server
npm run build          # build static site
npm run build:cli      # build CLI package
npm run build:mcp      # build MCP server
```

## Project Structure

```
src/
  content/papers/      # paper YAML files
  content/tools/       # tool YAML files
  content/guides/      # guide YAML files
  pages/               # Astro pages + API endpoints
  components/          # Astro components
  i18n/                # bilingual translations (zh/en)
packages/
  cli/                 # @roboindex/cli npm package
  mcp-server/          # @roboindex/mcp-server
  shared/              # shared types and API client
  openclaw-skill/      # OpenClaw skill manifest
```

## Contributing

1. Fork and clone the repo
2. Create a feature branch from `dev` (e.g., `feat/add-xxx`)
3. Make changes and verify locally (`npm run build`)
4. Submit a PR to `dev` with a clear description

**Add content without code:**
- Paper: create a YAML file in `src/content/papers/`
- Tool: create a YAML file in `src/content/tools/`

Commit prefixes: `feat:`, `fix:`, `docs:`, `chore:`

## Authors

- Ce Hao
- Yinglei Zhu

## Attribution

RA-L submission guide content by Ce Hao (updated 2026-02-18). Please retain attribution when redistributing.

## License

[MIT](LICENSE) — see [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines and [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community standards.

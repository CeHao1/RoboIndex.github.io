import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { searchPapers, getPaper } from './tools/papers.js';
import { searchTools, getTool } from './tools/tools.js';
import { listGuides, getGuide } from './tools/guides.js';
import { fetchPapers, fetchTools, fetchGuides } from '@roboindex/shared';

const server = new McpServer({
  name: 'roboindex',
  version: '0.1.0',
});

// ── Papers ──

server.tool(
  'search_papers',
  'Search robotics papers by keyword, tag, venue, or year',
  {
    query: z.string().optional().describe('Search query'),
    tag: z.string().optional().describe('Filter by tag'),
    venue: z.string().optional().describe('Filter by venue'),
    year: z.number().optional().describe('Filter by year'),
    limit: z.number().optional().describe('Max results (default 10)'),
  },
  async (args) => {
    const results = await searchPapers(args);
    return { content: [{ type: 'text', text: JSON.stringify(results, null, 2) }] };
  },
);

server.tool(
  'get_paper',
  'Get detailed information about a specific paper by ID',
  { id: z.string().describe('Paper ID (slug)') },
  async ({ id }) => {
    const paper = await getPaper(id);
    if (!paper) return { content: [{ type: 'text', text: `Paper "${id}" not found.` }] };
    return { content: [{ type: 'text', text: JSON.stringify(paper, null, 2) }] };
  },
);

// ── Tools ──

server.tool(
  'search_tools',
  'Search robotics CLI tools by keyword, category, or language',
  {
    query: z.string().optional().describe('Search query'),
    category: z.string().optional().describe('Filter by category (agentic, bash, openclaw)'),
    language: z.string().optional().describe('Filter by programming language'),
    limit: z.number().optional().describe('Max results (default 10)'),
  },
  async (args) => {
    const results = await searchTools(args);
    return { content: [{ type: 'text', text: JSON.stringify(results, null, 2) }] };
  },
);

server.tool(
  'get_tool',
  'Get detailed information about a specific CLI tool by ID',
  { id: z.string().describe('Tool ID (slug)') },
  async ({ id }) => {
    const tool = await getTool(id);
    if (!tool) return { content: [{ type: 'text', text: `Tool "${id}" not found.` }] };
    return { content: [{ type: 'text', text: JSON.stringify(tool, null, 2) }] };
  },
);

// ── Guides ──

server.tool(
  'list_guides',
  'List all available submission guides',
  {},
  async () => {
    const guides = await listGuides();
    return { content: [{ type: 'text', text: JSON.stringify(guides, null, 2) }] };
  },
);

server.tool(
  'get_guide',
  'Get detailed submission guide with phases, checklist, and pitfalls',
  { id: z.string().describe('Guide ID (slug)') },
  async ({ id }) => {
    const guide = await getGuide(id);
    if (!guide) return { content: [{ type: 'text', text: `Guide "${id}" not found.` }] };
    return { content: [{ type: 'text', text: JSON.stringify(guide, null, 2) }] };
  },
);

// ── Stats ──

server.tool(
  'get_stats',
  'Get RoboIndex collection statistics (paper/tool/guide counts, breakdowns by venue, year, category)',
  {},
  async () => {
    const [papers, tools, guides] = await Promise.all([fetchPapers(), fetchTools(), fetchGuides()]);
    const stats = {
      papers: papers.length,
      tools: tools.length,
      guides: guides.length,
      venues: [...new Set(papers.map((p) => p.venue))],
      years: [...new Set(papers.map((p) => p.year))].sort(),
      toolCategories: [...new Set(tools.map((t) => t.category))],
    };
    return { content: [{ type: 'text', text: JSON.stringify(stats, null, 2) }] };
  },
);

// ── Start ──

const transport = new StdioServerTransport();
await server.connect(transport);

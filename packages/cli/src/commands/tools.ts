import { Command } from 'commander';
import { fetchTools } from '@roboindex/shared';
import { formatToolList, formatToolDetail } from '../format.js';

export const toolsCommand = new Command('tools')
  .description('List or search CLI tools')
  .argument('[id]', 'Tool ID for detail view')
  .option('--category <cat>', 'Filter by category (agentic, bash, openclaw)')
  .option('--language <lang>', 'Filter by language')
  .option('--tag <tag>', 'Filter by tag')
  .option('--limit <n>', 'Max results', parseInt)
  .option('--lang <lang>', 'Display language (en|zh)', 'en')
  .option('--json', 'Output raw JSON')
  .action(async (id: string | undefined, opts) => {
    const tools = await fetchTools();

    if (id) {
      const tool = tools.find((t) => t.id === id);
      if (!tool) {
        console.error(`Tool "${id}" not found.`);
        process.exit(1);
      }
      console.log(formatToolDetail(tool, opts.lang, opts.json));
      return;
    }

    let filtered = tools;
    if (opts.category) filtered = filtered.filter((t) => t.category === opts.category);
    if (opts.language) filtered = filtered.filter((t) => t.language?.toLowerCase() === opts.language.toLowerCase());
    if (opts.tag) filtered = filtered.filter((t) => t.tags.includes(opts.tag));
    if (opts.limit) filtered = filtered.slice(0, opts.limit);

    console.log(formatToolList(filtered, opts.lang, opts.json));
  });

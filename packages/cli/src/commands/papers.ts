import { Command } from 'commander';
import { fetchPapers } from '@roboindex/shared';
import { formatPaperList, formatPaperDetail } from '../format.js';

export const papersCommand = new Command('papers')
  .description('List or search papers')
  .argument('[id]', 'Paper ID for detail view')
  .option('--tag <tag>', 'Filter by tag')
  .option('--venue <venue>', 'Filter by venue')
  .option('--year <year>', 'Filter by year', parseInt)
  .option('--author <author>', 'Filter by author name')
  .option('--limit <n>', 'Max results', parseInt)
  .option('--json', 'Output raw JSON')
  .action(async (id: string | undefined, opts) => {
    const papers = await fetchPapers();

    if (id) {
      const paper = papers.find((p) => p.id === id);
      if (!paper) {
        console.error(`Paper "${id}" not found.`);
        process.exit(1);
      }
      console.log(formatPaperDetail(paper, opts.json));
      return;
    }

    let filtered = papers;
    if (opts.tag) filtered = filtered.filter((p) => p.tags.includes(opts.tag));
    if (opts.venue) filtered = filtered.filter((p) => p.venue.toLowerCase().includes(opts.venue.toLowerCase()));
    if (opts.year) filtered = filtered.filter((p) => p.year === opts.year);
    if (opts.author) {
      const q = opts.author.toLowerCase();
      filtered = filtered.filter((p) => p.authors?.some((a) => a.toLowerCase().includes(q)));
    }
    if (opts.limit) filtered = filtered.slice(0, opts.limit);

    console.log(formatPaperList(filtered, opts.json));
  });

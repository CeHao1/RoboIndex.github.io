import { Command } from 'commander';
import { fetchPapers, fetchTools, fetchGuides } from '@roboindex/shared';
import { formatStats } from '../format.js';

export const statsCommand = new Command('stats')
  .description('Show collection statistics')
  .option('--json', 'Output raw JSON')
  .action(async (opts) => {
    const [papers, tools, guides] = await Promise.all([fetchPapers(), fetchTools(), fetchGuides()]);
    console.log(formatStats(papers, tools, guides, opts.json));
  });

import { Command } from 'commander';
import { fetchGuides } from '@roboindex/shared';
import { formatGuideList, formatGuideDetail } from '../format.js';

export const guidesCommand = new Command('guides')
  .description('List or view submission guides')
  .argument('[id]', 'Guide ID for detail view')
  .option('--lang <lang>', 'Display language (en|zh)', 'en')
  .option('--json', 'Output raw JSON')
  .action(async (id: string | undefined, opts) => {
    const guides = await fetchGuides();

    if (id) {
      const guide = guides.find((g) => g.id === id);
      if (!guide) {
        console.error(`Guide "${id}" not found.`);
        process.exit(1);
      }
      console.log(formatGuideDetail(guide, opts.lang, opts.json));
      return;
    }

    console.log(formatGuideList(guides, opts.lang, opts.json));
  });

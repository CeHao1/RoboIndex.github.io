import { Command } from 'commander';
import chalk from 'chalk';
import { fetchPapers, fetchTools, fetchGuides } from '@roboindex/shared';

export const searchCommand = new Command('search')
  .description('Search across papers, tools, and guides')
  .argument('<query>', 'Search query')
  .option('--limit <n>', 'Max results per collection', parseInt, 5)
  .option('--lang <lang>', 'Display language (en|zh)', 'en')
  .option('--json', 'Output raw JSON')
  .action(async (query: string, opts) => {
    const q = query.toLowerCase();
    const [papers, tools, guides] = await Promise.all([fetchPapers(), fetchTools(), fetchGuides()]);

    const matchedPapers = papers.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.abstract?.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.authors?.some((a) => a.toLowerCase().includes(q)),
    ).slice(0, opts.limit);

    const matchedTools = tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.description_en.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q)),
    ).slice(0, opts.limit);

    const matchedGuides = guides.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.title_en.toLowerCase().includes(q) ||
        g.summary.toLowerCase().includes(q) ||
        g.summary_en.toLowerCase().includes(q) ||
        g.venue.toLowerCase().includes(q),
    ).slice(0, opts.limit);

    if (opts.json) {
      console.log(JSON.stringify({ papers: matchedPapers, tools: matchedTools, guides: matchedGuides }, null, 2));
      return;
    }

    const total = matchedPapers.length + matchedTools.length + matchedGuides.length;
    if (total === 0) {
      console.log(chalk.yellow(`No results for "${query}".`));
      return;
    }

    const lines: string[] = [chalk.bold(`Results for "${query}" (${total})\n`)];

    if (matchedPapers.length > 0) {
      lines.push(chalk.bold.underline('Papers'));
      for (const p of matchedPapers) {
        lines.push(`  ${chalk.green('●')} ${p.title} ${chalk.dim(`${p.venue} ${p.year}`)}`);
      }
      lines.push('');
    }

    if (matchedTools.length > 0) {
      lines.push(chalk.bold.underline('Tools'));
      for (const t of matchedTools) {
        const desc = opts.lang === 'zh' ? t.description : t.description_en;
        lines.push(`  ${chalk.green('●')} ${chalk.bold(t.name)} ${chalk.dim(`[${t.category}]`)}`);
        lines.push(`    ${desc}`);
      }
      lines.push('');
    }

    if (matchedGuides.length > 0) {
      lines.push(chalk.bold.underline('Guides'));
      for (const g of matchedGuides) {
        const title = opts.lang === 'zh' ? g.title : g.title_en;
        lines.push(`  ${chalk.green('●')} ${title} ${chalk.dim(`[${g.venue}]`)}`);
      }
      lines.push('');
    }

    console.log(lines.join('\n'));
  });

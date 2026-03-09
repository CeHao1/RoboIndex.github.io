import { Command } from 'commander';
import { exec } from 'node:child_process';
import { fetchPapers, fetchTools, fetchGuides } from '@roboindex/shared';

const SITE = 'https://fly-pigth.github.io/RoboIndex.github.io';

function openUrl(url: string): void {
  const cmd = process.platform === 'darwin'
    ? `open "${url}"`
    : process.platform === 'win32'
      ? `start "${url}"`
      : `xdg-open "${url}"`;
  exec(cmd);
}

export const openCommand = new Command('open')
  .description('Open a paper, tool, or guide page in the browser')
  .argument('<id>', 'ID of the paper, tool, or guide')
  .action(async (id: string) => {
    const [papers, tools, guides] = await Promise.all([fetchPapers(), fetchTools(), fetchGuides()]);

    const paper = papers.find((p) => p.id === id);
    if (paper) {
      const url = SITE + paper.url;
      console.log(`Opening ${url}`);
      openUrl(url);
      return;
    }

    const tool = tools.find((t) => t.id === id);
    if (tool) {
      const url = SITE + tool.url;
      console.log(`Opening ${url}`);
      openUrl(url);
      return;
    }

    const guide = guides.find((g) => g.id === id);
    if (guide) {
      const url = SITE + guide.url;
      console.log(`Opening ${url}`);
      openUrl(url);
      return;
    }

    console.error(`"${id}" not found in papers, tools, or guides.`);
    process.exit(1);
  });

import { Command } from 'commander';
import { papersCommand } from './commands/papers.js';
import { toolsCommand } from './commands/tools.js';
import { guidesCommand } from './commands/guides.js';
import { searchCommand } from './commands/search.js';
import { openCommand } from './commands/open.js';
import { statsCommand } from './commands/stats.js';

const program = new Command()
  .name('roboindex')
  .description('Search and browse robotics papers, tools, and submission guides')
  .version('0.1.0');

program.addCommand(papersCommand);
program.addCommand(toolsCommand);
program.addCommand(guidesCommand);
program.addCommand(searchCommand);
program.addCommand(openCommand);
program.addCommand(statsCommand);

program.parse();

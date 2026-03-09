import chalk from 'chalk';
import type { Paper, Tool, Guide } from '@roboindex/shared';

const SITE = 'https://fly-pigth.github.io/RoboIndex.github.io';

export function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}

// ── Papers ──

export function formatPaperList(papers: Paper[], json: boolean): string {
  if (json) return JSON.stringify(papers, null, 2);
  if (papers.length === 0) return chalk.yellow('No papers found.');

  const lines: string[] = [chalk.bold(`${papers.length} paper(s)\n`)];
  for (const p of papers) {
    lines.push(
      `${chalk.green('●')} ${chalk.bold(p.title)}`,
      `  ${chalk.dim(`${p.venue} ${p.year}`)}  ${p.tags.map((t) => chalk.cyan(t)).join(' ')}`,
      `  ${chalk.dim(SITE + p.url)}`,
      '',
    );
  }
  return lines.join('\n');
}

export function formatPaperDetail(p: Paper, json: boolean): string {
  if (json) return JSON.stringify(p, null, 2);

  const lines: string[] = [
    chalk.bold.underline(p.title),
    '',
    `${chalk.dim('Venue:')}   ${p.venue} ${p.year}`,
  ];
  if (p.authors?.length) lines.push(`${chalk.dim('Authors:')} ${p.authors.join(', ')}`);
  if (p.abstract) lines.push('', chalk.dim('Abstract:'), p.abstract);
  lines.push('', `${chalk.dim('Tags:')}    ${p.tags.map((t) => chalk.cyan(t)).join(', ')}`);
  if (p.repo) lines.push(`${chalk.dim('Repo:')}    ${p.repo}`);
  if (p.arxiv) lines.push(`${chalk.dim('arXiv:')}   ${p.arxiv}`);
  if (p.pdf) lines.push(`${chalk.dim('PDF:')}     ${p.pdf}`);
  if (p.project_page) lines.push(`${chalk.dim('Project:')} ${p.project_page}`);
  lines.push(`${chalk.dim('URL:')}     ${SITE + p.url}`);
  return lines.join('\n');
}

// ── Tools ──

export function formatToolList(tools: Tool[], lang: string, json: boolean): string {
  if (json) return JSON.stringify(tools, null, 2);
  if (tools.length === 0) return chalk.yellow('No tools found.');

  const lines: string[] = [chalk.bold(`${tools.length} tool(s)\n`)];
  for (const t of tools) {
    const desc = lang === 'zh' ? t.description : t.description_en;
    const stats = [
      t.stars != null ? `★${formatNumber(t.stars)}` : '',
      t.language ?? '',
    ].filter(Boolean).join(' · ');

    lines.push(
      `${chalk.green('●')} ${chalk.bold(t.name)} ${chalk.dim(`[${t.category}]`)} ${stats ? chalk.dim(stats) : ''}`,
      `  ${desc}`,
      t.install ? `  ${chalk.dim('$')} ${chalk.yellow(t.install)}` : '',
      '',
    );
  }
  return lines.join('\n');
}

export function formatToolDetail(t: Tool, lang: string, json: boolean): string {
  if (json) return JSON.stringify(t, null, 2);

  const desc = lang === 'zh' ? t.description : t.description_en;
  const lines: string[] = [
    chalk.bold.underline(t.name),
    '',
    `${chalk.dim('Category:')} ${t.category}`,
  ];
  if (t.language) lines.push(`${chalk.dim('Language:')} ${t.language}`);
  if (t.license) lines.push(`${chalk.dim('License:')}  ${t.license}`);
  if (t.stars != null) lines.push(`${chalk.dim('Stars:')}    ${formatNumber(t.stars)}`);
  if (t.forks != null) lines.push(`${chalk.dim('Forks:')}    ${formatNumber(t.forks)}`);
  lines.push('', desc);
  lines.push('', `${chalk.dim('Tags:')}     ${t.tags.map((tag) => chalk.cyan(tag)).join(', ')}`);
  if (t.install) lines.push('', `${chalk.dim('Install:')}`, `  $ ${chalk.yellow(t.install)}`);
  lines.push(`${chalk.dim('Repo:')}     ${t.repo}`);
  lines.push(`${chalk.dim('URL:')}      ${SITE + t.url}`);
  return lines.join('\n');
}

// ── Guides ──

export function formatGuideList(guides: Guide[], lang: string, json: boolean): string {
  if (json) return JSON.stringify(guides, null, 2);
  if (guides.length === 0) return chalk.yellow('No guides found.');

  const lines: string[] = [chalk.bold(`${guides.length} guide(s)\n`)];
  for (const g of guides) {
    const title = lang === 'zh' ? g.title : g.title_en;
    const summary = lang === 'zh' ? g.summary : g.summary_en;
    lines.push(
      `${chalk.green('●')} ${chalk.bold(title)} ${chalk.dim(`[${g.venue}]`)}`,
      `  ${chalk.dim('by')} ${g.author} · ${chalk.dim('updated')} ${g.updated}`,
      `  ${summary}`,
      '',
    );
  }
  return lines.join('\n');
}

export function formatGuideDetail(g: Guide, lang: string, json: boolean): string {
  if (json) return JSON.stringify(g, null, 2);

  const title = lang === 'zh' ? g.title : g.title_en;
  const summary = lang === 'zh' ? g.summary : g.summary_en;
  const lines: string[] = [
    chalk.bold.underline(title),
    '',
    `${chalk.dim('Venue:')}   ${g.venue}`,
    `${chalk.dim('Author:')}  ${g.author}`,
    `${chalk.dim('Updated:')} ${g.updated}`,
    '',
    summary,
    '',
    chalk.bold('Phases:'),
  ];

  for (const p of g.phases) {
    const stage = lang === 'zh' ? p.stage : p.stage_en;
    const focus = lang === 'zh' ? p.focus : p.focus_en;
    const window = lang === 'zh' ? p.window : p.window_en;
    lines.push(`  ${p.emoji} ${chalk.bold(stage)} ${chalk.dim(`(${window})`)}`);
    lines.push(`    ${focus}`);
  }

  lines.push('', chalk.bold('Checklist:'));
  for (const c of g.checklist) {
    const text = lang === 'zh' ? c.text : c.text_en;
    lines.push(`  ${c.emoji} ${text}`);
  }

  lines.push('', chalk.bold('Pitfalls:'));
  for (const p of g.pitfalls) {
    const text = lang === 'zh' ? p.text : p.text_en;
    lines.push(`  ${p.emoji} ${text}`);
  }

  return lines.join('\n');
}

// ── Stats ──

export function formatStats(
  papers: Paper[],
  tools: Tool[],
  guides: Guide[],
  json: boolean,
): string {
  const venueCount: Record<string, number> = {};
  const yearCount: Record<number, number> = {};
  const tagCount: Record<string, number> = {};

  for (const p of papers) {
    venueCount[p.venue] = (venueCount[p.venue] ?? 0) + 1;
    yearCount[p.year] = (yearCount[p.year] ?? 0) + 1;
    for (const t of p.tags) tagCount[t] = (tagCount[t] ?? 0) + 1;
  }

  const catCount: Record<string, number> = {};
  for (const t of tools) {
    catCount[t.category] = (catCount[t.category] ?? 0) + 1;
  }

  const stats = {
    papers: papers.length,
    tools: tools.length,
    guides: guides.length,
    papersByVenue: venueCount,
    papersByYear: yearCount,
    toolsByCategory: catCount,
    topTags: Object.entries(tagCount).sort((a, b) => b[1] - a[1]).slice(0, 10),
  };

  if (json) return JSON.stringify(stats, null, 2);

  const lines: string[] = [
    chalk.bold('RoboIndex Stats'),
    '',
    `  Papers: ${chalk.green(String(papers.length))}`,
    `  Tools:  ${chalk.green(String(tools.length))}`,
    `  Guides: ${chalk.green(String(guides.length))}`,
    '',
    chalk.bold('Papers by Venue:'),
    ...Object.entries(venueCount)
      .sort((a, b) => b[1] - a[1])
      .map(([v, c]) => `  ${v}: ${c}`),
    '',
    chalk.bold('Papers by Year:'),
    ...Object.entries(yearCount)
      .sort((a, b) => Number(b[0]) - Number(a[0]))
      .map(([y, c]) => `  ${y}: ${c}`),
    '',
    chalk.bold('Tools by Category:'),
    ...Object.entries(catCount).map(([c, n]) => `  ${c}: ${n}`),
    '',
    chalk.bold('Top Tags:'),
    ...stats.topTags.map(([t, c]) => `  ${chalk.cyan(t)}: ${c}`),
  ];
  return lines.join('\n');
}

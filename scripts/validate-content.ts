import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { parse } from 'yaml';
import { z } from 'zod';

const paperSchema = z.object({
  title: z.string(),
  venue: z.string(),
  year: z.number(),
  authors: z.array(z.string()).optional(),
  abstract: z.string().optional(),
  tags: z.array(z.string()),
  repo: z.string().url().optional(),
  project_page: z.string().url().optional(),
  arxiv: z.string().url().optional(),
  pdf: z.string().url().optional(),
  preview_image: z.string().optional(),
  preview_video: z.string().optional(),
  date_added: z.string(),
});

const toolSchema = z.object({
  name: z.string(),
  category: z.enum(['agentic', 'bash', 'openclaw']),
  description: z.string(),
  description_en: z.string(),
  repo: z.string().url(),
  install: z.string().optional(),
  language: z.string().optional(),
  license: z.string().optional(),
  tags: z.array(z.string()),
  date_added: z.string(),
  stars: z.number().optional(),
  forks: z.number().optional(),
  last_commit: z.string().optional(),
});

const guideSchema = z.object({
  title: z.string(),
  title_en: z.string(),
  venue: z.string(),
  author: z.string(),
  updated: z.string(),
  summary: z.string(),
  summary_en: z.string(),
  phases: z.array(
    z.object({
      emoji: z.string(),
      stage: z.string(),
      stage_en: z.string(),
      window: z.string(),
      window_en: z.string(),
      focus: z.string(),
      focus_en: z.string(),
      deliverables: z.string(),
      deliverables_en: z.string(),
      alert: z.string(),
      alert_en: z.string(),
      progress: z.number(),
    }),
  ),
  checklist: z.array(
    z.object({
      emoji: z.string(),
      text: z.string(),
      text_en: z.string(),
    }),
  ),
  pitfalls: z.array(
    z.object({
      emoji: z.string(),
      text: z.string(),
      text_en: z.string(),
    }),
  ),
  links: z.array(
    z.object({
      emoji: z.string(),
      name: z.string(),
      name_en: z.string(),
      desc: z.string(),
      desc_en: z.string(),
      url: z.string().url(),
    }),
  ),
});

const collections = [
  { name: 'papers', dir: 'src/content/papers', schema: paperSchema },
  { name: 'tools', dir: 'src/content/tools', schema: toolSchema },
  { name: 'guides', dir: 'src/content/guides', schema: guideSchema },
];

let hasErrors = false;

for (const { name, dir, schema } of collections) {
  const files = readdirSync(dir).filter((f) => f.endsWith('.yaml'));
  console.log(`\nValidating ${name} (${files.length} files)...`);

  for (const file of files) {
    const path = join(dir, file);
    try {
      const content = parse(readFileSync(path, 'utf-8'));
      schema.parse(content);
      console.log(`  OK  ${file}`);
    } catch (err) {
      hasErrors = true;
      if (err instanceof z.ZodError) {
        console.error(`  FAIL  ${file}`);
        for (const issue of err.issues) {
          console.error(`    - ${issue.path.join('.')}: ${issue.message}`);
        }
      } else {
        console.error(`  FAIL  ${file}: ${err}`);
      }
    }
  }
}

if (hasErrors) {
  console.error('\nValidation failed.');
  process.exit(1);
} else {
  console.log('\nAll content valid.');
}

import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'fs';
import { join } from 'path';
import { parse } from 'yaml';
import { z } from 'zod';

// Replicate the schemas from src/content.config.ts (we can't import astro:content in tests)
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
  phases: z.array(z.object({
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
  })),
  checklist: z.array(z.object({
    emoji: z.string(),
    text: z.string(),
    text_en: z.string(),
  })),
  pitfalls: z.array(z.object({
    emoji: z.string(),
    text: z.string(),
    text_en: z.string(),
  })),
  links: z.array(z.object({
    emoji: z.string(),
    name: z.string(),
    name_en: z.string(),
    desc: z.string(),
    desc_en: z.string(),
    url: z.string().url(),
  })),
});

function loadYamlFiles(dir: string) {
  const files = readdirSync(dir).filter(f => f.endsWith('.yaml'));
  return files.map(f => ({
    name: f,
    data: parse(readFileSync(join(dir, f), 'utf-8')),
  }));
}

describe('Content Schema Validation', () => {
  describe('Papers', () => {
    const papers = loadYamlFiles('src/content/papers');
    it('should have at least one paper', () => {
      expect(papers.length).toBeGreaterThan(0);
    });
    papers.forEach(({ name, data }) => {
      it(`${name} should match paper schema`, () => {
        expect(() => paperSchema.parse(data)).not.toThrow();
      });
    });
  });

  describe('Tools', () => {
    const tools = loadYamlFiles('src/content/tools');
    it('should have at least one tool', () => {
      expect(tools.length).toBeGreaterThan(0);
    });
    tools.forEach(({ name, data }) => {
      it(`${name} should match tool schema`, () => {
        expect(() => toolSchema.parse(data)).not.toThrow();
      });
    });
  });

  describe('Guides', () => {
    const guides = loadYamlFiles('src/content/guides');
    it('should have at least one guide', () => {
      expect(guides.length).toBeGreaterThan(0);
    });
    guides.forEach(({ name, data }) => {
      it(`${name} should match guide schema`, () => {
        expect(() => guideSchema.parse(data)).not.toThrow();
      });
    });
  });
});

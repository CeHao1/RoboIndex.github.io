export interface Paper {
  id: string;
  title: string;
  venue: string;
  year: number;
  authors?: string[];
  abstract?: string;
  tags: string[];
  repo?: string;
  project_page?: string;
  arxiv?: string;
  pdf?: string;
  preview_image?: string;
  preview_video?: string;
  date_added: string;
  url: string;
}

export interface Tool {
  id: string;
  name: string;
  category: 'agentic' | 'bash' | 'openclaw';
  description: string;
  description_en: string;
  repo: string;
  install?: string;
  language?: string;
  license?: string;
  tags: string[];
  date_added: string;
  stars?: number;
  forks?: number;
  last_commit?: string;
  url: string;
}

export interface GuidePhase {
  emoji: string;
  stage: string;
  stage_en: string;
  window: string;
  window_en: string;
  focus: string;
  focus_en: string;
  deliverables: string;
  deliverables_en: string;
  alert: string;
  alert_en: string;
  progress: number;
}

export interface GuideItem {
  emoji: string;
  text: string;
  text_en: string;
}

export interface GuideLink {
  emoji: string;
  name: string;
  name_en: string;
  desc: string;
  desc_en: string;
  url: string;
}

export interface Guide {
  id: string;
  title: string;
  title_en: string;
  venue: string;
  author: string;
  updated: string;
  summary: string;
  summary_en: string;
  phases: GuidePhase[];
  checklist: GuideItem[];
  pitfalls: GuideItem[];
  links: GuideLink[];
  url: string;
}

import type { Paper, Tool, Guide } from './types.js';

const DEFAULT_BASE_URL = 'https://fly-pigth.github.io/RoboIndex.github.io';

function getBaseUrl(): string {
  return process.env.ROBOINDEX_API_URL || DEFAULT_BASE_URL;
}

async function fetchJSON<T>(path: string, fallback: T): Promise<T> {
  const url = `${getBaseUrl()}${path}`;
  try {
    const res = await fetch(url);
    if (!res.ok) return fallback;
    return res.json() as Promise<T>;
  } catch {
    return fallback;
  }
}

let papersCache: Paper[] | null = null;
let toolsCache: Tool[] | null = null;
let guidesCache: Guide[] | null = null;

export async function fetchPapers(): Promise<Paper[]> {
  if (!papersCache) papersCache = await fetchJSON<Paper[]>('/api/papers.json', []);
  return papersCache;
}

export async function fetchTools(): Promise<Tool[]> {
  if (!toolsCache) toolsCache = await fetchJSON<Tool[]>('/api/tools.json', []);
  return toolsCache;
}

export async function fetchGuides(): Promise<Guide[]> {
  if (!guidesCache) guidesCache = await fetchJSON<Guide[]>('/api/guides.json', []);
  return guidesCache;
}

export function clearCache(): void {
  papersCache = null;
  toolsCache = null;
  guidesCache = null;
}

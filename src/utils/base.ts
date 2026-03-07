const BASE = '/RoboIndex.github.io';

export function base(path: string): string {
  if (path.startsWith('http')) return path;
  return `${BASE}${path.startsWith('/') ? path : `/${path}`}`;
}

import { fetchGuides } from '@roboindex/shared';
import type { Guide } from '@roboindex/shared';

export async function listGuides(): Promise<Guide[]> {
  return fetchGuides();
}

export async function getGuide(id: string): Promise<Guide | null> {
  const guides = await fetchGuides();
  return guides.find((g) => g.id === id) ?? null;
}

import { fetchTools } from '@roboindex/shared';
import type { Tool } from '@roboindex/shared';

export async function searchTools(args: {
  query?: string;
  category?: string;
  language?: string;
  limit?: number;
}): Promise<Tool[]> {
  let tools = await fetchTools();
  const q = args.query?.toLowerCase();

  if (q) {
    tools = tools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q) ||
        t.description_en.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q)),
    );
  }
  if (args.category) tools = tools.filter((t) => t.category === args.category);
  if (args.language) tools = tools.filter((t) => t.language?.toLowerCase() === args.language!.toLowerCase());

  return tools.slice(0, args.limit ?? 10);
}

export async function getTool(id: string): Promise<Tool | null> {
  const tools = await fetchTools();
  return tools.find((t) => t.id === id) ?? null;
}

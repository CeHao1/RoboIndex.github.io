import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const tools = await getCollection('tools');
  const data = tools.map((tool) => ({
    id: tool.id,
    ...tool.data,
    url: `/tools/${tool.id}/`,
  }));
  return new Response(JSON.stringify(data, null, 2), {
    headers: { 'Content-Type': 'application/json' },
  });
};

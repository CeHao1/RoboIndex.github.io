import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async () => {
  const guides = await getCollection('guides');
  const data = guides.map((guide) => ({
    id: guide.id,
    ...guide.data,
    url: `/guides/${guide.id}/`,
  }));
  return new Response(JSON.stringify(data, null, 2), {
    headers: { 'Content-Type': 'application/json' },
  });
};

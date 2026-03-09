import { fetchPapers } from '@roboindex/shared';
import type { Paper } from '@roboindex/shared';

export async function searchPapers(args: {
  query?: string;
  tag?: string;
  venue?: string;
  year?: number;
  limit?: number;
}): Promise<Paper[]> {
  let papers = await fetchPapers();
  const q = args.query?.toLowerCase();

  if (q) {
    papers = papers.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.abstract?.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.authors?.some((a) => a.toLowerCase().includes(q)),
    );
  }
  if (args.tag) papers = papers.filter((p) => p.tags.includes(args.tag!));
  if (args.venue) papers = papers.filter((p) => p.venue.toLowerCase().includes(args.venue!.toLowerCase()));
  if (args.year) papers = papers.filter((p) => p.year === args.year);

  return papers.slice(0, args.limit ?? 10);
}

export async function getPaper(id: string): Promise<Paper | null> {
  const papers = await fetchPapers();
  return papers.find((p) => p.id === id) ?? null;
}

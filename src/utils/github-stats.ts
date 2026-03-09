export interface GitHubStats {
  stars: number;
  forks: number;
  lastCommit: string;
}

function extractOwnerRepo(repoUrl: string): string | null {
  const match = repoUrl.match(/github\.com\/([^/]+\/[^/]+)/);
  if (!match) return null;
  return match[1].replace(/\.git$/, '');
}

export async function fetchGitHubStats(repoUrl: string): Promise<GitHubStats | null> {
  const ownerRepo = extractOwnerRepo(repoUrl);
  if (!ownerRepo) return null;

  try {
    const res = await fetch(`https://api.github.com/repos/${ownerRepo}`, {
      headers: { Accept: 'application/vnd.github.v3+json' },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return {
      stars: data.stargazers_count ?? 0,
      forks: data.forks_count ?? 0,
      lastCommit: data.pushed_at ?? '',
    };
  } catch {
    return null;
  }
}

export async function fetchAllStats(
  tools: { id: string; data: { repo: string } }[],
): Promise<Map<string, GitHubStats>> {
  const map = new Map<string, GitHubStats>();
  const results = await Promise.allSettled(
    tools.map(async (tool) => {
      const stats = await fetchGitHubStats(tool.data.repo);
      if (stats) map.set(tool.id, stats);
    }),
  );
  return map;
}

export function formatNumber(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return String(n);
}

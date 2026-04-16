const BASE_URL = 'https://api.github.com';

export interface Repo {
  id: string;
  name: string;
  full_name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  owner: { login: string; avatar_url: string };
  updated_at: string;
  topics: string[];
  type: 'repo';
}

interface GitHubSearchResponse {
  total_count: number;
  incomplete_results: boolean;
  items: Omit<Repo, 'type'>[];
}

export async function fetchTrendingRepos(page: number = 1): Promise<Repo[]> {
  // Get repos created in the last 30 days sorted by stars
  const date = new Date();
  date.setDate(date.getDate() - 30);
  const since = date.toISOString().split('T')[0];
  const url = `${BASE_URL}/search/repositories?q=created:>${since}&sort=stars&order=desc&page=${page}&per_page=15`;

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.v3+json',
  };

  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  const data: GitHubSearchResponse = await res.json();
  return data.items.map(item => ({
    ...item,
    id: String(item.full_name),
    topics: item.topics ?? [],
    type: 'repo' as const,
  }));
}

export async function searchRepos(query: string, page: number = 1): Promise<Repo[]> {
  if (!query.trim()) return [];
  const url = `${BASE_URL}/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&page=${page}&per_page=15`;

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.v3+json',
  };

  const res = await fetch(url, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  const data: GitHubSearchResponse = await res.json();
  return data.items.map(item => ({
    ...item,
    id: String(item.full_name),
    topics: item.topics ?? [],
    type: 'repo' as const,
  }));
}

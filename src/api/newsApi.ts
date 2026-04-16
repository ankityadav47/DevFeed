// NEWS_API_KEY: Replace with your key from https://newsapi.org/register
// Using a fallback to a mock-friendly approach if key is not set
export const NEWS_API_KEY = 'd672d19c5c504feab144df72b563f3ae';
const BASE_URL = 'https://newsapi.org/v2';

export interface Article {
  id: string;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  author: string | null;
  source: { id: string | null; name: string };
  publishedAt: string;
  content: string | null;
  type: 'article';
}

interface NewsApiResponse {
  status: string;
  totalResults: number;
  articles: Omit<Article, 'id' | 'type'>[];
}

export async function fetchNews(query: string = 'developer', page: number = 1): Promise<Article[]> {
  const url = `${BASE_URL}/everything?q=${encodeURIComponent(query)}&page=${page}&pageSize=15&sortBy=publishedAt&apiKey=${NEWS_API_KEY}`;
  const res = await fetch(url);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `News API error: ${res.status}`);
  }
  const data: NewsApiResponse = await res.json();
  // Filter out articles with removed content
  return data.articles
    .filter(a => a.title && a.title !== '[Removed]')
    .map((a, i) => ({
      ...a,
      id: `${page}-${i}-${a.url}`,
      type: 'article' as const,
    }));
}

export async function searchNews(query: string, page: number = 1): Promise<Article[]> {
  if (!query.trim()) return [];
  return fetchNews(query, page);
}

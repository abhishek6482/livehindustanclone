import fs from 'node:fs/promises';
import path from 'node:path';

const USE_NEWS_API = false;
const NEWS_API_URL = 'https://newsapi.org/v2/top-headlines?country=in&language=hi';
const NEWS_API_KEY = process.env.NEWS_API_KEY;

export const REVALIDATE_SECONDS = 300; // 5 minutes

export async function fetchArticles() {
  if (USE_NEWS_API && NEWS_API_KEY) {
    const res = await fetch(`${NEWS_API_URL}&apiKey=${NEWS_API_KEY}`, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) throw new Error('Failed to fetch news');
    const data = await res.json();

    return (data.articles || []).map((a, index) => ({
      id: `${index + 1}`,
      slug: slugify(a.title || `article-${index}`),
      title: a.title || '',
      description: a.description || '',
      imageUrl: a.urlToImage || '/placeholder.jpg',
      author: a.author || 'NewsAPI',
      category: a.source?.name || 'समाचार',
      publishedAt: a.publishedAt || new Date().toISOString(),
      content: `<p>${a.content || ''}</p>`,
    }));
  }

  const filePath = path.join(process.cwd(), 'data', 'mock-articles.json');
  const raw = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(raw);
}

export async function fetchArticleBySlug(slug) {
  const articles = await fetchArticles();
  return articles.find(a => a.slug === slug) || null;
}

function slugify(input) {
  return input
    .toLowerCase()
    .replace(/[^\u0900-\u097F\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}
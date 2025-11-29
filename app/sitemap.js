import { fetchArticles } from './lib/api';

export default async function sitemap() {
  const baseUrl = 'https://example.com';
  const articles = await fetchArticles();

  const pages = ['', '/'].map(p => ({
    url: `${baseUrl}${p}`,
    lastModified: new Date().toISOString()
  }));

  const posts = articles.map(a => ({
    url: `${baseUrl}/news/${a.slug}`,
    lastModified: a.publishedAt
  }));

  return [...pages, ...posts];
}
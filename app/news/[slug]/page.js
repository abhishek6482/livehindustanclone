import { notFound } from 'next/navigation';
import Image from 'next/image';
import { fetchArticles, fetchArticleBySlug, REVALIDATE_SECONDS } from '../../lib/api';

export const revalidate = REVALIDATE_SECONDS;

export async function generateStaticParams() {
  const articles = await fetchArticles();
  return articles.map(a => ({ slug: a.slug }));
}

export async function generateMetadata({ params }) {
  const article = await fetchArticleBySlug(params.slug);
  if (!article) return {};

  const url = `https://example.com/news/${article.slug}`;
  return {
    title: article.title,
    description: article.description || article.title,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description || article.title,
      type: 'article',
      locale: 'hi_IN',
      url,
      images: [{ url: article.imageUrl, alt: article.title }]
    }
  };
}

export default async function ArticlePage({ params }) {
  const article = await fetchArticleBySlug(params.slug);
  if (!article) notFound();

  const jsonLd = getArticleJsonLd(article);

  return (
    <article style={{ marginTop: '1.5rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem', color: 'var(--text-light)' }}>
        <span style={{ fontWeight: 600 }}>{article.category || 'समाचार'}</span>
        <span>•</span>
        <time dateTime={article.publishedAt}>
          {new Date(article.publishedAt).toLocaleString('hi-IN', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}
        </time>
        {article.author && (
          <>
            <span>•</span>
            <span>By {article.author}</span>
          </>
        )}
      </div>

      <h1 style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{article.title}</h1>

      <div style={{ position: 'relative', width: '100%', height: '224px', marginTop: '1rem' }}>
        <Image
          src={article.imageUrl || '/placeholder.jpg'}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 900px"
          style={{ objectFit: 'cover', borderRadius: '8px' }}
          priority
        />
      </div>

      <div className="prose" style={{ marginTop: '1.5rem' }} dangerouslySetInnerHTML={{ __html: article.content }} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  );
}

function getArticleJsonLd(article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: article.title,
    description: article.description,
    image: [article.imageUrl],
    author: article.author
      ? { '@type': 'Person', name: article.author }
      : { '@type': 'Organization', name: 'News Desk' },
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://example.com/news/${article.slug}`
    },
    articleSection: article.category || 'समाचार',
    publisher: {
      '@type': 'Organization',
      name: 'LiveHindustan Clone',
      logo: { '@type': 'ImageObject', url: 'https://example.com/logo.png' }
    }
  };
}
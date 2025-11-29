import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/news-card.module.css';

export default function NewsCard({ article, priority }) {
  return (
    <article className={styles.card}>
      <Link href={`/news/${article.slug}`} className={styles.link}>
        <div className={styles.image}>
          <Image
            src={article.imageUrl || '/placeholder.jpg'}
            alt={article.title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            style={{ objectFit: 'cover' }}
            priority={priority}
          />
        </div>
        <div className={styles.content}>
          <h3 className={styles.title}>{article.title}</h3>
          <p className={styles.desc}>{article.description}</p>
          <div className={styles.meta}>
            <span>{article.category || 'समाचार'}</span>
            <time dateTime={article.publishedAt}>
              {new Date(article.publishedAt).toLocaleString('hi-IN', {
                hour: '2-digit',
                minute: '2-digit',
                day: '2-digit',
                month: 'short',
              })}
            </time>
          </div>
        </div>
      </Link>
    </article>
  );
}
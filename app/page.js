import SectionHeader from './components/SectionHeader';
import NewsCard from './components/NewsCard';
import { fetchArticles, REVALIDATE_SECONDS } from './lib/api';

export const revalidate = REVALIDATE_SECONDS;

export default async function HomePage() {
  const articles = await fetchArticles();

  const topStories = articles.slice(0, 3);
  const country = articles.filter(a => a.category === 'देश').slice(0, 6);
  const sports = articles.filter(a => a.category === 'खेल').slice(0, 6);
  const business = articles.filter(a => a.category === 'बिज़नेस').slice(0, 6);

  return (
    <>
      {/* Hero / Top stories */}
      <div className="grid-3" style={{ marginTop: '1.5rem' }}>
        {topStories.map((a, idx) => (
          <NewsCard key={a.id} article={a} priority={idx === 0} />
        ))}
      </div>

      {/* Country */}
      <section style={{ marginTop: '2.5rem' }}>
        <SectionHeader title="देश" id="देश" />
        <div className="grid-articles">
          {(country.length ? country : articles.slice(0, 6)).map(a => (
            <NewsCard key={a.id} article={a} />
          ))}
        </div>
      </section>

      {/* Sports */}
      <section style={{ marginTop: '2.5rem' }}>
        <SectionHeader title="खेल" id="खेल" />
        <div className="grid-articles">
          {(sports.length ? sports : articles.slice(0, 6)).map(a => (
            <NewsCard key={a.id} article={a} />
          ))}
        </div>
      </section>

      {/* Business */}
      <section style={{ marginTop: '2.5rem', marginBottom: '3rem' }}>
        <SectionHeader title="बिज़नेस" id="बिज़नेस" />
        <div className="grid-articles">
          {(business.length ? business : articles.slice(0, 6)).map(a => (
            <NewsCard key={a.id} article={a} />
          ))}
        </div>
      </section>
    </>
  );
}
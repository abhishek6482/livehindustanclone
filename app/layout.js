import './globals.css';
import Header from './components/Header';
import Footer from './components/Footer';

export const metadata = {
  metadataBase: new URL('https://example.com'),
  title: 'Hindi News Today | LiveHindustan Clone',
  description:
    'Top Hindi news stories: देश, बिज़नेस, खेल — fast, responsive, SEO-friendly Next.js front page clone.',
  openGraph: {
    title: 'Hindi News Today | LiveHindustan Clone',
    description:
      'Top Hindi news stories: देश, बिज़नेस, खेल — fast, responsive, SEO-friendly Next.js front page clone.',
    type: 'website',
    locale: 'hi_IN',
    url: 'https://example.com'
  },
  alternates: { canonical: 'https://example.com' },
  icons: { icon: '/favicon.ico' }
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi">
      <body>
        <Header />
        <main className="container">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
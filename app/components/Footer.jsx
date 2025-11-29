import styles from '../styles/footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>© {new Date().getFullYear()} LiveHindustan Front Page (Clone)</p>
        <p>Made with Next.js</p>
      </div>
    </footer>
  );
}
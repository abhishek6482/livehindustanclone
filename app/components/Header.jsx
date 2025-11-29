'use client';

import Link from 'next/link';
import styles from '../styles/header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Link href="/" className={styles.brand}>
          <span className={styles.accent} />
          <span className={styles.title}>Live Hindustan Clone</span>
        </Link>
        <nav className={styles.nav}>
          <Link href="/">होम</Link>
          <Link href="/#देश">देश</Link>
          <Link href="/#खेल">खेल</Link>
          <Link href="/#बिज़नेस">बिज़नेस</Link>
        </nav>
      </div>
    </header>
  );
}
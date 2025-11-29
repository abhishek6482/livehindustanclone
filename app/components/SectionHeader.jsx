import styles from '../styles/section-header.module.css';

export default function SectionHeader({ title, id }) {
  return (
    <div id={id} className={styles.wrap}>
      <span className={styles.bar} />
      <h2 className={styles.title}>{title}</h2>
    </div>
  );
}
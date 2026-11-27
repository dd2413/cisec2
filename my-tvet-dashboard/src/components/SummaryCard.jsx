import styles from '../Dashboard.module.css';

export default function SummaryCard({ title, value, subtitle }) {
  return (
    <div className={styles.card}>
      <p className={styles.cardTitle}>{title}</p>
      <p className={styles.cardValue}>{value}</p>
      {subtitle && <p className={styles.cardSubtitle}>{subtitle}</p>}
    </div>
  );
}

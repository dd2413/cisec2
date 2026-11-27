import styles from '../Dashboard.module.css';

export default function WorkshopStatusCard({ completedSessions, totalSessions }) {
  const pct = Math.round((completedSessions / totalSessions) * 100);

  return (
    <div className={styles.card}>
      <p className={styles.cardTitle}>Workshop Status</p>
      <p className={styles.cardValue}>
        {completedSessions} / {totalSessions}
      </p>
      <p className={styles.cardSubtitle}>{pct}% of sessions completed</p>
      <div className={styles.progressTrack}>
        <div className={styles.progressFill} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

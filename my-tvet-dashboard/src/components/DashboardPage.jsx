import { useState } from 'react';
import SummaryCard from './SummaryCard';
import WorkshopStatusCard from './WorkshopStatusCard';
import PreparationChecklist from './PreparationChecklist';
import styles from '../Dashboard.module.css';

const INITIAL_CHECKLIST = [
  { id: 1,  label: 'Send joining instructions to all registered students', done: true },
  { id: 2,  label: 'Confirm venue and room booking', done: true },
  { id: 3,  label: 'Upload exercise files and verify download links', done: true },
  { id: 4,  label: 'Provision sandbox environments for all students', done: false },
  { id: 5,  label: 'Print handouts (48 copies + 10% buffer)', done: false },
  { id: 6,  label: 'Test full exercise flow end-to-end', done: false },
  { id: 7,  label: 'Brief facilitators and assign student groups', done: false },
  { id: 8,  label: 'Prepare feedback survey link', done: false },
];

export default function DashboardPage() {
  const [checklist, setChecklist] = useState(INITIAL_CHECKLIST);

  function handleToggle(id) {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.heading}>MY TVET Dashboard</h1>
        <p className={styles.subheading}>Student Workshop Management Overview</p>
      </header>

      <div className={styles.cardsRow}>
        <SummaryCard
          title="Students Registered"
          value="48"
          subtitle="35 confirmed attendance"
        />
        <SummaryCard
          title="Tasks Remaining"
          value="5 / 12"
          subtitle="5 tasks still open"
        />
        <WorkshopStatusCard completedSessions={2} totalSessions={5} />
      </div>

      <PreparationChecklist items={checklist} onToggle={handleToggle} />
    </div>
  );
}

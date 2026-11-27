import styles from '../Dashboard.module.css';

export default function PreparationChecklist({ items, onToggle }) {
  return (
    <div className={styles.checklist}>
      <h2 className={styles.checklistHeading}>Preparation Checklist</h2>
      <ul className={styles.checklistList}>
        {items.map((item) => (
          <li key={item.id} className={styles.checklistItem}>
            <label className={item.done ? styles.checklistLabelDone : styles.checklistLabel}>
              <input
                type="checkbox"
                checked={item.done}
                onChange={() => onToggle(item.id)}
                className={styles.checklistCheckbox}
              />
              {item.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

import styles from './style.module.css';

export function StatusRow({ label, value }) {
  return (
    <div className={styles.statusRow}>
      <strong>{label}</strong>
      <span>{value}</span>
    </div>
  );
}

export function StatusRow({ label, value }) {
  return (
    <div className="status-row">
      <strong>{label}</strong>
      <span>{value}</span>
    </div>
  );
}

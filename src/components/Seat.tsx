// status: "free" | "taken" | "selected"
export default function Seat({ id, status, onClick }) {
  return (
    <button
      className={`seat ${status}`}
      disabled={status === 'taken'}
      aria-label={`Sæti ${id}`}
      aria-pressed={status === 'selected'}
      title={id}
      onClick={() => onClick(id)}
    />
  );
}

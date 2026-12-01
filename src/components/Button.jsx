export default function Button({ label, variant = 'primary', disabled = false, onClick, type = 'button' }) {
  return (
    <div className="c" data-c="Button">
      <button type={type} className={`btn ${variant}`} disabled={disabled} onClick={onClick}>
        {label}
      </button>
    </div>
  );
}

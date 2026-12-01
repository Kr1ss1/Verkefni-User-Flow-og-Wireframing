export default function FormInput({ label, name, type = 'text', placeholder, value, error, onChange }) {
  return (
    <div className="c" data-c="FormInput">
      <label className="field">
        <span className="lbl">{label}</span>
        <input
          className={`input ${error ? 'invalid' : ''}`}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          aria-invalid={!!error}
        />
        {error && <span className="error">{error}</span>}
      </label>
    </div>
  );
}

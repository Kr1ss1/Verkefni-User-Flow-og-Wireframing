import type { ChangeEventHandler } from 'react';

interface FormInputProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value: string;
  error?: string;
  onChange: ChangeEventHandler<HTMLInputElement>;
}

export default function FormInput({ label, name, type = 'text', placeholder, value, error, onChange }: FormInputProps) {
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

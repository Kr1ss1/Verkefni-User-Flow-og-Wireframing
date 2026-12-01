interface ButtonProps {
  label: string;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
}

export default function Button({ label, variant = 'primary', disabled = false, onClick, type = 'button' }: ButtonProps) {
  return (
    <div className="c" data-c="Button">
      <button type={type} className={`btn ${variant}`} disabled={disabled} onClick={onClick}>
        {label}
      </button>
    </div>
  );
}

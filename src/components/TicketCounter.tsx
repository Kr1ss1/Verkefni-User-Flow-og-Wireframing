interface TicketCounterProps {
  value: number;
  min?: number;
  max?: number;
  onChange: (value: number) => void;
}

export default function TicketCounter({ value, min = 1, max = 10, onChange }: TicketCounterProps) {
  return (
    <div className="c" data-c="TicketCounter">
      <div className="row between">
        <span className="lbl">Fjöldi miða</span>
        <span className="row">
          <button className="icon" aria-label="Fækka" disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
          <b aria-live="polite">{value}</b>
          <button className="icon" aria-label="Fjölga" disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
        </span>
      </div>
    </div>
  );
}

import type { DateOption } from '../data';

interface DateSelectorProps {
  dates: DateOption[];
  selectedDate: number;
  onSelect: (id: number) => void;
}

export default function DateSelector({ dates, selectedDate, onSelect }: DateSelectorProps) {
  return (
    <div className="c" data-c="DateSelector">
      <div className="row wrap">
        {dates.map((date) => (
          <button
            key={date.id}
            className={`chip ${date.id === selectedDate ? 'on' : ''}`}
            onClick={() => onSelect(date.id)}
          >
            {date.label}
          </button>
        ))}
      </div>
    </div>
  );
}

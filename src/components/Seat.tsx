export type SeatStatus = 'free' | 'taken' | 'selected';

interface SeatProps {
  id: string;
  status: SeatStatus;
  onClick: (id: string) => void;
}

export default function Seat({ id, status, onClick }: SeatProps) {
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

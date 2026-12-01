// size="sm": lítill tími á MovieCard · size="lg": heil lína með sal og sniði
interface ShowtimeButtonProps {
  time: string;
  hall: string;
  format: string;
  size?: 'sm' | 'lg';
  onClick: () => void;
}

export default function ShowtimeButton({ time, hall, format, size = 'sm', onClick }: ShowtimeButtonProps) {
  if (size === 'lg') {
    return (
      <div className="c" data-c="ShowtimeButton">
        <button className="showtime lg" onClick={onClick}>
          <b>{time}</b>
          <span className="small">{hall} · {format}</span>
          <span className="chip">Velja ›</span>
        </button>
      </div>
    );
  }
  return (
    <span className="c inline" data-c="ShowtimeButton">
      <button className="showtime" onClick={onClick} title={`${hall} · ${format}`}>{time}</button>
    </span>
  );
}

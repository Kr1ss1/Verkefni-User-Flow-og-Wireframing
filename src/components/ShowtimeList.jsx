import { useNavigate } from 'react-router-dom';
import ShowtimeButton from './ShowtimeButton.jsx';

export default function ShowtimeList({ showtimes, date }) {
  const navigate = useNavigate();
  return (
    <section className="c" data-c="ShowtimeList">
      <div className="lbl">Sýningar · {date.long}</div>
      {showtimes.length === 0 && <div className="small">Engar sýningar þennan dag.</div>}
      {showtimes.map((s) => (
        <ShowtimeButton
          key={s.id}
          time={s.time}
          hall={s.hall}
          format={s.format}
          size="lg"
          onClick={() => navigate(`/kaupa/${s.id}/saeti`)}
        />
      ))}
    </section>
  );
}

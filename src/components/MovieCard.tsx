import { Link, useNavigate } from 'react-router-dom';
import ShowtimeButton from './ShowtimeButton';
import type { Movie, Showtime } from '../data';

interface MovieCardProps {
  movie: Movie;
  showtimes: Showtime[];
}

// Flýtileið: sýningartími á spjaldinu fer beint í sætaval
export default function MovieCard({ movie, showtimes }: MovieCardProps) {
  const navigate = useNavigate();
  return (
    <article className="c" data-c="MovieCard">
      <div className="row" style={{ alignItems: 'flex-start' }}>
        <Link to={`/mynd/${movie.id}`} className="img x" style={{ width: 60, height: 84 }} aria-label={movie.title} />
        <div style={{ flex: 1 }}>
          <Link to={`/mynd/${movie.id}`} className="lbl">{movie.title}</Link>
          <div className="small">{movie.duration} · {movie.rating}</div>
          <div className="row wrap" style={{ gap: 0 }}>
            {showtimes.map((s) => (
              <ShowtimeButton
                key={s.id}
                time={s.time}
                hall={s.hall}
                format={s.format}
                size="sm"
                onClick={() => navigate(`/kaupa/${s.id}/saeti`)}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

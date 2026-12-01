import type { Movie } from '../data';

interface MovieDetailsProps {
  movie: Movie;
}

export default function MovieDetails({ movie }: MovieDetailsProps) {
  return (
    <section className="c" data-c="MovieDetails">
      <div className="img" style={{ height: 130, fontSize: 28, color: '#666' }}>▶</div>
      <div className="small center">Stikla (trailer)</div>
      <div className="title">{movie.title}</div>
      <div className="row wrap">
        <span className="chip">{movie.rating}</span>
        <span className="chip">{movie.duration}</span>
        <span className="chip">{movie.genre}</span>
      </div>
      <p className="small">{movie.description}</p>
    </section>
  );
}

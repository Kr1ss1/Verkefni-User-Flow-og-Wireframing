import { useState } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import MovieDetails from '../components/MovieDetails';
import DateSelector from '../components/DateSelector';
import ShowtimeList from '../components/ShowtimeList';
import { dates, getMovie, getShowtimes } from '../data';

// Skref 2 · Kvikmynd & sýningartímar  /mynd/:id
export default function MoviePage() {
  const { id } = useParams();
  const [dateId, setDateId] = useState(0);
  const movie = getMovie(id);
  if (!movie) return <Navigate to="/" replace />;

  return (
    <>
      <MovieDetails movie={movie} />
      <DateSelector dates={dates} selectedDate={dateId} onSelect={setDateId} />
      <ShowtimeList showtimes={getShowtimes(movie.id, dateId)} date={dates[dateId]} />
    </>
  );
}

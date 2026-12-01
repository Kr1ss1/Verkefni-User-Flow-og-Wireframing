import { useState } from 'react';
import HeroSection from '../components/HeroSection';
import DateSelector from '../components/DateSelector';
import MovieCard from '../components/MovieCard';
import { dates, movies, getShowtimes } from '../data';

// Skref 1 · Forsíða  /
export default function HomePage() {
  const [dateId, setDateId] = useState(0);
  const featured = movies[0];

  return (
    <>
      <HeroSection
        title={featured.title}
        image="Stór mynd / plakat"
        ctaText="Kaupa miða"
        ctaLink={`/mynd/${featured.id}`}
      />
      <DateSelector dates={dates} selectedDate={dateId} onSelect={setDateId} />
      <div className="h">Í sýningu</div>
      {movies.map((movie) => (
        <MovieCard key={movie.id} movie={movie} showtimes={getShowtimes(movie.id, dateId)} />
      ))}
    </>
  );
}

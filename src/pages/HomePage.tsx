import { useState } from 'react';
import HeroSection from '../components/HeroSection.jsx';
import DateSelector from '../components/DateSelector.jsx';
import MovieCard from '../components/MovieCard.jsx';
import { dates, movies, getShowtimes } from '../data.js';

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

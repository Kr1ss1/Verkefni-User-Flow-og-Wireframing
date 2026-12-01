import { useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import BookingSteps from '../components/BookingSteps.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import TicketCounter from '../components/TicketCounter.jsx';
import SeatMap from '../components/SeatMap.jsx';
import Button from '../components/Button.jsx';
import { bookingSteps, dates, formatPrice, getMovie, getShowtime, getTakenSeats, hallLayout } from '../data.js';

// Skref 3 · Velja sæti  /kaupa/:showId/saeti
export default function SeatSelectionPage({ booking, onContinue }) {
  const { showId } = useParams();
  const navigate = useNavigate();
  const showtime = getShowtime(showId);
  const previous = booking?.showId === showId ? booking.seats : [];
  const [count, setCount] = useState(Math.max(previous.length, 2));
  const [selected, setSelected] = useState(previous);
  const takenSeats = useMemo(() => getTakenSeats(showId), [showId]);

  if (!showtime) return <Navigate to="/" replace />;
  const movie = getMovie(showtime.movieId);

  const changeCount = (n) => {
    setCount(n);
    setSelected((s) => s.slice(0, n));
  };

  const toggleSeat = (id) => {
    setSelected((s) => {
      if (s.includes(id)) return s.filter((x) => x !== id);
      if (s.length >= count) return [...s.slice(1), id]; // fullt: elsta valið víkur
      return [...s, id];
    });
  };

  const ready = selected.length === count;

  return (
    <>
      <BookingSteps steps={bookingSteps} currentStep={1} />
      <OrderSummary movie={movie} showtime={showtime} date={dates[showtime.dateId]} compact />
      <TicketCounter value={count} min={1} max={8} onChange={changeCount} />
      <SeatMap layout={hallLayout} takenSeats={takenSeats} selectedSeats={selected} onToggleSeat={toggleSeat} />
      <div className="sticky">
        <div className="row between">
          <span className="lbl">{selected.length ? `Sæti ${selected.join(', ')}` : `Veldu ${count} sæti`}</span>
          <span className="lbl">{formatPrice(count * showtime.price)}</span>
        </div>
        <Button
          label={ready ? 'Halda áfram' : `Veldu ${count - selected.length} sæti í viðbót`}
          disabled={!ready}
          onClick={() => {
            onContinue({ showId, seats: selected });
            navigate(`/kaupa/${showId}/greidsla`);
          }}
        />
      </div>
    </>
  );
}

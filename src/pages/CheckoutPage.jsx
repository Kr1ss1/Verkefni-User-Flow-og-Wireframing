import { Navigate, useNavigate, useParams } from 'react-router-dom';
import BookingSteps from '../components/BookingSteps.jsx';
import OrderSummary from '../components/OrderSummary.jsx';
import CheckoutForm from '../components/CheckoutForm.jsx';
import { bookingSteps, dates, getMovie, getShowtime } from '../data.js';

// Skref 4 · Greiðsla  /kaupa/:showId/greidsla
export default function CheckoutPage({ booking, onPaid }) {
  const { showId } = useParams();
  const navigate = useNavigate();
  const showtime = getShowtime(showId);

  // Engin sæti valin fyrir þessa sýningu → aftur í sætaval
  if (!showtime || booking?.showId !== showId) return <Navigate to={`/kaupa/${showId}/saeti`} replace />;

  const movie = getMovie(showtime.movieId);
  const date = dates[showtime.dateId];
  const total = booking.seats.length * showtime.price;

  const pay = (customer) => {
    onPaid({
      code: Math.random().toString(36).slice(2, 8).toUpperCase(),
      movie, date, showtime,
      seats: booking.seats,
      email: customer.email,
    });
    navigate('/kaupa/stadfesting');
  };

  return (
    <>
      <BookingSteps steps={bookingSteps} currentStep={2} />
      <OrderSummary movie={movie} showtime={showtime} date={date} seats={booking.seats} total={total} />
      <CheckoutForm total={total} onSubmit={pay} />
    </>
  );
}

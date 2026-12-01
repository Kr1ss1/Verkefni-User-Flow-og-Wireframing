import { Navigate, useNavigate, useParams } from 'react-router-dom';
import BookingSteps from '../components/BookingSteps';
import OrderSummary from '../components/OrderSummary';
import CheckoutForm, { type CustomerValues } from '../components/CheckoutForm';
import { bookingSteps, dates, getMovie, getShowtime, type Booking, type Ticket } from '../data';

interface CheckoutPageProps {
  booking: Booking | null;
  onPaid: (ticket: Ticket) => void;
}

// Skref 4 · Greiðsla  /kaupa/:showId/greidsla
export default function CheckoutPage({ booking, onPaid }: CheckoutPageProps) {
  const { showId = '' } = useParams();
  const navigate = useNavigate();
  const showtime = getShowtime(showId);

  // Engin sæti valin fyrir þessa sýningu → aftur í sætaval
  if (!showtime || booking?.showId !== showId) return <Navigate to={`/kaupa/${showId}/saeti`} replace />;

  const movie = getMovie(showtime.movieId);
  if (!movie) return <Navigate to="/" replace />;
  const date = dates[showtime.dateId];
  const total = booking.seats.length * showtime.price;

  const pay = (customer: CustomerValues) => {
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

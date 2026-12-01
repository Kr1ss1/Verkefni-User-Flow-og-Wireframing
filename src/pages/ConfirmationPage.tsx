import { Navigate, useNavigate } from 'react-router-dom';
import BookingSteps from '../components/BookingSteps';
import TicketCard from '../components/TicketCard';
import Button from '../components/Button';
import { bookingSteps, type Ticket } from '../data';

interface ConfirmationPageProps {
  ticket: Ticket | null;
}

// Skref 5 · Staðfesting  /kaupa/stadfesting
export default function ConfirmationPage({ ticket }: ConfirmationPageProps) {
  const navigate = useNavigate();
  if (!ticket) return <Navigate to="/" replace />;

  return (
    <>
      <BookingSteps steps={bookingSteps} currentStep={3} />
      <div className="check">✓</div>
      <div className="center">
        <b>Takk fyrir! Miðarnir eru klárir.</b>
        <div className="small">Afrit sent á {ticket.email}</div>
      </div>
      <TicketCard ticket={ticket} />
      <Button label="Vista miða í síma" onClick={() => alert('Wireframe: miði vistaður')} />
      <Button label="Til baka á forsíðu" variant="secondary" onClick={() => navigate('/')} />
    </>
  );
}

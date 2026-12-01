import type { Ticket } from '../data';

interface TicketCardProps {
  ticket: Ticket;
}

export default function TicketCard({ ticket }: TicketCardProps) {
  return (
    <div className="c" data-c="TicketCard">
      <div className="img x qr" aria-label="QR kóði" />
      <div className="small center">QR kóði – sýndur við inngang · #{ticket.code}</div>
      <div className="lbl center">{ticket.movie.title}</div>
      <div className="small center">
        {ticket.date.long} · {ticket.showtime.time} · {ticket.showtime.hall} · {ticket.seats.join(', ')}
      </div>
    </div>
  );
}

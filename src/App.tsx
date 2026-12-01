import { useState } from 'react';
import type { Booking, Ticket } from './data';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MoviePage from './pages/MoviePage';
import SeatSelectionPage from './pages/SeatSelectionPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';

export default function App() {
  const [showComponents, setShowComponents] = useState(true);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const { pathname } = useLocation();

  // Sætaval og greiðsla: einfaldari Header og enginn Footer
  const inCheckout = pathname.startsWith('/kaupa/') && pathname !== '/kaupa/stadfesting';

  return (
    <div className={showComponents ? 'show-c' : ''}>
      <label className="toolbar">
        <input type="checkbox" checked={showComponents} onChange={(e) => setShowComponents(e.target.checked)} />
        Sýna React component-merkingar
      </label>
      <div className="phone">
        <Header variant={inCheckout ? 'checkout' : 'default'} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/mynd/:id" element={<MoviePage />} />
            <Route path="/kaupa/:showId/saeti" element={<SeatSelectionPage booking={booking} onContinue={setBooking} />} />
            <Route path="/kaupa/:showId/greidsla" element={<CheckoutPage booking={booking} onPaid={setTicket} />} />
            <Route path="/kaupa/stadfesting" element={<ConfirmationPage ticket={ticket} />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        {!inCheckout && <Footer />}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import HomePage from './pages/HomePage.jsx';
import MoviePage from './pages/MoviePage.jsx';
import SeatSelectionPage from './pages/SeatSelectionPage.jsx';
import CheckoutPage from './pages/CheckoutPage.jsx';
import ConfirmationPage from './pages/ConfirmationPage.jsx';

export default function App() {
  const [showComponents, setShowComponents] = useState(true);
  const [booking, setBooking] = useState(null); // { showId, seats }
  const [ticket, setTicket] = useState(null);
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

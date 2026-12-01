import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navigation from './Navigation.jsx';

const links = [
  { to: '/', label: 'Í sýningu' },
  { to: '/', label: 'Væntanlegt' },
  { to: '/', label: 'Bíóhús' },
  { to: '/', label: 'Mínir miðar' },
];

// variant="default": ☰ valmynd + leit · variant="checkout": ‹ til baka + ✕ hætta við
export default function Header({ variant = 'default' }) {
  const [navOpen, setNavOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <header className="c" data-c="Header">
      <div className="row between">
        {variant === 'checkout' ? (
          <button className="icon" aria-label="Til baka" onClick={() => navigate(-1)}>‹</button>
        ) : (
          <button className="icon" aria-label="Valmynd" onClick={() => setNavOpen(true)}>☰</button>
        )}
        <Link to="/" className="logo">BÍÓ</Link>
        {variant === 'checkout' ? (
          <button className="icon" aria-label="Hætta við" onClick={() => navigate('/')}>✕</button>
        ) : (
          <button className="icon" aria-label="Leita">⌕</button>
        )}
      </div>
      <Navigation links={links} isOpen={navOpen} onClose={() => setNavOpen(false)} />
    </header>
  );
}

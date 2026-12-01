import { Link } from 'react-router-dom';

export default function Navigation({ links, isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <nav className="nav" onClick={onClose}>
      <ul className="c" data-c="Navigation" onClick={(e) => e.stopPropagation()}>
        <li className="row between">
          <b>Valmynd</b>
          <button className="icon" aria-label="Loka" onClick={onClose}>✕</button>
        </li>
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} onClick={onClose}>{link.label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

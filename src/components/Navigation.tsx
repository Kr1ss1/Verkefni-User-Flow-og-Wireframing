import { Link } from 'react-router-dom';

export interface NavLink {
  to: string;
  label: string;
}

interface NavigationProps {
  links: NavLink[];
  isOpen: boolean;
  onClose: () => void;
}

export default function Navigation({ links, isOpen, onClose }: NavigationProps) {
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

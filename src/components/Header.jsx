import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="header">
      <div className="header-inner">
        <Link to="/" className="logo">
          <span className="logo-icon">✦</span>
          <span className="logo-text">
            The Monarch<span className="logo-sub"> Saloon</span>
          </span>
        </Link>

        <nav className={`nav ${menuOpen ? 'nav--open' : ''}`}>
          <Link
            to="/"
            className={`nav-link ${pathname === '/' ? 'nav-link--active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            to="/book"
            className={`nav-link ${pathname === '/book' ? 'nav-link--active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Book
          </Link>
          <Link
            to="/my-bookings"
            className={`nav-link ${pathname === '/my-bookings' ? 'nav-link--active' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            My Bookings
          </Link>
          <Link to="/book" className="btn-book" onClick={() => setMenuOpen(false)}>
            Reserve Slot
          </Link>
        </nav>

        <button
          className={`menu-toggle ${menuOpen ? 'menu-toggle--open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
}

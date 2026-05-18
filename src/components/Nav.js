import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Nav.css';

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '#about', label: 'About' },
    { path: '#menu', label: 'Menu' },
    { path: '/booking', label: 'Reservations' },
    { path: '#order', label: 'Order Online' },
    { path: '#login', label: 'Login' },
  ];

  return (
    <header className="nav-header">
      <nav className="nav-container">
        <Link to="/" className="nav-logo">
          <div className="logo-text">
            <span className="logo-main">Little</span>
            <span className="logo-sub">Lemon</span>
          </div>
          <div className="logo-icon">🍋</div>
        </Link>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navLinks.map(({ path, label }) => (
            <li key={label}>
              <Link
                to={path}
                className={`nav-link ${location.pathname === path ? 'active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Nav;

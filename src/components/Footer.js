import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-text">🍋 Little Lemon</span>
          </div>
          <p className="footer-tagline">Mediterranean flavors in the heart of Chicago.</p>
        </div>

        <div className="footer-links">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="#about">About</Link></li>
            <li><Link to="#menu">Menu</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><Link to="#order">Order Online</Link></li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Contact</h4>
          <ul>
            <li>📍 123 Lemon Street, Chicago, IL</li>
            <li>📞 (312) 555-0192</li>
            <li>✉️ hello@littlelemon.com</li>
            <li>🕐 Mon–Sun: 5:00 PM – 10:00 PM</li>
          </ul>
        </div>

        <div className="footer-links">
          <h4>Follow Us</h4>
          <ul>
            <li>Instagram</li>
            <li>Facebook</li>
            <li>Twitter</li>
            <li>Yelp</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

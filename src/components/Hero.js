import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" aria-label="Hero section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">Little Lemon</h1>
          <h2 className="hero-subtitle">Chicago</h2>
          <p className="hero-description">
            We are a family-owned Mediterranean restaurant, focused on traditional
            recipes served with a modern twist. Come taste our authentic flavors
            in a warm, welcoming atmosphere.
          </p>
          <Link to="/booking" className="hero-cta">
            Reserve a Table
          </Link>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-image-bg"></div>
          <div className="hero-image-card">
            <span className="hero-emoji" role="img" aria-label="Mediterranean food">🥗</span>
            <div className="hero-badge">
              <span>Est. 2001</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;

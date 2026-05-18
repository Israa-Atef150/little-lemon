import React from 'react';
import './About.css';

function About() {
  return (
    <section className="about" id="about" aria-label="About Little Lemon">
      <div className="about-container">
        <div className="about-content">
          <h2 className="about-title">Little Lemon</h2>
          <h3 className="about-subtitle">Chicago</h3>
          <p className="about-text">
            Founded in 2001 by cousins Mario and Adrian, Little Lemon started as a small
            corner bistro with a dream of bringing the flavors of the Mediterranean to the
            heart of Chicago. Inspired by their grandmother's recipes from a small coastal
            village in Greece, they set out to create a place where every guest feels at home.
          </p>
          <p className="about-text">
            Over two decades later, we've grown into a beloved Chicago institution — but
            we've never lost sight of what makes us special: honest food, fresh ingredients,
            and warm hospitality. Every dish is made with love and respect for the traditions
            that inspired us.
          </p>
        </div>
        <div className="about-images">
          <div className="about-img about-img-1">
            <span role="img" aria-label="Chefs cooking">👨‍🍳</span>
            <p>Mario & Adrian</p>
          </div>
          <div className="about-img about-img-2">
            <span role="img" aria-label="Restaurant interior">🏛️</span>
            <p>Our Kitchen</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;

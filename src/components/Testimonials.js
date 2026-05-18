import React from 'react';
import './Testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Maria G.',
    rating: 5,
    text: 'The Greek salad was absolutely divine! Fresh ingredients, perfect seasoning. We\'ll definitely be coming back.',
    initials: 'MG',
  },
  {
    id: 2,
    name: 'James T.',
    rating: 5,
    text: 'Best Mediterranean food in Chicago, hands down. The lemon dessert is a must-try. Warm and welcoming atmosphere.',
    initials: 'JT',
  },
  {
    id: 3,
    name: 'Priya S.',
    rating: 5,
    text: 'We celebrated our anniversary here and it was perfect. The staff is incredibly attentive and the food is outstanding.',
    initials: 'PS',
  },
  {
    id: 4,
    name: 'Carlos M.',
    rating: 4,
    text: 'Authentic flavors with a modern twist. The bruschetta is phenomenal. Great service and a cozy atmosphere.',
    initials: 'CM',
  },
];

function StarRating({ count }) {
  return (
    <div className="stars" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={i < count ? 'star filled' : 'star'} aria-hidden="true">★</span>
      ))}
    </div>
  );
}

function Testimonials() {
  return (
    <section className="testimonials" aria-label="Customer Testimonials">
      <div className="testimonials-container">
        <h2 className="testimonials-title">What Our Customers Say</h2>
        <p className="testimonials-subtitle">Real experiences from our beloved guests</p>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <article key={t.id} className="testimonial-card" aria-label={`Review by ${t.name}`}>
              <StarRating count={t.rating} />
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-avatar" aria-hidden="true">{t.initials}</div>
                <span className="author-name">{t.name}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;

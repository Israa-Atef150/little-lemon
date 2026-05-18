import React from 'react';
import './Specials.css';

const specials = [
  {
    id: 1,
    name: 'Greek Salad',
    price: '$12.99',
    description: 'The famous Greek salad of crispy lettuce, peppers, olives and our Chicago-style feta cheese, garnished with crunchy garlic and rosemary croutons.',
    emoji: '🥗',
    tag: 'Vegetarian',
  },
  {
    id: 2,
    name: 'Bruchetta',
    price: '$5.99',
    description: 'Our Bruschetta is made from grilled bread that has been smeared with garlic and seasoned with salt and olive oil.',
    emoji: '🍞',
    tag: 'Vegan',
  },
  {
    id: 3,
    name: 'Lemon Dessert',
    price: '$5.00',
    description: 'This comes straight from a recipe my grandma created. Refreshing and light, full of lemon zest and creamy filling.',
    emoji: '🍋',
    tag: 'Chef\'s Special',
  },
];

function Specials() {
  return (
    <section className="specials" id="menu" aria-label="Weekly Specials">
      <div className="specials-container">
        <div className="specials-header">
          <div>
            <h2 className="specials-title">This Week's Specials!</h2>
            <p className="specials-subtitle">Hand-crafted with the freshest ingredients</p>
          </div>
          <button className="online-menu-btn">Online Menu</button>
        </div>
        <div className="specials-grid">
          {specials.map((item) => (
            <article key={item.id} className="special-card" aria-label={item.name}>
              <div className="card-image">
                <span className="card-emoji" role="img" aria-label={item.name}>{item.emoji}</span>
                <span className="card-tag">{item.tag}</span>
              </div>
              <div className="card-body">
                <div className="card-header-row">
                  <h3 className="card-name">{item.name}</h3>
                  <span className="card-price">{item.price}</span>
                </div>
                <p className="card-description">{item.description}</p>
                <button className="card-cta">Order a delivery 🛵</button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Specials;

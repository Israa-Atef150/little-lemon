import React, { useReducer } from 'react';
import { useNavigate } from 'react-router-dom';
import BookingForm, { initializeTimes, updateTimes } from '../components/BookingForm';
import './BookingPage.css';

function BookingPage() {
  const [availableTimes, dispatch] = useReducer(updateTimes, initializeTimes());
  const navigate = useNavigate();

  const submitForm = (formData) => {
    // In a real app, this would call an API
    console.log('Booking submitted:', formData);
    navigate('/confirmed', { state: { booking: formData } });
  };

  return (
    <div className="booking-page">
      <div className="booking-page-hero">
        <div className="booking-page-hero-inner">
          <h1>Reserve a Table</h1>
          <p>Book your dining experience at Little Lemon</p>
        </div>
      </div>
      <div className="booking-page-container">
        <div className="booking-page-info">
          <div className="info-card">
            <span className="info-icon">📍</span>
            <div>
              <h4>Location</h4>
              <p>123 Lemon Street, Chicago, IL 60601</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon">🕐</span>
            <div>
              <h4>Hours</h4>
              <p>Monday–Sunday: 5:00 PM – 10:00 PM</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon">📞</span>
            <div>
              <h4>Phone</h4>
              <p>(312) 555-0192</p>
            </div>
          </div>
          <div className="info-card">
            <span className="info-icon">👥</span>
            <div>
              <h4>Group Size</h4>
              <p>We accommodate 1–10 guests per reservation. For larger groups, please call us.</p>
            </div>
          </div>
        </div>
        <div className="booking-form-wrapper">
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
            onSubmit={submitForm}
          />
        </div>
      </div>
    </div>
  );
}

export default BookingPage;

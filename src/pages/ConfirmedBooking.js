import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './ConfirmedBooking.css';

function ConfirmedBooking() {
  const location = useLocation();
  const booking = location.state?.booking;

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const confirmationNumber = `LL-${Date.now().toString().slice(-6)}`;

  return (
    <div className="confirmed-page">
      <div className="confirmed-card">
        <div className="confirmed-icon" aria-hidden="true">✅</div>
        <h1 className="confirmed-title">Booking Confirmed!</h1>
        <p className="confirmed-subtitle">
          Thank you{booking?.firstName ? `, ${booking.firstName}` : ''}! Your table has been reserved at Little Lemon.
        </p>
        <div className="confirmed-ref">
          Confirmation # <strong>{confirmationNumber}</strong>
        </div>

        {booking && (
          <div className="confirmed-details">
            <h3>Reservation Summary</h3>
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-icon">📅</span>
                <div>
                  <span className="detail-label">Date</span>
                  <span className="detail-value">{formatDate(booking.date)}</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">🕐</span>
                <div>
                  <span className="detail-label">Time</span>
                  <span className="detail-value">{booking.time}</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">👥</span>
                <div>
                  <span className="detail-label">Guests</span>
                  <span className="detail-value">{booking.guests} {Number(booking.guests) === 1 ? 'Guest' : 'Guests'}</span>
                </div>
              </div>
              <div className="detail-item">
                <span className="detail-icon">🪑</span>
                <div>
                  <span className="detail-label">Seating</span>
                  <span className="detail-value" style={{ textTransform: 'capitalize' }}>{booking.seating}</span>
                </div>
              </div>
              {booking.occasion && (
                <div className="detail-item">
                  <span className="detail-icon">🎉</span>
                  <div>
                    <span className="detail-label">Occasion</span>
                    <span className="detail-value" style={{ textTransform: 'capitalize' }}>{booking.occasion}</span>
                  </div>
                </div>
              )}
              <div className="detail-item">
                <span className="detail-icon">✉️</span>
                <div>
                  <span className="detail-label">Confirmation sent to</span>
                  <span className="detail-value">{booking.email}</span>
                </div>
              </div>
            </div>

            {booking.specialRequests && (
              <div className="special-requests-note">
                <strong>Special Requests:</strong> {booking.specialRequests}
              </div>
            )}
          </div>
        )}

        <p className="confirmed-note">
          A confirmation email has been sent to your inbox. If you need to cancel or modify your reservation, please call us at <strong>(312) 555-0192</strong>.
        </p>

        <div className="confirmed-actions">
          <Link to="/" className="btn-home">Return to Home</Link>
          <Link to="/booking" className="btn-new">Make Another Booking</Link>
        </div>
      </div>
    </div>
  );
}

export default ConfirmedBooking;

import React, { useState, useEffect } from 'react';
import './BookingForm.css';

export function initializeTimes() {
  return [
    '17:00', '17:30', '18:00', '18:30', '19:00',
    '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'
  ];
}

export function updateTimes(state, action) {
  switch (action.type) {
    case 'UPDATE_DATE':
      // Simulate dynamic time fetching based on date
      const day = new Date(action.payload).getDay();
      if (day === 5 || day === 6) {
        // Weekend - fewer available times
        return ['18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'];
      }
      return initializeTimes();
    default:
      return state;
  }
}

function BookingForm({ availableTimes, dispatch, onSubmit }) {
  const today = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    date: today,
    time: availableTimes[0] || '',
    guests: 2,
    occasion: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    seating: 'indoor',
    specialRequests: '',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (formData.date) {
      dispatch({ type: 'UPDATE_DATE', payload: formData.date });
    }
  }, [formData.date, dispatch]);

  const validate = (data) => {
    const errs = {};
    if (!data.firstName.trim()) errs.firstName = 'First name is required.';
    if (!data.lastName.trim()) errs.lastName = 'Last name is required.';
    if (!data.email.trim()) {
      errs.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!data.phone.trim()) {
      errs.phone = 'Phone number is required.';
    } else if (!/^\+?[\d\s\-()]{7,15}$/.test(data.phone)) {
      errs.phone = 'Please enter a valid phone number.';
    }
    if (!data.date) errs.date = 'Please select a date.';
    if (!data.time) errs.time = 'Please select a time.';
    if (!data.guests || data.guests < 1 || data.guests > 10) {
      errs.guests = 'Number of guests must be between 1 and 10.';
    }
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const errs = validate({ ...formData, [name]: value });
      setErrors((prev) => ({ ...prev, [name]: errs[name] }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const errs = validate(formData);
    setErrors((prev) => ({ ...prev, [name]: errs[name] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = Object.keys(formData).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);
    const errs = validate(formData);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      onSubmit(formData);
    }
  };

  const isValid = Object.keys(validate(formData)).length === 0;

  return (
    <form className="booking-form" onSubmit={handleSubmit} noValidate aria-label="Table Reservation Form">
      <div className="form-section">
        <h3 className="form-section-title">Guest Information</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="firstName">First Name <span className="required">*</span></label>
            <input
              id="firstName"
              type="text"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. John"
              className={errors.firstName && touched.firstName ? 'input-error' : ''}
              aria-required="true"
              aria-describedby={errors.firstName ? 'firstName-error' : undefined}
            />
            {errors.firstName && touched.firstName && (
              <span className="error-msg" id="firstName-error" role="alert">{errors.firstName}</span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="lastName">Last Name <span className="required">*</span></label>
            <input
              id="lastName"
              type="text"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="e.g. Smith"
              className={errors.lastName && touched.lastName ? 'input-error' : ''}
              aria-required="true"
              aria-describedby={errors.lastName ? 'lastName-error' : undefined}
            />
            {errors.lastName && touched.lastName && (
              <span className="error-msg" id="lastName-error" role="alert">{errors.lastName}</span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email Address <span className="required">*</span></label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="john@example.com"
              className={errors.email && touched.email ? 'input-error' : ''}
              aria-required="true"
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && touched.email && (
              <span className="error-msg" id="email-error" role="alert">{errors.email}</span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone Number <span className="required">*</span></label>
            <input
              id="phone"
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="+1 (555) 000-0000"
              className={errors.phone && touched.phone ? 'input-error' : ''}
              aria-required="true"
              aria-describedby={errors.phone ? 'phone-error' : undefined}
            />
            {errors.phone && touched.phone && (
              <span className="error-msg" id="phone-error" role="alert">{errors.phone}</span>
            )}
          </div>
        </div>
      </div>

      <div className="form-section">
        <h3 className="form-section-title">Reservation Details</h3>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="date">Date <span className="required">*</span></label>
            <input
              id="date"
              type="date"
              name="date"
              value={formData.date}
              min={today}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.date && touched.date ? 'input-error' : ''}
              aria-required="true"
              aria-describedby={errors.date ? 'date-error' : undefined}
            />
            {errors.date && touched.date && (
              <span className="error-msg" id="date-error" role="alert">{errors.date}</span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="time">Time <span className="required">*</span></label>
            <select
              id="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.time && touched.time ? 'input-error' : ''}
              aria-required="true"
              aria-describedby={errors.time ? 'time-error' : undefined}
            >
              <option value="">Select a time</option>
              {availableTimes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
            {errors.time && touched.time && (
              <span className="error-msg" id="time-error" role="alert">{errors.time}</span>
            )}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="guests">Number of Guests <span className="required">*</span></label>
            <input
              id="guests"
              type="number"
              name="guests"
              value={formData.guests}
              min={1}
              max={10}
              onChange={handleChange}
              onBlur={handleBlur}
              className={errors.guests && touched.guests ? 'input-error' : ''}
              aria-required="true"
              aria-describedby={errors.guests ? 'guests-error' : undefined}
            />
            {errors.guests && touched.guests && (
              <span className="error-msg" id="guests-error" role="alert">{errors.guests}</span>
            )}
          </div>
          <div className="form-group">
            <label htmlFor="occasion">Occasion</label>
            <select id="occasion" name="occasion" value={formData.occasion} onChange={handleChange}>
              <option value="">None / Regular Visit</option>
              <option value="birthday">Birthday</option>
              <option value="anniversary">Anniversary</option>
              <option value="engagement">Engagement</option>
              <option value="business">Business Dinner</option>
              <option value="other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Seating Preference</label>
          <div className="radio-group" role="radiogroup" aria-label="Seating preference">
            {['indoor', 'outdoor', 'bar'].map((option) => (
              <label key={option} className="radio-label">
                <input
                  type="radio"
                  name="seating"
                  value={option}
                  checked={formData.seating === option}
                  onChange={handleChange}
                />
                <span className="radio-custom"></span>
                {option.charAt(0).toUpperCase() + option.slice(1)}
              </label>
            ))}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="specialRequests">Special Requests</label>
          <textarea
            id="specialRequests"
            name="specialRequests"
            value={formData.specialRequests}
            onChange={handleChange}
            placeholder="Allergies, dietary restrictions, accessibility needs, high chair required, etc."
            rows={3}
          />
        </div>
      </div>

      <div className="form-footer">
        <p className="required-note"><span className="required">*</span> Required fields</p>
        <button
          type="submit"
          className="submit-btn"
          disabled={!isValid && Object.keys(touched).length > 0}
          aria-label="Submit reservation"
        >
          Reserve a Table
        </button>
      </div>
    </form>
  );
}

export default BookingForm;

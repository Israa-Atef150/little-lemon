# Little Lemon Restaurant – Table Booking App

A React web application for the Little Lemon restaurant that allows customers to browse the menu, read testimonials, learn about the restaurant, and make table reservations.

## Features

- **Home Page**: Hero section, weekly specials, customer testimonials, and about section
- **Table Reservation Form**: Full-featured booking form with:
  - Guest information (name, email, phone)
  - Date & time selection with dynamic availability (`useReducer`)
  - Number of guests (1–10)
  - Occasion selection
  - Seating preference (indoor / outdoor / bar)
  - Special requests textarea
  - Client-side form validation with accessible error messages
- **Booking Confirmation Page**: Displays reservation summary with a confirmation number
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Accessibility**: ARIA labels, roles, semantic HTML, keyboard navigation

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
npm install
```

### Running the App

```bash
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Running Tests

```bash
npm test
```

## Project Structure

```
src/
├── components/
│   ├── Nav.js / Nav.css          – Sticky navigation with mobile hamburger menu
│   ├── Hero.js / Hero.css        – Landing hero section
│   ├── Specials.js / Specials.css – Weekly specials cards
│   ├── Testimonials.js / ...     – Customer reviews section
│   ├── About.js / About.css      – Restaurant about section
│   ├── Footer.js / Footer.css    – Site footer
│   ├── BookingForm.js / ...      – Reservation form (useReducer for times)
│   └── BookingForm.test.js       – Unit tests for initializeTimes & updateTimes
├── pages/
│   ├── HomePage.js               – Composed home page
│   ├── BookingPage.js / ...      – Booking page with sidebar info
│   └── ConfirmedBooking.js / ... – Confirmation page
├── App.js                        – Router and layout
├── App.css
├── index.js
└── index.css                     – CSS custom properties / global styles
```

## Key Technical Decisions

- **`useReducer`** manages available booking times; `initializeTimes` seeds the state, `updateTimes` handles date changes.
- **Client-side validation** runs on blur and submit; error messages use ARIA `role="alert"` and `aria-describedby`.
- **React Router v6** handles navigation between Home, Booking, and Confirmation pages.
- **CSS custom properties** defined in `index.css` provide a consistent color system across all components.

## Technologies

- React 18
- React Router DOM 6
- CSS Modules (per-component stylesheets)
- Google Fonts – Markazi Text & Karla

---

*Capstone project for the Meta Front-End Developer Professional Certificate.*

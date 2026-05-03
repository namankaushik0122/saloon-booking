# ✦ The Monarch Saloon — Slot Booking Website

A luxury barbershop slot booking web app built with **React + Vite**.

## Features

- 🪒 **Service Selection** — Browse 6 curated grooming services with pricing & duration
- 💈 **Barber Selection** — Choose from 3 specialist barbers
- 📅 **Date & Time Picker** — Scroll through 14 available days, pick from 20 time slots
- 🚫 **Conflict Prevention** — Booked slots are disabled in real-time
- 📝 **Customer Details** — Form with validation
- ✅ **Booking Confirmation** — Modal with unique booking ID
- 📋 **My Bookings** — View and cancel your appointments
- 💾 **Persistent Storage** — Bookings saved to localStorage

## Tech Stack

- React 18
- React Router v6
- date-fns (date utilities)
- Vite (bundler)
- Pure CSS (no UI library)

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx / .css       — Sticky nav with mobile menu
│   ├── Hero.jsx / .css         — Landing hero section
│   ├── Services.jsx / .css     — Services grid
│   ├── TimeSlotPicker.jsx / .css — Date scroller + time grid
│   ├── ConfirmationModal.jsx / .css — Post-booking modal
│   └── Footer.jsx / .css
├── pages/
│   ├── Home.jsx / .css         — Landing page
│   ├── Book.jsx / .css         — 4-step booking wizard
│   └── MyBookings.jsx / .css   — Booking history
├── data/
│   └── services.js             — Services, barbers, time slots
├── hooks/
│   └── useBooking.js           — Booking state + localStorage
├── utils/
│   └── dateUtils.js            — Date formatting helpers
├── styles/
│   └── globals.css             — CSS variables, base styles
├── App.jsx                     — Router + context provider
└── main.jsx                    — Entry point
```

## Connecting to a Backend

The `useBooking` hook uses `localStorage` for now. To connect to a real API:

1. Replace `addBooking` in `useBooking.js` with an API call (e.g., `fetch('/api/bookings', { method: 'POST', ... })`)
2. Replace `isSlotBooked` with a live availability check endpoint
3. Add authentication as needed

## Deployment

Deploy to Vercel, Netlify, or any static host:

```bash
npm run build
# Upload the `dist/` folder
```

## License

MIT

import { createContext, useMemo } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Book from './pages/Book';
import MyBookings from './pages/MyBookings';
import { useBooking } from './hooks/useBooking';
import './styles/globals.css';

export const BookingContext = createContext(null);

export default function App() {
  const bookingState = useBooking();

  return (
    <BookingContext.Provider value={bookingState}>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<Book />} />
          <Route path="/my-bookings" element={<MyBookings />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </BookingContext.Provider>
  );
}

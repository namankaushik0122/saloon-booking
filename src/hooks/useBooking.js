import { useState, useCallback } from 'react';

const STORAGE_KEY = 'monarch_bookings';

const loadBookings = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const saveBookings = (bookings) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
};

export const useBooking = () => {
  const [bookings, setBookings] = useState(loadBookings);

  const addBooking = useCallback((booking) => {
    const newBooking = {
      ...booking,
      id: `BK-${Date.now()}`,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
    };
    setBookings((prev) => {
      const updated = [newBooking, ...prev];
      saveBookings(updated);
      return updated;
    });
    return newBooking;
  }, []);

  const cancelBooking = useCallback((bookingId) => {
    setBookings((prev) => {
      const updated = prev.map((b) =>
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      );
      saveBookings(updated);
      return updated;
    });
  }, []);

  const isSlotBooked = useCallback(
    (dateKey, barberId, time) => {
      return bookings.some(
        (b) =>
          b.dateKey === dateKey &&
          b.barberId === barberId &&
          b.time === time &&
          b.status === 'confirmed'
      );
    },
    [bookings]
  );

  return { bookings, addBooking, cancelBooking, isSlotBooked };
};

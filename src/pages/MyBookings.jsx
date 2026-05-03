import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { BookingContext } from '../App';
import { formatDate, formatTime } from '../utils/dateUtils';
import './MyBookings.css';

const statusColors = {
  confirmed: 'status--confirmed',
  cancelled: 'status--cancelled',
};

export default function MyBookings() {
  const { bookings, cancelBooking } = useContext(BookingContext);

  const sorted = [...bookings].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <main className="my-bookings">
      <div className="my-header">
        <div className="ornament-divider">Your History</div>
        <h1 className="my-title">My Bookings</h1>
        <p className="my-sub">Manage and review your appointments at The Monarch.</p>
      </div>

      {sorted.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon">✦</span>
          <h2 className="empty-title">No appointments yet</h2>
          <p className="empty-sub">When you book a slot, it will appear here.</p>
          <Link to="/book" className="empty-btn">Book Your First Appointment</Link>
        </div>
      ) : (
        <div className="bookings-list">
          {sorted.map((b) => (
            <div key={b.id} className={`booking-card ${b.status === 'cancelled' ? 'booking-card--cancelled' : ''}`}>
              <div className="booking-left">
                <div className="booking-id">{b.id}</div>
                <h3 className="booking-service">{b.serviceName}</h3>
                <div className="booking-meta">
                  <span>with {b.barberName}</span>
                  <span className="dot">·</span>
                  <span>{formatDate(new Date(b.date))}</span>
                  <span className="dot">·</span>
                  <span>{formatTime(b.time)}</span>
                  <span className="dot">·</span>
                  <span>{b.duration} min</span>
                </div>
                <div className="booking-customer">
                  <span>{b.customerName}</span>
                  <span className="dot">·</span>
                  <span>{b.customerPhone}</span>
                </div>
              </div>

              <div className="booking-right">
                <div className="booking-price">₹{b.price.toLocaleString()}</div>
                <span className={`booking-status ${statusColors[b.status] || ''}`}>
                  {b.status}
                </span>
                {b.status === 'confirmed' && (
                  <button
                    className="cancel-btn"
                    onClick={() => {
                      if (window.confirm('Cancel this booking?')) cancelBooking(b.id);
                    }}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

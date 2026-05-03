import { formatDate, formatTime } from '../utils/dateUtils';
import './ConfirmationModal.css';

export default function ConfirmationModal({ booking, onClose }) {
  if (!booking) return null;

  return (
    <div className="modal-overlay animate-fade" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-crown">✦</span>
          <h2 className="modal-title">Booking Confirmed</h2>
          <p className="modal-sub">Your appointment at The Monarch awaits.</p>
        </div>

        <div className="modal-body">
          <div className="confirm-id">
            <span className="confirm-id-label">Booking ID</span>
            <span className="confirm-id-val">{booking.id}</span>
          </div>

          <div className="confirm-details">
            {[
              ['Service', booking.serviceName],
              ['Barber', booking.barberName],
              ['Date', formatDate(new Date(booking.date))],
              ['Time', formatTime(booking.time)],
              ['Duration', `${booking.duration} min`],
              ['Amount', `₹${booking.price.toLocaleString()}`],
            ].map(([label, value]) => (
              <div key={label} className="confirm-row">
                <span className="confirm-label">{label}</span>
                <span className="confirm-value">{value}</span>
              </div>
            ))}
          </div>

          <div className="confirm-note">
            Please arrive 5 minutes early. Cancellations must be made at least 2 hours before the appointment.
          </div>
        </div>

        <div className="modal-footer">
          <button className="modal-btn" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

import { formatTime, isPastTime, getAvailableDates, formatDateKey } from '../utils/dateUtils';
import { timeSlots } from '../data/services';
import { format } from 'date-fns';
import './TimeSlotPicker.css';

export default function TimeSlotPicker({ selectedDate, selectedTime, barberId, isSlotBooked, onDateChange, onTimeChange }) {
  const dates = getAvailableDates();

  return (
    <div className="slot-picker">
      {/* Date Selector */}
      <div className="date-scroll">
        {dates.map((date) => {
          const key = formatDateKey(date);
          const isSelected = key === formatDateKey(selectedDate);
          return (
            <button
              key={key}
              className={`date-chip ${isSelected ? 'date-chip--active' : ''}`}
              onClick={() => onDateChange(date)}
            >
              <span className="date-chip-day">{format(date, 'EEE')}</span>
              <span className="date-chip-num">{format(date, 'd')}</span>
              <span className="date-chip-mon">{format(date, 'MMM')}</span>
            </button>
          );
        })}
      </div>

      {/* Time Grid */}
      <div className="time-grid">
        {timeSlots.map((time) => {
          const past = isPastTime(selectedDate, time);
          const booked = barberId && isSlotBooked(formatDateKey(selectedDate), barberId, time);
          const isSelected = time === selectedTime;
          const disabled = past || booked;

          return (
            <button
              key={time}
              className={`time-slot ${isSelected ? 'time-slot--active' : ''} ${booked ? 'time-slot--booked' : ''} ${past ? 'time-slot--past' : ''}`}
              onClick={() => !disabled && onTimeChange(time)}
              disabled={disabled}
              title={booked ? 'Already booked' : past ? 'Time has passed' : ''}
            >
              {formatTime(time)}
              {booked && <span className="slot-label">Taken</span>}
            </button>
          );
        })}
      </div>

      <div className="slot-legend">
        <span className="legend-item"><span className="legend-dot legend-dot--avail" />Available</span>
        <span className="legend-item"><span className="legend-dot legend-dot--selected" />Selected</span>
        <span className="legend-item"><span className="legend-dot legend-dot--booked" />Booked</span>
      </div>
    </div>
  );
}

import { format, addDays, isSunday, isToday, isBefore, startOfDay } from 'date-fns';

export const formatDate = (date) => format(date, 'dd MMM yyyy');
export const formatDateShort = (date) => format(date, 'EEE, dd MMM');
export const formatDateKey = (date) => format(date, 'yyyy-MM-dd');
export const formatTime = (time) => {
  const [h, m] = time.split(':').map(Number);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${m.toString().padStart(2, '0')} ${ampm}`;
};

/** Get next 14 available days (excluding Sundays) */
export const getAvailableDates = () => {
  const dates = [];
  let cursor = new Date();
  while (dates.length < 14) {
    if (!isSunday(cursor)) dates.push(new Date(cursor));
    cursor = addDays(cursor, 1);
  }
  return dates;
};

export const isPastTime = (date, time) => {
  if (!isToday(date)) return false;
  const now = new Date();
  const [h, m] = time.split(':').map(Number);
  const slotTime = new Date(date);
  slotTime.setHours(h, m, 0, 0);
  return isBefore(slotTime, now);
};

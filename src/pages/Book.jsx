import { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { services, barbers } from '../data/services';
import { formatDateKey } from '../utils/dateUtils';
import TimeSlotPicker from '../components/TimeSlotPicker';
import ConfirmationModal from '../components/ConfirmationModal';
import { BookingContext } from '../App';
import './Book.css';

const steps = ['Service', 'Barber', 'Date & Time', 'Details'];

export default function Book() {
  const { addBooking, isSlotBooked } = useContext(BookingContext);
  const [searchParams] = useSearchParams();

  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState(null);
  const [selectedBarber, setSelectedBarber] = useState(null);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);
  const [form, setForm] = useState({ name: '', phone: '', notes: '' });
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Pre-select service from URL param
  useEffect(() => {
    const svcId = searchParams.get('service');
    if (svcId) {
      const svc = services.find((s) => s.id === svcId);
      if (svc) { setSelectedService(svc); setStep(1); }
    }
  }, [searchParams]);

  const canProceed = [
    !!selectedService,
    !!selectedBarber,
    !!selectedTime,
    form.name.trim().length >= 2 && /^\d{10}$/.test(form.phone),
  ];

  const handleNext = () => {
    if (canProceed[step]) setStep((s) => Math.min(s + 1, 3));
  };

  const validateForm = () => {
    const e = {};
    if (!form.name.trim() || form.name.trim().length < 2) e.name = 'Enter a valid name';
    if (!/^\d{10}$/.test(form.phone)) e.phone = 'Enter a valid 10-digit number';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 900)); // simulate API
    const booking = addBooking({
      serviceName: selectedService.name,
      serviceId: selectedService.id,
      barberName: selectedBarber.name,
      barberId: selectedBarber.id,
      date: selectedDate.toISOString(),
      dateKey: formatDateKey(selectedDate),
      time: selectedTime,
      duration: selectedService.duration,
      price: selectedService.price,
      customerName: form.name,
      customerPhone: form.phone,
      notes: form.notes,
    });
    setLoading(false);
    setConfirmedBooking(booking);
  };

  const handleModalClose = () => {
    setConfirmedBooking(null);
    // Reset
    setStep(0); setSelectedService(null); setSelectedBarber(null);
    setSelectedTime(null); setForm({ name: '', phone: '', notes: '' });
  };

  return (
    <main className="book-page">
      <div className="book-header">
        <div className="ornament-divider">Reserve Your Chair</div>
        <h1 className="book-title">Book an Appointment</h1>
      </div>

      {/* Step indicator */}
      <div className="steps">
        {steps.map((label, i) => (
          <div
            key={label}
            className={`step ${i === step ? 'step--active' : ''} ${i < step ? 'step--done' : ''}`}
            onClick={() => i < step && setStep(i)}
          >
            <div className="step-num">{i < step ? '✓' : i + 1}</div>
            <span className="step-label">{label}</span>
          </div>
        ))}
        <div className="steps-progress">
          <div className="steps-progress-fill" style={{ width: `${(step / 3) * 100}%` }} />
        </div>
      </div>

      <div className="book-content">
        {/* Step 0 — Service */}
        {step === 0 && (
          <div className="step-panel animate-fade">
            <h2 className="panel-title">Choose a Service</h2>
            <div className="option-grid">
              {services.map((svc) => (
                <button
                  key={svc.id}
                  className={`option-card ${selectedService?.id === svc.id ? 'option-card--selected' : ''}`}
                  onClick={() => setSelectedService(svc)}
                >
                  <span className="option-icon">{svc.icon}</span>
                  <div className="option-body">
                    <div className="option-name">{svc.name}</div>
                    <div className="option-meta">{svc.duration} min &nbsp;·&nbsp; ₹{svc.price.toLocaleString()}</div>
                    <div className="option-desc">{svc.description}</div>
                  </div>
                  {selectedService?.id === svc.id && <span className="option-check">✓</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 1 — Barber */}
        {step === 1 && (
          <div className="step-panel animate-fade">
            <h2 className="panel-title">Select Your Barber</h2>
            <div className="barber-grid">
              {barbers.map((b) => (
                <button
                  key={b.id}
                  className={`barber-card ${selectedBarber?.id === b.id ? 'barber-card--selected' : ''}`}
                  onClick={() => setSelectedBarber(b)}
                >
                  <div className="barber-avatar">
                    {b.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <div className="barber-info">
                    <div className="barber-name">{b.name}</div>
                    <div className="barber-title">{b.title}</div>
                    <div className="barber-exp">{b.experience} experience</div>
                    <div className="barber-speciality">{b.speciality}</div>
                  </div>
                  {selectedBarber?.id === b.id && <span className="option-check">✓</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2 — Date & Time */}
        {step === 2 && (
          <div className="step-panel animate-fade">
            <h2 className="panel-title">Pick a Date & Time</h2>
            <TimeSlotPicker
              selectedDate={selectedDate}
              selectedTime={selectedTime}
              barberId={selectedBarber?.id}
              isSlotBooked={isSlotBooked}
              onDateChange={setSelectedDate}
              onTimeChange={setSelectedTime}
            />
          </div>
        )}

        {/* Step 3 — Details */}
        {step === 3 && (
          <div className="step-panel animate-fade">
            <h2 className="panel-title">Your Details</h2>

            {/* Booking summary */}
            <div className="summary-box">
              <div className="summary-title">Booking Summary</div>
              <div className="summary-rows">
                {[
                  ['Service', `${selectedService?.name} — ₹${selectedService?.price.toLocaleString()}`],
                  ['Barber', selectedBarber?.name],
                  ['Duration', `${selectedService?.duration} min`],
                ].map(([k, v]) => (
                  <div key={k} className="summary-row">
                    <span>{k}</span><span>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="form-fields">
              <div className="field">
                <label className="field-label">Full Name *</label>
                <input
                  className={`field-input ${errors.name ? 'field-input--error' : ''}`}
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => { setForm((f) => ({ ...f, name: e.target.value })); setErrors((er) => ({ ...er, name: '' })); }}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="field">
                <label className="field-label">Phone Number *</label>
                <input
                  className={`field-input ${errors.phone ? 'field-input--error' : ''}`}
                  type="tel"
                  placeholder="10-digit mobile number"
                  value={form.phone}
                  maxLength={10}
                  onChange={(e) => { setForm((f) => ({ ...f, phone: e.target.value.replace(/\D/g, '') })); setErrors((er) => ({ ...er, phone: '' })); }}
                />
                {errors.phone && <span className="field-error">{errors.phone}</span>}
              </div>

              <div className="field">
                <label className="field-label">Special Requests (optional)</label>
                <textarea
                  className="field-input field-textarea"
                  placeholder="Any specific requirements or notes..."
                  value={form.notes}
                  onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
                  rows={3}
                />
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="book-nav">
          {step > 0 && (
            <button className="nav-btn nav-btn--back" onClick={() => setStep((s) => s - 1)}>
              ← Back
            </button>
          )}
          <div style={{ flex: 1 }} />
          {step < 3 ? (
            <button
              className={`nav-btn nav-btn--next ${!canProceed[step] ? 'nav-btn--disabled' : ''}`}
              onClick={handleNext}
              disabled={!canProceed[step]}
            >
              Continue →
            </button>
          ) : (
            <button
              className={`nav-btn nav-btn--confirm ${loading ? 'nav-btn--loading' : ''}`}
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? <span className="spinner" /> : 'Confirm Booking'}
            </button>
          )}
        </div>
      </div>

      {confirmedBooking && (
        <ConfirmationModal booking={confirmedBooking} onClose={handleModalClose} />
      )}
    </main>
  );
}

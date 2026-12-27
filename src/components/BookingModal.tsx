import { FormEvent, useEffect, useState } from 'react';
import { X, CheckCircle2, Trash2 } from 'lucide-react';
import {
  BookingRecord,
  COACHING_PROGRAMS,
  PREFERRED_TIME_SLOTS,
  PRIMARY_GOALS,
  ProgramId,
  STUDIO_INFO,
} from '../data/studioData';

interface BookingModalProps {
  isOpen: boolean;
  initialProgram: ProgramId;
  savedBooking: BookingRecord | null;
  forceFormView: boolean;
  onClose: () => void;
  onSaveBooking: (booking: BookingRecord) => void;
  onCancelBooking: () => void;
}

type ModalView = 'form' | 'confirmation' | 'saved';

export function BookingModal({
  isOpen,
  initialProgram,
  savedBooking,
  forceFormView,
  onClose,
  onSaveBooking,
  onCancelBooking,
}: BookingModalProps) {
  const [view, setView] = useState<ModalView>('form');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [program, setProgram] = useState<ProgramId>(initialProgram);
  const [preferredTime, setPreferredTime] = useState(PREFERRED_TIME_SLOTS[0]);
  const [primaryGoal, setPrimaryGoal] = useState(PRIMARY_GOALS[0]);
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRecord, setSubmittedRecord] = useState<BookingRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    setProgram(initialProgram);
    setErrors({});

    if (savedBooking && !forceFormView) {
      setView('saved');
    } else {
      setView('form');
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, initialProgram, savedBooking, forceFormView, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number or leave this blank.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    const record: BookingRecord = {
      id: `spfit-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      program,
      preferredTime,
      primaryGoal,
      notes: notes.trim(),
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    onSaveBooking(record);
    setSubmittedRecord(record);
    setView('confirmation');
  };

  const startNewRequest = () => {
    if (savedBooking) {
      setFullName(savedBooking.fullName);
      setEmail(savedBooking.email);
      setPhone(savedBooking.phone);
      setProgram(savedBooking.program);
      setPreferredTime(savedBooking.preferredTime);
      setPrimaryGoal(savedBooking.primaryGoal);
      setNotes(savedBooking.notes);
    }
    setErrors({});
    setView('form');
  };

  const handleDeleteSaved = () => {
    onCancelBooking();
    setFullName('');
    setEmail('');
    setPhone('');
    setNotes('');
    setView('form');
  };

  const activeSummary = view === 'confirmation' ? submittedRecord : savedBooking;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      className="fixed inset-0 z-50 bg-obsidian/80 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface text-light-on-surface border border-light-outline-variant rounded-sm max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 flex flex-col gap-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs tracking-[0.12em] uppercase text-light-secondary tabular-nums">
              1611 W 5th St · West Austin
            </span>
            <h3
              id="booking-modal-title"
              className="font-headline text-[28px] leading-tight font-semibold text-light-on-surface"
            >
              {view === 'saved'
                ? 'Your Strategy Session Request'
                : view === 'confirmation'
                ? 'Session Request Received'
                : 'Book Your Strategy Session'}
            </h3>
          </div>

          <button
            type="button"
            aria-label="Close booking dialog"
            onClick={onClose}
            className="inline-flex items-center justify-center w-10 h-10 border border-light-outline-variant text-light-on-surface rounded-xs transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-2 focus-visible:outline-champagne cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {view === 'form' && (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="client-name" className="text-sm text-light-on-surface">
                  Full Name
                </label>
                <input
                  id="client-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                  }}
                  placeholder="Alex Morgan"
                  className={`w-full px-3 py-2.5 bg-light-surface-container-lowest border rounded-xs text-[15px] text-light-on-surface focus:outline-none focus:border-champagne transition-colors ${
                    errors.fullName ? 'border-light-error' : 'border-light-outline-variant'
                  }`}
                />
                {errors.fullName && (
                  <span className="text-xs text-light-error">{errors.fullName}</span>
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="client-phone" className="text-sm text-light-on-surface">
                  Phone <span className="text-light-on-surface-variant">(Optional)</span>
                </label>
                <input
                  id="client-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    if (errors.phone) setErrors((prev) => ({ ...prev, phone: '' }));
                  }}
                  placeholder="(512) 555-0194"
                  className={`w-full px-3 py-2.5 bg-light-surface-container-lowest border rounded-xs text-[15px] text-light-on-surface tabular-nums focus:outline-none focus:border-champagne transition-colors ${
                    errors.phone ? 'border-light-error' : 'border-light-outline-variant'
                  }`}
                />
                {errors.phone && <span className="text-xs text-light-error">{errors.phone}</span>}
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="client-email" className="text-sm text-light-on-surface">
                Email Address
              </label>
              <input
                id="client-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                }}
                placeholder="alex@austinmail.com"
                className={`w-full px-3 py-2.5 bg-light-surface-container-lowest border rounded-xs text-[15px] text-light-on-surface focus:outline-none focus:border-champagne transition-colors ${
                  errors.email ? 'border-light-error' : 'border-light-outline-variant'
                }`}
              />
              {errors.email && <span className="text-xs text-light-error">{errors.email}</span>}
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="program-select" className="text-sm text-light-on-surface">
                Primary Focus
              </label>
              <select
                id="program-select"
                value={program}
                onChange={(e) => setProgram(e.target.value as ProgramId)}
                className="w-full px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xs text-[15px] text-light-on-surface focus:outline-none focus:border-champagne transition-colors"
              >
                {COACHING_PROGRAMS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="time-select" className="text-sm text-light-on-surface">
                  Preferred Window
                </label>
                <select
                  id="time-select"
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xs text-[14px] text-light-on-surface focus:outline-none focus:border-champagne transition-colors"
                >
                  {PREFERRED_TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="goal-select" className="text-sm text-light-on-surface">
                  Primary Goal
                </label>
                <select
                  id="goal-select"
                  value={primaryGoal}
                  onChange={(e) => setPrimaryGoal(e.target.value)}
                  className="w-full px-3 py-2.5 bg-light-surface-container-lowest border border-light-outline-variant rounded-xs text-[14px] text-light-on-surface focus:outline-none focus:border-champagne transition-colors"
                >
                  {PRIMARY_GOALS.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="client-notes" className="text-sm text-light-on-surface">
                Training History or Injuries{' '}
                <span className="text-light-on-surface-variant">(Optional)</span>
              </label>
              <textarea
                id="client-notes"
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Share any timeline targets, schedule constraints, or past injuries."
                className="w-full px-3 py-2 bg-light-surface-container-lowest border border-light-outline-variant rounded-xs text-[14px] text-light-on-surface focus:outline-none focus:border-champagne transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              className="mt-2 w-full inline-flex items-center justify-center px-6 py-3.5 bg-champagne text-on-champagne text-sm tracking-wide rounded-xs transition-colors duration-150 hover:bg-champagne-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne cursor-pointer"
            >
              Claim Your Complimentary Strategy Session
            </button>

            <p className="text-xs text-center text-light-on-surface-variant">
              Complimentary studio tour and body composition baseline · No obligation.
            </p>
          </form>
        )}

        {(view === 'confirmation' || view === 'saved') && activeSummary && (
          <div className="flex flex-col gap-5 py-1">
            {view === 'confirmation' && (
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="h-5 w-5 text-light-secondary mt-0.5 shrink-0"
                  aria-hidden="true"
                />
                <p className="text-[15px] leading-relaxed text-light-on-surface-variant text-pretty">
                  Thank you, {activeSummary.fullName}. Our West 5th Street coaching concierge will
                  reach out within one business day to confirm your complimentary strategy session
                  and body composition scan.
                </p>
              </div>
            )}

            <dl className="bg-light-surface-container-low border border-light-outline-variant rounded-xs p-5 flex flex-col gap-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-light-outline-variant pb-2">
                <dt className="text-light-on-surface-variant">Program</dt>
                <dd className="text-light-on-surface text-right">{activeSummary.program}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-light-outline-variant pb-2">
                <dt className="text-light-on-surface-variant">Primary Goal</dt>
                <dd className="text-light-on-surface text-right">{activeSummary.primaryGoal}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-light-outline-variant pb-2">
                <dt className="text-light-on-surface-variant">Preferred Window</dt>
                <dd className="text-light-on-surface text-right tabular-nums">
                  {activeSummary.preferredTime}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-light-outline-variant pb-2">
                <dt className="text-light-on-surface-variant">Contact</dt>
                <dd className="text-light-on-surface text-right">{activeSummary.email}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-light-on-surface-variant">Location</dt>
                <dd className="text-light-on-surface text-right tabular-nums">
                  {STUDIO_INFO.fullAddress}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 inline-flex items-center justify-center px-6 py-3 bg-obsidian text-dark-on-surface text-sm tracking-wide rounded-xs transition-colors duration-150 hover:bg-dark-surface-container-high cursor-pointer"
              >
                Return to Homepage
              </button>

              <button
                type="button"
                onClick={startNewRequest}
                className="px-5 py-3 border border-light-outline-variant text-light-on-surface text-sm tracking-wide rounded-xs transition-colors duration-150 hover:bg-light-surface-container-low cursor-pointer"
              >
                Update Details
              </button>
            </div>

            {view === 'saved' && (
              <button
                type="button"
                onClick={handleDeleteSaved}
                className="inline-flex items-center justify-center gap-1.5 text-xs text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cancel Saved Request</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

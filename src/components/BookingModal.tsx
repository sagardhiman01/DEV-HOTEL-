import { useState, useEffect } from 'react';
import { X, Minus, Plus } from '@phosphor-icons/react';
import { HOTEL_PROFILE, ROOMS, TODAY_ISO, TOMORROW_ISO } from '../data/hotelData';
import {
  AnimatedNumber,
  MagneticPressButton,
  SlidingTabStrip,
} from './motion/MotionPrimitives';

export interface BookingModalState {
  open: boolean;
  mode: 'room' | 'table';
  roomId?: string;
}

interface BookingModalProps {
  state: BookingModalState;
  onClose: () => void;
}

const MODAL_TABS = [
  { key: 'room' as const, label: 'Room stay' },
  { key: 'table' as const, label: 'Café table' },
];

export function BookingModal({ state, onClose }: BookingModalProps) {
  const [mode, setMode] = useState<'room' | 'table'>(state.mode);
  const [roomId, setRoomId] = useState(state.roomId || ROOMS[0].id);
  const [checkIn, setCheckIn] = useState(TODAY_ISO);
  const [checkOut, setCheckOut] = useState(TOMORROW_ISO);
  const [guestCount, setGuestCount] = useState(2);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    if (!state.open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [state.open, onClose]);

  if (!state.open) return null;

  const selectedRoom = ROOMS.find((r) => r.id === roomId) || ROOMS[0];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!e.currentTarget.checkValidity()) {
      const firstInvalid = e.currentTarget.querySelector<HTMLElement>(':invalid');
      setStatusMessage('Enter your name and mobile number to continue.');
      firstInvalid?.focus();
      return;
    }

    const guestLabel = `${guestCount} ${guestCount === 1 ? 'guest' : 'guests'}`;

    if (HOTEL_PROFILE.whatsappDigits) {
      const text =
        mode === 'room'
          ? `Hello ${HOTEL_PROFILE.name}, room inquiry from ${name} (${phone}) for ${selectedRoom.name}, ${checkIn} to ${checkOut}, ${guestLabel}.`
          : `Hello ${HOTEL_PROFILE.restaurantName}, table inquiry from ${name} (${phone}) for ${checkIn}, ${guestLabel}.`;
      window.open(
        `https://wa.me/${HOTEL_PROFILE.whatsappDigits}?text=${encodeURIComponent(text)}`,
        '_blank',
        'noopener',
      );
      setStatusMessage('Opening WhatsApp with your inquiry.');
      return;
    }

    setStatusMessage(
      'Nothing was sent: add the hotel WhatsApp number or booking endpoint in src/data/hotelData.ts.',
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={mode === 'room' ? 'Book a hotel room' : 'Reserve a café table'}
      className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-[var(--color-hero-ground)]/80 p-4"
      onClick={onClose}
    >
      <div
        className="panel-enter atelier-stock relative max-h-[90dvh] w-full max-w-lg overflow-y-auto p-5 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close reservation dialog"
          className="absolute top-4 right-4 flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] border border-rule bg-paper text-ink hover:border-ink"
        >
          <X size={18} weight="regular" />
        </button>

        <div className="mb-5">
          <SlidingTabStrip
            tabs={MODAL_TABS}
            activeKey={mode}
            onChange={(next) => {
              setMode(next);
              setStatusMessage('');
            }}
            ariaLabel="Reservation type"
          />
        </div>

        <h3 className="font-display text-2xl text-ink">
          {mode === 'room' ? 'Room reservation inquiry' : 'Café and restaurant table'}
        </h3>

        <form data-endpoint="" onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          {mode === 'room' && (
            <div>
              <label htmlFor="modal-room" className="mb-1 block text-sm font-medium text-ink">
                Room category
              </label>
              <select
                id="modal-room"
                name="room"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                className="atelier-input cursor-pointer"
              >
                {ROOMS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.category})
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="modal-in" className="mb-1 block text-sm font-medium text-ink">
                {mode === 'room' ? 'Check-in' : 'Date'}
              </label>
              <input
                id="modal-in"
                name="checkIn"
                type="date"
                min={TODAY_ISO}
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="atelier-input"
              />
            </div>

            {mode === 'room' ? (
              <div>
                <label htmlFor="modal-out" className="mb-1 block text-sm font-medium text-ink">
                  Check-out
                </label>
                <input
                  id="modal-out"
                  name="checkOut"
                  type="date"
                  min={checkIn}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="atelier-input"
                />
              </div>
            ) : (
              <div>
                <span className="mb-1 block text-sm font-medium text-ink">Party size</span>
                <div className="flex min-h-12 items-center justify-between rounded-[var(--radius-pill)] border border-rule bg-paper px-2">
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                    disabled={guestCount <= 1}
                    aria-label="Decrease party size"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] text-ink hover:bg-paper-2 disabled:opacity-40"
                  >
                    <Minus size={15} weight="regular" />
                  </button>
                  <span className="text-sm font-medium text-ink" aria-live="polite">
                    <AnimatedNumber value={guestCount} />
                  </span>
                  <button
                    type="button"
                    onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                    disabled={guestCount >= 10}
                    aria-label="Increase party size"
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] text-ink hover:bg-paper-2 disabled:opacity-40"
                  >
                    <Plus size={15} weight="regular" />
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="modal-name" className="mb-1 block text-sm font-medium text-ink">
                Full name
              </label>
              <input
                id="modal-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="atelier-input"
              />
            </div>

            <div>
              <label htmlFor="modal-phone" className="mb-1 block text-sm font-medium text-ink">
                Mobile number
              </label>
              <input
                id="modal-phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98000 00000"
                className="atelier-input"
              />
            </div>
          </div>

          <MagneticPressButton type="submit" className="atelier-btn w-full">
            Submit inquiry
          </MagneticPressButton>

          <p className="min-h-[1lh] text-sm text-ink-2" aria-live="polite">
            {statusMessage}
          </p>
        </form>
      </div>
    </div>
  );
}

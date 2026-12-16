import { useState } from 'react';
import { Minus, Plus } from '@phosphor-icons/react';
import { HOTEL_PROFILE, ROOMS, TODAY_ISO, TOMORROW_ISO } from '../data/hotelData';
import {
  AnimatedNumber,
  MagneticPressButton,
  SlidingTabStrip,
  SpotlightStockCard,
} from './motion/MotionPrimitives';

const KIND_TABS = [
  { key: 'room' as const, label: 'Room stay' },
  { key: 'table' as const, label: 'Café table' },
];

export function BookingContactSection() {
  const [bookingKind, setBookingKind] = useState<'room' | 'table'>('room');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [roomId, setRoomId] = useState(ROOMS[0].id);
  const [checkIn, setCheckIn] = useState(TODAY_ISO);
  const [checkOut, setCheckOut] = useState(TOMORROW_ISO);
  const [guestCount, setGuestCount] = useState(2);
  const [statusMessage, setStatusMessage] = useState('');

  const selectedRoom = ROOMS.find((r) => r.id === roomId) || ROOMS[0];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      const firstInvalid = form.querySelector<HTMLElement>(':invalid');
      setStatusMessage('Please fill in your name and mobile number before submitting.');
      firstInvalid?.focus();
      return;
    }

    const guestLabel = `${guestCount} ${guestCount === 1 ? 'guest' : 'guests'}`;

    if (HOTEL_PROFILE.whatsappDigits) {
      const msg =
        bookingKind === 'room'
          ? `Hello ${HOTEL_PROFILE.name}, room request from ${name} (${phone}) for ${selectedRoom.name}, ${checkIn} to ${checkOut}, ${guestLabel}.`
          : `Hello ${HOTEL_PROFILE.restaurantName}, table request from ${name} (${phone}) on ${checkIn}, ${guestLabel}.`;
      window.open(
        `https://wa.me/${HOTEL_PROFILE.whatsappDigits}?text=${encodeURIComponent(msg)}`,
        '_blank',
        'noopener',
      );
      setStatusMessage('Opening WhatsApp with your reservation summary.');
      return;
    }

    setStatusMessage(
      'Nothing was sent: add the hotel WhatsApp number or form endpoint in src/data/hotelData.ts to enable live submission.',
    );
  };

  return (
    <section id="reserve" className="border-t border-rule bg-paper-2 py-[var(--section-gap-s)]">
      <div className="container">
        <div className="grid items-start gap-[var(--gap-columns)] lg:grid-cols-12">
          <div className="reveal-up min-w-0 lg:col-span-6">
            <SpotlightStockCard className="p-6 sm:p-10">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-rule pb-[var(--space-md)]">
                <h2 className="font-display text-2xl text-ink sm:text-3xl">
                  Direct reservation desk
                </h2>

                <SlidingTabStrip
                  tabs={KIND_TABS}
                  activeKey={bookingKind}
                  onChange={(kind) => {
                    setBookingKind(kind);
                    setStatusMessage('');
                  }}
                  ariaLabel="Reservation type"
                />
              </div>

              <form
                data-endpoint=""
                onSubmit={handleSubmit}
                noValidate
                className="mt-[var(--space-lg)] space-y-4"
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="res-name" className="mb-1.5 block text-sm font-medium text-ink">
                      Guest name
                    </label>
                    <input
                      id="res-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="atelier-input"
                    />
                  </div>

                  <div>
                    <label htmlFor="res-phone" className="mb-1.5 block text-sm font-medium text-ink">
                      Mobile number
                    </label>
                    <input
                      id="res-phone"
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

                {bookingKind === 'room' && (
                  <div>
                    <label htmlFor="res-room" className="mb-1.5 block text-sm font-medium text-ink">
                      Room category
                    </label>
                    <select
                      id="res-room"
                      name="room"
                      value={roomId}
                      onChange={(e) => setRoomId(e.target.value)}
                      className="atelier-input cursor-pointer"
                    >
                      {ROOMS.map((room) => (
                        <option key={room.id} value={room.id}>
                          {room.name} ({room.category})
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label htmlFor="res-in" className="mb-1.5 block text-sm font-medium text-ink">
                      {bookingKind === 'room' ? 'Check-in' : 'Date'}
                    </label>
                    <input
                      id="res-in"
                      name="checkIn"
                      type="date"
                      min={TODAY_ISO}
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="atelier-input"
                    />
                  </div>

                  {bookingKind === 'room' && (
                    <div>
                      <label htmlFor="res-out" className="mb-1.5 block text-sm font-medium text-ink">
                        Check-out
                      </label>
                      <input
                        id="res-out"
                        name="checkOut"
                        type="date"
                        min={checkIn}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        className="atelier-input"
                      />
                    </div>
                  )}

                  <div className={bookingKind === 'room' ? '' : 'sm:col-span-2'}>
                    <span className="mb-1.5 block text-sm font-medium text-ink">Guests</span>
                    <div className="flex min-h-12 items-center justify-between rounded-[var(--radius-pill)] border border-rule bg-paper px-2">
                      <button
                        type="button"
                        onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                        disabled={guestCount <= 1}
                        aria-label="Decrease guest count"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] text-ink hover:bg-paper-2 disabled:opacity-40"
                      >
                        <Minus size={15} weight="regular" />
                      </button>
                      <span className="text-sm font-medium text-ink" aria-live="polite">
                        <AnimatedNumber value={guestCount} />
                      </span>
                      <button
                        type="button"
                        onClick={() => setGuestCount((c) => Math.min(8, c + 1))}
                        disabled={guestCount >= 8}
                        aria-label="Increase guest count"
                        className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[var(--radius-pill)] text-ink hover:bg-paper-2 disabled:opacity-40"
                      >
                        <Plus size={15} weight="regular" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <MagneticPressButton type="submit" className="atelier-btn w-full">
                    {bookingKind === 'room' ? 'Request room availability' : 'Request dining table'}
                  </MagneticPressButton>
                </div>

                <p className="min-h-[1lh] text-sm text-ink-2" aria-live="polite">
                  {statusMessage}
                </p>
              </form>
            </SpotlightStockCard>
          </div>

          <div className="reveal-up min-w-0 lg:col-span-6">
            <figure>
              <div className="atelier-photo aspect-[4/3] w-full">
                <img
                  src="/images/room-deluxe-nonac.jpg"
                  alt="Deluxe Non-AC Room with open French windows, walnut ceiling fan, and natural sunlight"
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-[var(--space-sm)] text-sm text-ink-2">
                Deluxe Non-AC Room with wide French windows, natural cross-ventilation, and teak
                furniture.
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

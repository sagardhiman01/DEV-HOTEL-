export function FullRoomShowcase() {
  return (
    <section aria-label="Featured Deluxe AC Room photograph" className="bg-paper pb-[var(--section-gap)]">
      <div className="container">
        <figure className="reveal-up">
          <div className="atelier-photo aspect-[16/9] max-h-[580px] w-full">
            <img
              src="/images/room-deluxe-ac.jpg"
              alt="Deluxe AC Room showing king bed, fluted timber wall lighting, and split air conditioning"
              width={1200}
              height={900}
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-[var(--space-sm)] text-sm text-ink-2">
            Deluxe AC Room with fluted timber wall lighting, split inverter cooling, and round-the-clock
            room service.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

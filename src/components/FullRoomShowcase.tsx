export function FullRoomShowcase() {
  return (
    <section
      aria-label="Property entrance and café forecourt photograph"
      className="bg-paper pb-[var(--section-gap)]"
    >
      <div className="container">
        <figure className="reveal-up hero-gallery-frame">
          <div className="atelier-photo aspect-[16/9] max-h-[560px] w-full">
            <img
              src="/images/profile/exterior-cafe.jpg"
              alt="Dev Hotel & Restaurant signboard, ground-floor café glass entrance, and paved highway guest parking"
              width={1280}
              height={960}
              decoding="async"
              className="h-full w-full object-cover object-center"
            />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-sm text-ink-2">
            <span>
              Main NH 334 entrance with reception, forecourt guest parking, and ground-floor café
              access.
            </span>
            <span className="text-xs text-muted">Google profile photo</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

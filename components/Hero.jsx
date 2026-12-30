export default function Hero({ profile }) {
  const {
    tagline,
    name,
    role,
    experience,
    location,
    // visaStatus,
    availability,
    summary,
    contact,
  } = profile;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-stroke/60"
    >
      <div className="ambient-glow pointer-events-none absolute inset-0" />

      <div className="relative mx-auto max-w-260 px-4 pt-16 pb-20 sm:pt-24 sm:pb-24">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
          {tagline}
        </p>

        <h1 className="mt-4 font-serif italic text-5xl leading-[0.95] tracking-tight text-text sm:text-7xl">
          {name}
        </h1>

        <p className="mt-4 text-lg font-medium text-text-muted sm:text-2xl">
          {role}
        </p>

        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-text-muted sm:text-base">
          {summary}
        </p>

        <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs text-text sm:text-sm">
          <li>
            <span className="text-text-muted">Experience:</span> {experience}
          </li>
          <li>
            <span className="text-text-muted">Location:</span> {location}
          </li>
          {/* <li>
            <span className="text-text-muted">Visa:</span> {visaStatus}
          </li> */}
          <li>
            <span className="text-text-muted">Availability:</span>{" "}
            {availability}
          </li>
        </ul>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="#work"
            className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-on-accent transition hover:bg-accent-hover"
          >
            View Portfolio →
          </a>

          <a
            href={contact.whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-stroke bg-surface px-5 py-2.5 text-sm font-medium text-text transition hover:border-accent hover:text-accent"
          >
            WhatsApp
          </a>

          <a
            href={`mailto:${contact.email}`}
            className="rounded-full border border-stroke bg-surface px-5 py-2.5 text-sm font-medium text-text transition hover:border-accent hover:text-accent"
          >
            Email
          </a>

          {contact.cvUrl ? (
            <a
              href={contact.cvUrl}
              download
              className="rounded-full border border-stroke bg-surface px-5 py-2.5 text-sm font-medium text-text transition hover:border-accent hover:text-accent"
            >
              Download CV
            </a>
          ) : (
            <span
              aria-disabled="true"
              className="rounded-full border border-stroke/70 px-4 py-2.5 text-xs text-text-muted"
            >
              CV (TODO)
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

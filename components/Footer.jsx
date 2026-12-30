export default function Footer({ profile }) {
  const { brandName, name, role, location, contact } = profile;

  return (
    <footer className="py-12">
      <div className="mx-auto max-w-260 px-4">
        <div className="grid gap-8 border-b border-stroke/70 pb-10 sm:grid-cols-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-accent">
              {brandName}
            </p>
            <p className="mt-2 font-serif italic text-2xl text-text">{name}</p>
            <p className="mt-1 text-xs text-text-muted">
              {role} · {location}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
              Navigation
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#home"
                  className="text-text-muted transition hover:text-accent"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#work"
                  className="text-text-muted transition hover:text-accent"
                >
                  Selected Works
                </a>
              </li>
              <li>
                <a
                  href="#resume"
                  className="text-text-muted transition hover:text-accent"
                >
                  Career Trajectory
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-text-muted transition hover:text-accent"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-text-muted">
              Presence
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-text-muted transition hover:text-accent"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-text-muted transition hover:text-accent"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-text-muted transition hover:text-accent"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="text-text-muted transition hover:text-accent"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs text-text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{name} — Proof-based developer portfolio.</p>
          <p>
            {contact.cvUrl
              ? "CV attached."
              : "CV pending — add PDF link when ready."}
          </p>
        </div>
      </div>
    </footer>
  );
}

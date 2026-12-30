"use client";

import { useState } from "react";

export default function ContactSection({ contact, location }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${name || "Recruiter"}`
    );
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`
    );
    setStatus("Opening your mail client with a pre-filled inquiry...");
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="contact" className="border-b border-stroke/60 py-16 sm:py-24">
      <div className="mx-auto max-w-260 px-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
            04 // Initiate Sequence
          </p>
          <h2 className="mt-2 font-serif italic text-3xl text-text sm:text-5xl">
            Let&apos;s build something.
          </h2>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-stroke bg-surface p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-text-muted">
                Direct Channels
              </p>

              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <p className="text-xs text-text-muted">Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="font-medium text-text transition hover:text-accent"
                  >
                    {contact.email}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-text-muted">WhatsApp</p>
                  <a
                    href={contact.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-text transition hover:text-accent"
                  >
                    {contact.whatsapp}
                  </a>
                </div>

                <div>
                  <p className="text-xs text-text-muted">Location</p>
                  <p className="font-medium text-text">{location}</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-stroke bg-surface-elevated px-4 py-1.5 text-xs font-medium text-text transition hover:border-accent hover:text-accent"
                >
                  GitHub
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-stroke bg-surface-elevated px-4 py-1.5 text-xs font-medium text-text transition hover:border-accent hover:text-accent"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-accent/50 bg-surface p-6 shadow-[0_0_28px_var(--accent-soft)] lg:col-span-7 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-xs uppercase tracking-[0.16em] text-text-muted">
                Name
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-2 w-full rounded-xl border border-stroke bg-surface-elevated px-4 py-2.5 text-sm text-text placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
                />
              </label>

              <label className="block text-xs uppercase tracking-[0.16em] text-text-muted">
                Email
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-xl border border-stroke bg-surface-elevated px-4 py-2.5 text-sm text-text placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
                />
              </label>
            </div>

            <label className="mt-4 block text-xs uppercase tracking-[0.16em] text-text-muted">
              Message
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Role details, project scope, or interview scheduling..."
                className="mt-2 w-full rounded-xl border border-stroke bg-surface-elevated px-4 py-2.5 text-sm text-text placeholder:text-text-muted/60 focus:border-accent focus:outline-none"
              />
            </label>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              <button
                type="submit"
                className="rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-on-accent transition hover:bg-accent-hover"
              >
                Initialize Transmission →
              </button>

              {status && (
                <p className="text-xs text-accent" role="status">
                  {status}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

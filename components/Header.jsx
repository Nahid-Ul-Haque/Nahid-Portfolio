"use client";

import { useEffect, useRef, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "Portfolio", href: "#work" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtnRef = useRef(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) {
      if (wasOpenRef.current) {
        if (
          document.activeElement instanceof HTMLElement &&
          document.activeElement.closest('[role="dialog"]')
        ) {
          document.activeElement.blur();
        }
        menuBtnRef.current?.focus();
        wasOpenRef.current = false;
      }
      return;
    }

    wasOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <>
      {/* Tablet & Desktop (md এবং তার উপরে): Floating Pill Navbar */}
      <header className="pointer-events-none fixed top-4 left-0 right-0 z-40 hidden justify-center px-4 md:flex">
        <nav
          aria-label="Primary"
          className={`pointer-events-auto flex items-center gap-2 rounded-full border border-white/10 bg-surface/95 px-3 py-2 backdrop-blur-md transition-shadow duration-300 ${
            scrolled ? "shadow-md shadow-black/20" : ""
          }`}
        >
          <a
            href="#home"
            className="rounded-full px-3 py-1 text-xs font-semibold tracking-wider text-text"
          >
            N. HOQUE
          </a>

          {NAV_ITEMS.slice(1).map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1 text-xs text-(--muted) transition hover:text-text"
            >
              {item.label}
            </a>
          ))}

          <a
            href="#contact"
            className="rounded-full bg-text px-3.5 py-1 text-xs font-semibold text-bg transition hover:opacity-90"
          >
            Hire Me
          </a>

          <ThemeToggle />
        </nav>
      </header>

      {/* Mobile (< md): Sidebar Trigger Button */}
      <div className="fixed top-4 left-4 z-40 md:hidden">
        <button
          ref={menuBtnRef}
          type="button"
          onClick={() => setDrawerOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={drawerOpen}
          className="flex items-center gap-2 rounded-full border border-white/15 bg-surface/95 px-3.5 py-2 text-xs font-medium text-text shadow-lg backdrop-blur-md"
        >
          <span className="flex flex-col gap-1" aria-hidden="true">
            <span className="block h-0.5 w-4 bg-current" />
            <span className="block h-0.5 w-4 bg-current" />
          </span>
          <span>Menu</span>
        </button>
      </div>

      {/* Mobile Drawer: Always mounted, inert when closed */}
      <div
        inert={!drawerOpen}
        className={`fixed inset-0 z-50 transition-opacity duration-200 md:hidden ${
          drawerOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile Navigation"
      >
        <button
          type="button"
          tabIndex={drawerOpen ? 0 : -1}
          aria-label="Close navigation menu"
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 bg-black/65 backdrop-blur-sm"
        />

        <aside
          className={`fixed inset-y-0 left-0 flex w-72 max-w-[82vw] flex-col justify-between border-r border-white/10 bg-surface p-6 text-text shadow-2xl transition-transform duration-200 ${
            drawerOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <a
                href="#home"
                tabIndex={drawerOpen ? 0 : -1}
                onClick={() => setDrawerOpen(false)}
                className="text-sm font-semibold tracking-wider"
              >
                N. HOQUE
              </a>
              <button
                type="button"
                tabIndex={drawerOpen ? 0 : -1}
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="rounded-lg border border-white/15 px-2.5 py-1 text-xs text-(--muted) hover:text-text"
              >
                ✕
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  tabIndex={drawerOpen ? 0 : -1}
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-sm text-(--muted) transition hover:bg-white/5 hover:text-text"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="space-y-3 border-t border-white/10 pt-4">
            <a
              href="#contact"
              tabIndex={drawerOpen ? 0 : -1}
              onClick={() => setDrawerOpen(false)}
              className="block w-full rounded-xl bg-text px-4 py-2.5 text-center text-sm font-semibold text-bg"
            >
              Hire Me
            </a>
            <div className="flex items-center justify-between px-1">
              <span className="text-xs text-(--muted)">Theme</span>
              <ThemeToggle />
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

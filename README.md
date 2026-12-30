# Nahid Portfolio

> **"Don't just read my CV. Test my work."**

A responsive, proof-based Full Stack Developer portfolio built with **Next.js (App Router)**, **JavaScript**, and **Tailwind CSS**. Designed to highlight real projects, clear engineering decisions, and recruiter-friendly navigation with seamless Dark/Light theme support.

---

## Key Features

- **Dark & Light Mode Toggle**
  - Defaults to a sleek dark theme with an instant Light/Dark toggle.
  - Persists user preference using `localStorage` and applies the theme before first paint via an inline initialization script in `app/layout.js` to prevent flash of unstyled content (FOUC).
- **Responsive Navigation (`components/Header.jsx`)**
  - **Tablet & Desktop (`md:` and up):** Centered floating pill navbar with scroll shadow, brand monogram (`NH` / `N. HOQUE`), section links, and `Hire Me` CTA.
  - **Mobile (`< md`):** Compact `Menu` trigger opening a slide-out sidebar drawer with smooth transitions, backdrop click close, `Escape` key support, body scroll lock, and `inert`-based focus management to keep accessibility clean.
- **Custom Branding & Favicon**
  - Custom `NH` monogram logo styled with a blue accent gradient ring (`#89AACC` → `#4E85BF`).
  - Ready for custom favicon/tab icons (`app/icon.*` or `public/images/`).
- **Modular Sections**
  - **Hero:** Eyebrow tagline, name, role, summary, and quick action CTAs (WhatsApp, Email, CV placeholder).
  - **Selected Works (`02 // Archive`):** Structured project case studies featuring problem, solution, tech stack, and live/repo links.
  - **Career Trajectory (`03 // System.Log(History)`):** Vertical stacked timeline separating **Work History**, **Education History**, and additional notes.
  - **Contact (`04 // Initiate Sequence`):** Direct contact channels (Email, WhatsApp, GitHub, LinkedIn) alongside a clean inquiry form with `mailto:` fallback.
  - **Footer:** Compact identity, navigation links, presence, and copyright.
- **Interview-Ready JavaScript Codebase**
  - Built intentionally with **JavaScript** (no TypeScript) so every file, component, and helper can be clearly explained and maintained.

---

## Tech Stack

- **Framework:** Next.js (App Router, Turbopack)
- **Language:** JavaScript (React)
- **Styling:** Tailwind CSS with CSS custom properties (`:root` / `[data-theme="dark"]` / `[data-theme="light"]`)
- **Typography:** `Inter` (`--font-body`) & `Instrument Serif` (`--font-display`) via `next/font/google`
- **Icons / Assets:** Custom `NH` monogram SVG / transparent logo asset

---

## Project Structure

```text
nahid-portfolio/
├── app/
│   ├── globals.css          # Theme tokens (Dark/Light), Tailwind mappings, smooth scroll
│   ├── layout.js            # RootLayout, fonts, metadata, themeInitScript
│   └── page.js              # Main landing page assembling all sections
├── components/
│   ├── Header.jsx           # Floating pill navbar (desktop) + accessible slide-out sidebar (mobile)
│   ├── ThemeToggle.jsx      # Dark/Light theme switcher synced with localStorage
│   ├── Hero.jsx             # Introduction, role, summary, and primary CTAs
│   ├── SelectedWorks.jsx    # Project archive cards (Problem, Solution, Tech, Links)
│   ├── CareerTrajectory.jsx # Vertical Work History & Education timeline
│   ├── ContactSection.jsx   # Direct links + mailto-backed inquiry form
│   └── Footer.jsx           # Footer links & social presence
├── content/
│   ├── profile.js           # Personal info, summary, visa status, languages & contact links
│   └── projects.js          # Project entries (RAY Clinic, Sandbox Portfolio, etc.)
├── public/
│   └── images/              # Logo / favicon / media assets
├── next.config.mjs          # Next.js configuration
└── package.json
```

---

## What Has Been Completed

- [x] Project architecture switched to **Next.js (App Router) + JavaScript + Tailwind CSS**.
- [x] Global design tokens and Dark/Light color system in `app/globals.css`.
- [x] Fonts (`Inter`, `Instrument Serif`), metadata, and flash-free theme script in `app/layout.js`.
- [x] `ThemeToggle.jsx` with `localStorage` persistence.
- [x] `Header.jsx` with desktop pill navbar, mobile slide-out sidebar, keyboard (`Escape`) close, and `inert` accessibility handling.
- [x] Custom `NH` brand logo integration and transparent favicon preparation.
- [x] `content/profile.js` drafted with verified details (Name, Role, Experience, Location, Visa Status, Languages, Contact links).
- [x] Portfolio sections built: `Hero`, `SelectedWorks`, `CareerTrajectory` (vertical layout), `ContactSection`, and `Footer`.
- [x] Browser hydration warning diagnosis (`cz-shortcut-listen` extension check) and React `aria-hidden` focus warning resolved.

---

## Pending / Next Steps

- [ ] Attach finalized `cv.pdf` and replace the CV placeholder in `content/profile.js`.
- [ ] Add 3rd project details and measured outcomes to `content/projects.js`.
- [ ] Finalize Work History & Education data directly in `content/profile.js` / `app/page.js`.
- [ ] Place transparent logo/favicon inside `app/` (`icon.png` / `icon.svg`) and `public/images/`.
- [ ] Verify production build (`npm run build`) and deploy to Vercel.
- [ ] *(Planned)* EN/AR RTL switch, honest Job Match engine (no fake percentages), and separate Saudi booking demo.

---

## Local Setup & Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the site.

> **Tip:** The small floating `N` badge in the bottom-left corner appears **only in local development** (Next.js Dev Tools) and is automatically hidden in production builds.

---

## Contact

- **Name:** Nahidul Hoque — Full Stack Developer
- **Location:** Riyadh, Saudi Arabia
- **Email:** [nahidalhaque849@gmail.com](mailto:nahidalhaque849@gmail.com)
- **WhatsApp:** [+966 53 360 8416](https://wa.me/966533608416)
- **GitHub:** [github.com/Nahid-Ul-Haque](https://github.com/Nahid-Ul-Haque)
- **LinkedIn:** [linkedin.com/in/nahid-ul-hoque](https://www.linkedin.com/in/nahid-ul-hoque/)
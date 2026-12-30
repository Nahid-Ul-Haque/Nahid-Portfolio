export const projects = [
  {
    id: "ray-clinic",
    code: "01",
    name: "RAY Clinic",
    category: "Bilingual Healthcare Platform",
    summary:
      "Bilingual (EN/AR) clinic booking platform with RBAC (PATIENT, DOCTOR, ADMIN), HttpOnly signed session cookies, server-side Asia/Riyadh slot validation, Prisma transactions, audit logging, and database-level overlap protection.",
    problem:
      "Clinic booking workflows often risk double-booked slots, weak role boundaries, and inconsistent timezone handling across bilingual teams.",
    solution:
      "Built a bilingual (EN/AR) clinic booking platform with RBAC, HttpOnly signed session cookies, server-side Asia/Riyadh slot validation, Prisma transactions, audit logging, and database-level overlap protection.",
    role: "Full Stack Developer",
    result: "TODO_ADD_REAL_MEASURED_RESULT",
    tech: [
      "Next.js (App Router)",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "RBAC",
      "SAR Billing Snapshot",
    ],
    liveUrl: "https://ray-clinic.vercel.app/",
    codeUrl: "https://github.com/Nahid-Ul-Haque/Ray-Clinic.git",
    screenshotTodo: "TODO_ADD_SCREENSHOT",
  },
  {
    id: "sandbox-portfolio",
    code: "02",
    name: "Sandbox Portfolio",
    category: "Interactive Engineering Archive",
    summary:
      "Interactive Next.js (App Router, JavaScript) portfolio with a single-source-of-truth catalog, ADR documentation, /api/ping health telemetry, a guarded /api/ask endpoint, and a live token-bucket rate limiter sandbox.",
    problem:
      "Static portfolios rarely let reviewers inspect engineering trade-offs, health checks, or rate-limiting behavior without setting up a full backend.",
    solution:
      "Built an interactive Next.js (App Router, JavaScript) portfolio with a single-source-of-truth catalog, ADR documentation, /api/ping health telemetry, a guarded /api/ask endpoint, and a live token-bucket rate limiter sandbox.",
    role: "Full Stack Developer",
    result: "TODO_ADD_REAL_MEASURED_RESULT",
    tech: [
      "Next.js (App Router)",
      "JavaScript",
      "Route Handlers",
      "Rate Limiting",
      "ADR",
    ],
    liveUrl: "https://sandbox-portfolio-chi.vercel.app/",
    codeUrl: "https://github.com/Nahid-Ul-Haque/Sandbox-Portfolio.git",
    screenshotTodo: "TODO_ADD_SCREENSHOT",
  },
  {
    id: "project-3-pending",
    code: "03",
    name: "TODO_PROJECT_3",
    category: "Pending Case Study",
    summary: "TODO_ADD_SUMMARY",
    problem: "TODO_ADD_PROBLEM",
    solution: "TODO_ADD_SOLUTION",
    role: "Full Stack Developer",
    result: "TODO_ADD_REAL_MEASURED_RESULT",
    tech: [],
    liveUrl: null,
    codeUrl: null,
    screenshotTodo: "TODO_ADD_SCREENSHOT",
  },
];

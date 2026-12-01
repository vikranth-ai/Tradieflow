# TradieFlow - Agent Guide & Operational Manual

Full-stack job management application for tradespeople in Port Macquarie & Mid North Coast, NSW.

## 1. Project Architecture

The project is structured as a decoupled full-stack TypeScript workspace:

- **Frontend (`frontend/`):** React 18/19, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), Framer Motion / Motion, Lucide icons. Runs on port **8443**.
- **Backend (`backend/`):** Node.js, Express, TypeScript (NodeNext/ES2022), CORS, dotenv. Runs on port **5001**.
- **Tooling & Environment:** Python virtual environment (`.venv/`) for utility scripts, `.mise.toml` for toolchain versions, and root-level orchestration scripts.

---

## 2. Development Servers & Execution

### Starting the Services:
- **Frontend Dev Server:**
  ```bash
  npm run dev:frontend
  # or: cd frontend && npm run dev
  ```
  URL: http://localhost:8443/

- **Backend API Server:**
  ```bash
  npm run dev:backend
  # or: cd backend && npm run dev
  ```
  URL: http://localhost:5001/ (Health check: `/api/health`)

- **Python Virtual Environment:**
  ```bash
  source .venv/bin/activate
  ```

---

## 3. Canonical Project Structure

```
Tradie-flow/
├── frontend/
│   ├── src/main.tsx            — React DOM entrypoint; imports index.css & mounts App.tsx
│   ├── src/App.tsx             — Responsive router (Mobile App on mobile, WebDashboard on desktop)
│   ├── src/index.css           — Global CSS entrypoint, Tailwind CSS v4 import, and desktop base layers
│   ├── src/webview/            — Desktop Web Dashboard (WebDashboard.tsx, components/, data.ts)
│   ├── src/mobileview/         — Native Mobile App (App.tsx, Dashboard, Jobs, Quotes, Customers, Settings)
│   ├── index.html              — Vite HTML shell with <title>Tradieflow</title>
│   ├── package.json            — Client dependencies, build & dev scripts
│   ├── tsconfig.json           — TypeScript client configuration with @ alias
│   ├── vite.config.ts          — Vite config with React, Tailwind v4 (@tailwindcss/vite), and port 8443
│   ├── .env                    — Frontend env (PORT=8443, VITE_API_URL=http://localhost:5001/api)
│   └── .mise.toml              — Node/pnpm version pins
│
├── backend/
│   ├── src/index.ts            — Express entrypoint (port 5001, CORS, health endpoint)
│   ├── src/config/             — Database and service configurations
│   ├── src/controllers/        — Request controllers (Auth, Jobs, Customers, Quotes, Invoices)
│   ├── src/middleware/         — Auth verification & error handling
│   ├── src/models/             — Database schemas and data models
│   ├── src/routes/             — API endpoint definitions (/api/...)
│   ├── src/services/           — Core business logic & calculations
│   ├── src/types/              — Shared TypeScript type declarations
│   ├── src/utils/              — Helper functions & loggers
│   ├── package.json            — Backend dependencies & tsx watch dev scripts
│   ├── tsconfig.json           — Backend TypeScript config (NodeNext/ES2022)
│   └── .env                    — Backend env (PORT=5001, CLIENT_URL=http://localhost:8443)
│
├── docs/
│   ├── AGENTS.md               — This operational guide
│   ├── FILESTRUCTURE.md        — Detailed structural and component inventory
│   ├── IMPLEMENTATION.md       — Complete technical changelog & implementation log
│   └── PROJECT_PLAN.md         — Business requirements, Phase 1 MVP, and Phase 2 roadmap
│
├── .venv/                      — Python virtual environment
├── .env                        — Consolidated root environment configuration
├── .gitignore                  — Git rules for env files, venv, and build artifacts
└── package.json                — Root convenience runners (dev:frontend, dev:backend)
```

---

## 4. Styling & Tailwind CSS v4 Guidelines

- **Tailwind CSS v4:** Driven via `@tailwindcss/vite` in `frontend/vite.config.ts`.
- **Global Styles:** `frontend/src/index.css` imports Tailwind with `@import "tailwindcss";`.
- **CSS Cascade:** Tailwind emits utility classes in `@layer utilities`. Put global element resets and defaults inside `@layer base { ... }` so utility classes on those elements apply properly.
- **No Config File Needed:** Tailwind v4 automatically discovers classes across JSX/TSX; no `tailwind.config.js` or `postcss.config.js` is required.

---

## 5. Domain Rules & Core Workflow

1. **Customer Management:** Store customers with contact details & job address. Check for duplicates.
2. **Quotation Generation:** Use quick templates (Electrical, Plumbing, Carpentry). Line items must separate Labour and Materials, automatically calculating subtotal, **10% Australian GST**, and Total.
3. **Job Scheduling:** Scheduled jobs must record start time, duration, and guard against collision.
4. **Invoice Generation:** Convert accepted quotes/completed jobs directly into invoices.
5. **Payment Recording:** Offline/manual payment entry (Cash, Direct Bank Transfer, Card via terminal) with live remaining balance calculation.
6. **Data Isolation:** Every record belongs to an authenticated tradesperson account.

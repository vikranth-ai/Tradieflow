# TradieFlow - Comprehensive File Structure & Component Inventory

Detailed repository structure, component layout, and design system mapping for TradieFlow.

---

## 1. Root Repository Structure

```
Tradie-flow/
├── frontend/                     # Client application (React + Vite + Tailwind v4)
├── backend/                      # API server (Node.js + Express + TypeScript)
├── docs/                         # Project specifications and architecture logs
│   ├── AGENTS.md                 # Agent operational manual & workflow rules
│   ├── FILESTRUCTURE.md          # Complete structural inventory (this file)
│   ├── IMPLEMENTATION.md         # Detailed technical changelog of all tasks
│   └── PROJECT_PLAN.md           # Business requirements & MVP implementation plan
├── .venv/                        # Python virtual environment (Python 3.13)
├── .env                          # Central consolidated environment variables
├── .env.example                  # Central environment template
├── .gitignore                    # Universal version control exclusion list
└── package.json                  # Root orchestration runners (dev:frontend, dev:backend)
```

---

## 2. Frontend Structure (`frontend/`)

```
frontend/
├── public/                       # Static public assets
│   └── favicon.png               # Browser tab icon
├── src/                          # Application source code
│   ├── webview/                  # Desktop / Web Dashboard (Unchanged existing code)
│   │   ├── components/           # UI widgets (Header, JobsTable, RevenueChart, Sidebar, etc.)
│   │   ├── data.ts               # Trade mock data & fixtures
│   │   ├── WebDashboard.tsx      # Full-featured 8-module desktop web dashboard
│   │   └── index.tsx             # Webview exports
│   ├── mobileview/               # Mobile Application
│   │   ├── App.tsx               # Mobile app coordinator, auth flow & route matcher
│   │   ├── Dashboard.tsx         # Mobile dashboard with metrics, agenda & quick quotes
│   │   ├── dashboard.css         # Mobile dashboard styles
│   │   ├── Jobs.tsx              # Mobile jobs list, creation & status action sheets
│   │   ├── jobs.css              # Mobile jobs styles
│   │   ├── Quotes.tsx            # Mobile quote builder, trade templates & share sheet
│   │   ├── quotes.css            # Mobile quotes styles
│   │   ├── Customers.tsx         # Mobile customer directory, add customer & detail cards
│   │   ├── customers.css         # Mobile customer styles
│   │   ├── Settings.tsx          # Mobile business details, branding & default terms
│   │   ├── settings.css          # Mobile settings styles
│   │   ├── index.css             # Mobile shell variables, themes & auth styling
│   │   └── index.tsx             # Mobileview entrypoint
│   ├── App.tsx                   # Responsive router: renders Mobile App on mobile, WebDashboard on desktop
│   ├── index.css                 # Global CSS variables, Tailwind CSS v4 import, layer resets
│   └── main.tsx                  # React 18/19 DOM mounting entrypoint
├── .env                          # Frontend environment (PORT=8443, VITE_API_URL=http://localhost:5001/api)
├── .env.example                  # Frontend environment template
├── .mise.toml                    # Toolchain versions (Node & pnpm)
├── index.html                    # HTML shell (<title>Tradieflow</title>)
├── package.json                  # Dependencies: motion, react, lucide-react, @tailwindcss/vite
├── tsconfig.json                 # TypeScript compiler configuration (ES2022, bundler, @ alias)
└── vite.config.ts                # Vite dev server configuration (port 8443, host: true)
```

### Modular Views in `frontend/src/App.tsx`:
1. **Dashboard View (`"dashboard"`):**
   - 4 Top-level KPI cards (Total Customers, Jobs in Progress, Completed Jobs, Quotes Awaiting).
   - Invoices breakdown (Invoices Sent, Unpaid Invoices, Overdue with quick reminder action).
   - Upcoming Jobs schedule with tab switching (`Today`, `This week`, `Next 7 days`).
   - Monthly mini-calendar widget showing scheduled days.
   - Quotations awaiting response widget with follow-up action.
   - Live activity timeline.
2. **Jobs View (`"jobs"`):**
   - Interactive Kanban board with drag-and-drop between status columns (`New`, `Scheduled`, `In Progress`, `Completed`).
   - List view with multi-column sorting and filtering.
   - Job Drawer modal for adding/editing job details, linking to customer, and scheduling.
3. **Customers View (`"customers"`):**
   - Searchable customer cards and directory.
   - Add/edit customer drawer with validation.
   - Customer profile history view combining past jobs, quotations, invoices, and activity timeline.
4. **Quotations View (`"quotations"`):**
   - Quote builder with pre-built trade templates (Electrical, Plumbing, Carpentry).
   - Line-item editor separating Labour and Materials.
   - Automatic subtotal, Australian 10% GST, and Grand Total calculation.
   - Status lifecycle (`Draft`, `Sent`, `Accepted`, `Rejected`, `Expired`).
5. **Invoices View (`"invoices"`):**
   - Convert completed jobs directly into itemized invoices.
   - Status tracking (`Draft`, `Sent`, `Partially Paid`, `Paid`, `Overdue`).
   - Manual payment recording modal (EFT, Cash, Card) with live remaining balance calculation.
6. **Calendar View (`"calendar"`):**
   - Full monthly and weekly job scheduling calendar.
   - Schedule collision warning for overlapping trade bookings.
7. **Settings View (`"settings"`):**
   - Business profile (Business Name, ABN, Trade License, Phone, Address, Logo).
   - Default quotation/invoice notes and GST tax configuration.
8. **Authentication Flow (`"auth"`):**
   - Trade login, registration, and forgot-password screens.

---

## 3. Backend Structure (`backend/`)

```
backend/
├── src/
│   ├── config/                   # Configuration loaders (DB, environment, constants)
│   ├── controllers/              # HTTP request handlers
│   │   ├── authController.ts     # Trade user registration, login, token refresh
│   │   ├── customerController.ts # Customer CRUD, search, duplicate check
│   │   ├── jobController.ts      # Job management & status transitions
│   │   ├── quoteController.ts    # Quotations, line items, and GST calculations
│   │   └── invoiceController.ts  # Invoices & manual payment records
│   ├── middleware/               # Express middleware
│   │   ├── auth.ts               # JWT token verification & multi-tenant scoping
│   │   ├── errorHandler.ts       # Centralized error formatter
│   │   └── validate.ts           # Schema validation helpers
│   ├── models/                   # Schemas & data contracts
│   ├── routes/                   # Router definitions
│   │   ├── authRoutes.ts         # /api/auth
│   │   ├── customerRoutes.ts     # /api/customers
│   │   ├── jobRoutes.ts          # /api/jobs
│   │   ├── quoteRoutes.ts        # /api/quotes
│   │   └── invoiceRoutes.ts      # /api/invoices
│   ├── services/                 # Core domain logic & calculation engines
│   ├── types/                    # Shared TypeScript interfaces
│   ├── utils/                    # Utility helpers, logger, date formatters
│   └── index.ts                  # Express server entrypoint (port 5001, CORS, health endpoint)
├── .env                          # Backend environment (PORT=5001, CLIENT_URL=http://localhost:8443)
├── .env.example                  # Backend environment template
├── package.json                  # Dependencies: express, cors, dotenv, tsx, typescript
├── tsconfig.json                 # TypeScript backend configuration (NodeNext, ES2022)
└── README.md                     # Backend setup & architecture overview
```

---

## 4. Animation & Motion Design Specs

| UI Element | Animation Type | Duration / Easing | Library |
|---|---|---|---|
| **Sidebar Entry** | Slide-in from left (`x: -240 ➔ 0`) + stagger children | 400ms, Spring (stiffness: 260, damping: 28) | Motion |
| **Active Nav Pill** | Smooth layout transition across menu items | 300ms, `layoutId="nav-pill"`, easeInOut | Motion |
| **Stat Cards** | Spring up from bottom (`y: 32 ➔ 0`) + hover elevation | 500ms, Spring (stiffness: 240, damping: 22) | Motion |
| **Card Accent Bars** | Scale-in from left (`scaleX: 0 ➔ 1`) | 600ms, ease `[0.22, 1, 0.36, 1]` | Motion |
| **Revenue Chart** | Polyline path length draw-on (`pathLength: 0 ➔ 1`) | 900ms, ease `[0.22, 1, 0.36, 1]` | Motion |
| **Chart Area Fill** | Fade-in with SVG gradient | 600ms, easeInOut | Motion |
| **Kanban Cards** | Drag-and-drop feedback + smooth repositioning | Native HTML5 Drag + CSS transitions | Native / CSS |
| **Drawer Modals** | Slide in from right (`x: 100% ➔ 0%`) + scrim fade | 300ms, cubic-bezier `(0.16, 1, 0.3, 1)` | CSS / React |
| **Action Buttons** | Spring feedback on hover (`y: -1px`) & tap (`scale: 0.97`) | Instant spring | Motion / CSS |

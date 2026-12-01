# TradieFlow - Project Implementation Plan

**Region Focus:** Port Macquarie and Mid North Coast, NSW, Australia  
**Target Users:** Electricians, plumbers, carpenters, painters, sole traders, and small trade teams  
**Primary Goal:** Mobile-first job management & administrative workflow application

---

## 1. End-to-End Core Workflow

```
[Customer Request] 
       │
       ▼
[1. Add Customer] ──────► Store name, phone, email, job address
       │
       ▼
[2. Create Quote] ──────► Quick templates, labour & materials, 10% GST calculation
       │
       ▼
[3. Send to Client] ────► Status: Draft ➔ Sent ➔ Accepted / Rejected
       │ (Accepted)
       ▼
[4. Schedule Job] ──────► Calendar view, date/time/duration, collision warning
       │
       ▼
[5. Complete Work] ─────► Status: Scheduled ➔ In Progress ➔ Completed
       │
       ▼
[6. Generate Invoice] ──► Auto-populate from Job/Quote, line items, balance
       │
       ▼
[7. Record Payment] ────► Manual payment entry (Cash/EFT), balance update
       │
       ▼
[8. Customer History] ──► Unified profile: timeline of jobs, quotes, invoices, payments
```

---

## 2. Phase 1 – MVP Features Breakdown

### Feature 1: Authentication & Multi-Tenancy
- User Registration, Login, Logout, Forgot Password
- Password hashing (bcrypt) and JWT token-based authentication
- Strict business-level data isolation (each tradesperson only accesses their records)

### Feature 2: Business Profile
- Business name, ABN, phone, email, physical address
- Business logo / brand identity
- Default quotation and invoice notes, terms, and default GST rates (10% AU)

### Feature 3: Customer Management
- Add, view, edit, search, and archive customers
- Fields: Full name, phone number, email, service address, notes
- Accidental duplicate prevention (check phone/email)
- Quick selection during quote/job creation

### Feature 4: Job Management
- Create job linked directly to a customer (or from an accepted quote)
- Fields: Title, description, address, estimated cost, scheduled date/time, priority
- Status tracking: `New/Pending`, `Scheduled`, `In Progress`, `Completed`, `Cancelled`
- Kanban board and list views with multi-criteria filtering

### Feature 5: One-Tap Quotation Creation
- Customer selection & pre-filled job site address
- Pre-built editable templates (Electrical, Plumbing, Carpentry, General Handyman)
- Itemized line items: Labour (hours x rate) and Materials (quantity x unit price)
- Subtotal, 10% Australian GST calculation, and Grand Total
- Status workflow: `Draft` ➔ `Sent` ➔ `Accepted` ➔ `Rejected` / `Expired`
- Printable / downloadable PDF quotation view & sharing actions

### Feature 6: Job Scheduling & Calendar
- Interactive in-app calendar (Month, Week, Day views)
- Job date, start time, expected duration
- Quick drag/reschedule capabilities
- Schedule collision / overlap warning for the sole trader

### Feature 7: Invoice Generation & Manual Payments
- 1-click invoice creation from completed Job / accepted Quote
- Line items, subtotal, GST, total due
- Status lifecycle: `Draft`, `Sent`, `Partially Paid`, `Paid`, `Overdue`, `Cancelled`
- Manual payment recording (Direct Bank Transfer, Cash, Card via external terminal)
- Running balance calculation (Total Due - Paid = Outstanding)

### Feature 8: Business Dashboard
- Metric KPI cards: Total Customers, Active Jobs, Completed Jobs, Quotes Awaiting
- Invoices & Cashflow metrics: Sent, Unpaid, Overdue amounts
- Quick Upcoming Schedule widget for today / this week
- Recent business activity stream

### Feature 9: Comprehensive Customer History
- Central customer profile page showing:
  - Linked quotes (with statuses)
  - Linked jobs (with history)
  - Linked invoices and payment receipts
  - Activity timeline of interactions and status transitions

### Feature 10: Notifications & Reminders
- In-app notification center for upcoming jobs, overdue invoices, and quote acceptances
- Email reminder stubs for scheduled jobs

---

## 3. System Architecture

```
Tradie-flow/
├── frontend/                     # React 18/19, Vite, Tailwind CSS v4, Motion
│   ├── src/
│   │   ├── App.tsx               # Main SPA shell & modular views
│   │   ├── components/           # Reusable UI widgets, charts & cards
│   │   ├── data.ts               # Mock / sample trades data
│   │   └── main.tsx              # React mounting & root styling
│   └── vite.config.ts            # Vite 8443 dev server + Tailwind v4
│
├── backend/                      # Node.js, Express, TypeScript REST API
│   ├── src/
│   │   ├── config/               # DB connection (MongoDB / PostgreSQL)
│   │   ├── controllers/          # Auth, Customer, Job, Quote, Invoice controllers
│   │   ├── middleware/           # JWT auth verification, error handler
│   │   ├── models/               # Data schemas & validation
│   │   ├── routes/               # Express API endpoints (/api/v1/...)
│   │   ├── services/             # Core business calculations & workflows
│   │   ├── types/                # Shared TypeScript contracts
│   │   └── index.ts              # API server entrypoint (Port 5000)
│   └── package.json
│
├── docs/                         # Specifications & roadmap
│   └── PROJECT_PLAN.md
└── .env                          # Central environment configuration
```

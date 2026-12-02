# System Architecture — TradieFlow

**Document Status:** Architectural Specification (Aligned with `PRD.md` v1.0.0 & `DESIGN.md`)  
**Target Release:** Phase 1 — Minimum Viable Product (MVP) with Phase 2 Scalability Path  
**Domain:** Trade Services & Field Job Management (Australia, AUD, 10% GST)

---

## 1. Architectural Philosophy & System Overview

TradieFlow is designed around a **modular monolith** architecture: one responsive Single Page Application (SPA) communicating over HTTPS with one stateless REST API backed by one primary relational database.

This directly serves the core product constraints:
- **Speed & Reliability on Site:** Mobile-first web UX with sub-1.5s First Contentful Paint on 4G (`PRD` NFR-1.1), single-handed 44–48px touch controls (`DESIGN.md` §1.3), and minimal network round-trips.
- **Operational Simplicity:** Zero microservices, zero distributed transactions, zero message brokers, and zero redundant infrastructure in Phase 1.
- **Financial & Tenant Integrity:** Server-authoritative 10% AU GST math, atomic document conversions (Quote ➔ Job ➔ Invoice ➔ Payment), and strict single-owner multi-tenant data isolation (`businessId`).

```text
+-------------------------------------------------------------------+
|                        Client Tier (Browser)                      |
|  React + TypeScript + Vite SPA (MobileView <640px | WebView >=640) |
|  Design Tokens (theme.css) | Client Print CSS (A4 Quotes/Invoices) |
+---------------------------------+---------------------------------+
                                  | HTTPS / JSON (/api)
                                  v
+-------------------------------------------------------------------+
|                   Application Tier (Modular Monolith)             |
|  Express + TypeScript API Server                                  |
|  [CORS / Helmet / Rate Limit] -> [JWT Auth & Tenant Context] ->   |
|  [Zod Validation] -> [Controllers] -> [Domain Services]           |
+---------------------------------+---------------------------------+
                                  | Parameterized SQL / Pool
                                  v
+-------------------------------------------------------------------+
|                         Data Tier                                 |
|  PostgreSQL (ACID Transactions, Numeric/Cent Precision, FKs)      |
+-------------------------------------------------------------------+
```

---

## 2. Recommended Tech Stack & Reasoning

### 2.1 Phase 1 MVP Stack

| Layer | Choice | Reasoning |
|---|---|---|
| **Frontend Framework** | **React 18 + TypeScript + Vite 6** | Matches the existing codebase (`frontend/`), offers fast HMR and optimized code-splitting (`React.lazy` for secondary routes), and avoids SSR hydration overhead for an authenticated dashboard app. |
| **Styling & Design System** | **Central CSS Design Tokens (`theme.css`) + Tailwind CSS v4** | Enforces `DESIGN.md` semantic tokens (`--ink-*`, `--paper-*`, `--orange-500`, status pairs, spacing scale) as the single source of truth across WebView and scoped `.mobileview-root` styles without runtime CSS-in-JS cost. |
| **Typography & Icons** | **Self-hosted Archivo (600, 700) & Public Sans (400, 500, 600) WOFF2 + Lightweight SVGs** | Preloading only Public Sans 400 and Archivo 700 (`<= 5` WOFF2 files) satisfies `DESIGN.md` §4.1 and keeps First Contentful Paint under 1.5s on 4G. |
| **PDF / Document Export** | **Browser Print Stylesheets (`@media print` + `window.print()`)** | Resolves `PRD` Decision #2 & `DESIGN.md` §16.3. Avoids running headless Chromium/Puppeteer on the server, lowering memory usage, latency, and hosting cost. |
| **Backend Runtime** | **Node.js + Express + TypeScript** | Matches the initialized `backend/` workspace, shares TypeScript domain interfaces/validation contracts with `frontend/`, and provides predictable, low-overhead REST endpoints. |
| **Database & Data Access** | **PostgreSQL + Prisma ORM (or lightweight typed SQL query layer)** | Resolves `PRD` Decision #1. TradieFlow is strictly relational (`Business -> Customer -> Quote -> Job -> Invoice -> Payment`) and financial. PostgreSQL enforces foreign-key tenant boundaries, unique sequential codes, exact fixed-point decimal math, and ACID transactions when converting jobs to invoices or reconciling partial payments. *(Note: While `PRD.md` mentions a MongoDB starter note, PostgreSQL is strongly recommended over MongoDB for financial ledger integrity and relational timelines.)* |
| **Validation & Security** | **Zod, `bcrypt` (cost >= 10), `jsonwebtoken`, `helmet`, `cors`, `express-rate-limit`** | Lightweight, battle-tested libraries covering `PRD` NFR-2.1–2.4 with minimal dependency surface. |

### 2.2 MVP vs. Phase 2 Technology Boundaries

| Capability | Phase 1 MVP | Phase 2 Scalability Addition |
|---|---|---|
| **Compute Topology** | Single Express process + static CDN/Vite bundle | Stateless horizontal Express replicas behind a load balancer |
| **Background Jobs** | Synchronous request handling | Lightweight DB-backed job queue (e.g., `pg-boss`) for async emails, SMS, and accounting sync |
| **File Storage** | Business logo stored as small validated asset / data URL or local disk/DB metadata | S3-compatible object storage (e.g., AWS S3 / Cloudflare R2) with pre-signed URLs for site photos & logos |
| **PDF Generation** | Client-side `@media print` A4 layout | Optional server-side PDF worker if automated email attachments require server-rendered PDFs |
| **Caching** | PostgreSQL indexes + client state | Short-TTL Redis cache only if dashboard aggregation queries become hot under load |

---

## 3. Frontend & Backend Architecture

### 3.1 Frontend Architecture

The frontend is a mobile-first SPA serving two cohesive viewport experiences from shared domain data and centralized tokens:

1. **Responsive View Architecture:**
   - **MobileView (`<= 640px`):** Thumb-first bottom navigation bar (`Dashboard`, `Jobs`, `Quotes`, `Customers`, `Calendar`, `Settings`), bottom-sheet modals for quick status/payment/reschedule updates, `44px–48px` minimum tap targets, and `.mobileview-root` CSS scoping so mobile rules never bleed into desktop layouts.
   - **WebView (`640px–1023px` icon rail, `1024px+` 240px sidebar):** Multi-column workspace with drag-and-drop Kanban board, sortable tables, side drawers, and split-column quote/invoice document builders.
2. **Design System & Component Discipline (`DESIGN.md`):**
   - Components consume semantic tokens (`--text-primary`, `--surface-raised`, `--action-primary`, `--status-*`) rather than raw hex values.
   - Reusable domain primitives shared across modules: `StatusChip` (colour + icon + text), `LineItemRow` (shared by Quotes and Invoices), `FormField` (persistent label, helper, inline error), `StatStrip`, `Timeline`, and `DocumentPreview`.
   - Formatting utilities enforce Australian standards (`AUD`, `$1,250.00`, `DD/MM/YYYY` / `Tue 3 Dec`, `12-hour am/pm`, `BSB 123-456`, `ABN 12 345 678 901`).
3. **Client State & Networking:**
   - Central typed API client handles base URL (`VITE_API_URL`), credentials/token attachment, JSON error normalization, and draft preservation on session timeout (`DESIGN.md` §17.1).
   - Optimistic or fast-revalidated UI updates paired with loading skeletons (`Dashboard`, `Jobs`, `Customers`, `Quotes`), disabled action buttons with inline spinners during submission, and contextual toasts (`"Quote shared"`, `"Payment recorded"`).

### 3.2 Backend Architecture (Layered Modular Monolith)

The Express backend organizes code cleanly by architectural layer without service-to-service network hops:

1. **HTTP & Middleware Layer (`routes/`, `middleware/`):**
   - Registers versioned REST routes, applies security middleware (`helmet`, `cors`, rate limiting), authenticates JWTs, extracts `businessId`, and validates payloads via Zod schemas before reaching controllers.
2. **Controller Layer (`controllers/`):**
   - Thin translation layer: reads validated `req.body` / `req.params` / `req.query`, calls domain services with `req.user.businessId`, and returns standardized HTTP status codes and JSON payloads.
3. **Domain Service Layer (`services/`):**
   - Owns all business rules, ensuring WebView and MobileView never diverge:
     - **Pricing & GST Engine:** Calculates line totals, subtotals, `10%` AU GST, and totals in integer cents.
     - **Document Conversion Service:** Creates a `Job` from an `Accepted` `Quote`, or creates an `Invoice` from a `Completed` `Job` / `Accepted` `Quote` in a single atomic transaction.
     - **Scheduling Conflict Service:** Evaluates overlap between `(scheduledDate, startTime, durationHours)` for all non-cancelled jobs belonging to the same `businessId`.
     - **Payment & Balance Service:** Validates payment amounts, updates `amountPaid` and `balanceDue`, and transitions invoice status (`Sent` ➔ `PartiallyPaid` ➔ `Paid`, or `Overdue`).
     - **Sequence Numbering Service:** Generates unique per-tenant codes (`Q-1001`, `J-1001`, `INV-1001`).
4. **Data Access / Model Layer (`models/`):**
   - Encapsulates parameterized database queries and transaction management. Every query method requires `businessId` as an explicit first argument.

---

## 4. Data Flow

### 4.1 Request-to-Response Lifecycle

1. User triggers an action (e.g., taps **"Record payment $660.00"** on an invoice sheet).
2. Frontend disables the button, displays an inline spinner, and sends `POST /api/invoices/:id/payments` with the auth token/cookie and validated JSON payload.
3. Express pipeline runs: `helmet` ➔ `cors` ➔ `authMiddleware` (verifies JWT and sets `req.auth = { userId, businessId }`) ➔ `validate(RecordPaymentSchema)`.
4. `InvoiceController` calls `InvoiceService.recordPayment(businessId, invoiceId, payload)`.
5. `InvoiceService` executes inside a database transaction:
   - Loads `Invoice` with `WHERE id = :invoiceId AND businessId = :businessId` (prevents cross-tenant access).
   - Inserts `Payment` row (`amount`, `method`, `paymentDate`, `notes`).
   - Recomputes `amountPaid = SUM(payments.amount)` and `balanceDue = totalAmount - amountPaid` using integer cents.
   - Derives new status (`Paid` if `balanceDue === 0`, `PartiallyPaid` if `0 < balanceDue < totalAmount`).
   - Appends an activity event for the customer timeline and dashboard stream.
6. API returns `201 Created` with the updated `Invoice` and `Payment` summary.
7. Frontend closes the sheet, updates local state/cache, triggers the `$0.00` balance confirmation moment (if paid in full), and displays the `"Payment recorded"` toast.

### 4.2 Core End-to-End Business Pipeline Flow

```text
[Customer Created]
       |
       +--> [Quote (Draft)] --(Send)--> [Sent] --(Accept)--> [Accepted]
                 |                                                |
                 | (10% GST + Line Items copied)                  v
                 +----------------------------------------> [Job (New / Scheduled)]
                                                                  |
                                      (Calendar Conflict Check) --+
                                                                  v
                                                            [In Progress -> Completed]
                                                                  |
                                      (1-Click Invoice Creation) -+
                                                                  v
[Customer Timeline] <---(Activity Stream)--- [Invoice (Sent -> PartiallyPaid -> Paid)]
```

---

## 5. Folder Structure

Aligned cleanly with the existing repository layout (`frontend/`, `backend/`, `docs/`) and keeping separation of concerns simple:

```text
tradie-flow/
├── ARCHITECTURE.md               # System architecture specification (this document)
├── PRD.md                        # Product requirements specification
├── README.md                     # Setup, scripts, and repository guide
├── .env.example                  # Root environment variable template
├── package.json                  # Workspace scripts (dev, build, lint, test)
├── tsconfig.json                 # Shared TypeScript settings
├── docs/
│   ├── DESIGN.md                 # Visual tokens, UX flows, and accessibility rules
│   ├── FILESTRUCTURE.md          # Codebase layout reference
│   └── IMPLEMENTATION.md         # Phased implementation notes
├── frontend/
│   ├── index.html                # HTML shell (lang="en-AU", favicon.png, preloaded WOFF2 fonts)
│   ├── public/
│   │   ├── favicon.png           # App icon & brand mark
│   │   └── fonts/                # Self-hosted Archivo & Public Sans WOFF2 subsets
│   ├── src/
│   │   ├── main.tsx              # React root mount
│   │   ├── App.tsx               # Responsive shell & viewport switcher
│   │   ├── theme.css             # DESIGN.md primitives & semantic CSS variables
│   │   ├── index.css             # Global base, WebView styles, & @media print rules
│   │   ├── api/                  # Typed HTTP client & domain API modules
│   │   ├── shared/               # AU formatters, GST math preview, shared types/validators
│   │   ├── webview/              # Desktop/tablet application & modular screen components
│   │   │   └── components/       # Calendar, Sidebar, StatCard, Quote/Invoice drawers
│   │   └── mobileview/           # Mobile-first screens scoped under .mobileview-root
│   │       ├── navigation.ts     # Mobile screen routing context
│   │       ├── App.tsx           # Auth screens + mobile shell router
│   │       ├── Dashboard.tsx     # Business KPIs & today's schedule
│   │       ├── Jobs.tsx          # Job list, Kanban lanes, job details, status sheets
│   │       ├── Quotes.tsx        # Quote list, builder, preview/share
│   │       ├── Customers.tsx     # Directory, search, profile timeline
│   │       ├── Calendar.tsx      # Month/Week schedule & overlap reschedule sheet
│   │       └── Settings.tsx      # Business details, banking, branding, notifications
│   └── vite.config.ts
└── backend/
    ├── package.json
    ├── tsconfig.json
    ├── prisma/                   # Database schema & versioned SQL migrations (PostgreSQL)
    └── src/
        ├── index.ts              # Express app bootstrap & graceful shutdown
        ├── config/               # Validated environment & DB connection setup
        ├── middleware/           # Auth guard, Zod validation, rate limits, error handler
        ├── routes/               # Express routers mounted under /api
        ├── controllers/          # HTTP request/response handlers per domain
        ├── services/             # GST math, conflict detection, conversions, payments
        ├── models/               # Tenant-scoped database repositories
        ├── types/                # Express Request augmentation & DTOs
        └── utils/                # Money cent-math, sequential codes, password/JWT helpers
```

---

## 6. Database Interaction

### 6.1 Domain Tables & Relationships

All domain tables follow `PRD.md` §6 and enforce foreign-key referential integrity with **tenant scoping via `businessId`**:

| Entity | Key Columns | Constraints & Indexes |
|---|---|---|
| **Business / User** | `id` (UUID PK), `email`, `passwordHash`, `name`, `businessName`, `abn`, `tradeLicense`, `phone`, `address`, `bsb`, `accountNumber`, `paymentTermsDays`, `defaultNotes`, `defaultTaxRate` | `UNIQUE(email)` |
| **PasswordResetToken** | `id` (UUID PK), `userId` (FK), `tokenHash`, `expiresAt`, `usedAt` | `INDEX(userId)`, `INDEX(tokenHash)` |
| **Customer** | `id` (UUID PK), `businessId` (FK), `name`, `company`, `phone`, `email`, `serviceAddress`, `billingAddress`, `notes`, `isArchived` | `INDEX(businessId, isArchived)`, `INDEX(businessId, name)`, `INDEX(businessId, phone)` |
| **Quote** | `id` (UUID PK), `businessId` (FK), `customerId` (FK), `quoteNumber`, `title`, `status`, `subtotalCents`, `taxCents`, `totalCents`, `gstEnabled`, `notes`, `terms`, `expiryDate` | `UNIQUE(businessId, quoteNumber)`, `INDEX(businessId, status, expiryDate)`, `INDEX(businessId, customerId)` |
| **QuoteLineItem** | `id` (UUID PK), `quoteId` (FK), `type` (`Labour` \| `Material`), `description`, `quantity`, `unitPriceCents`, `lineTotalCents`, `sortOrder` | `INDEX(quoteId, sortOrder)` |
| **Job** | `id` (UUID PK), `businessId` (FK), `customerId` (FK), `quoteId` (FK nullable), `jobCode`, `title`, `description`, `siteAddress`, `scheduledDate`, `startMinutes`, `durationMinutes`, `status`, `estimatedCostCents` | `UNIQUE(businessId, jobCode)`, `INDEX(businessId, scheduledDate)`, `INDEX(businessId, status)`, `INDEX(businessId, customerId)` |
| **Invoice** | `id` (UUID PK), `businessId` (FK), `customerId` (FK), `jobId` (FK nullable), `quoteId` (FK nullable), `invoiceNumber`, `status`, `issueDate`, `dueDate`, `subtotalCents`, `taxCents`, `totalCents`, `amountPaidCents`, `balanceDueCents` | `UNIQUE(businessId, invoiceNumber)`, `INDEX(businessId, status, dueDate)`, `INDEX(businessId, customerId)` |
| **InvoiceLineItem** | `id` (UUID PK), `invoiceId` (FK), `description`, `quantity`, `unitPriceCents`, `lineTotalCents`, `sortOrder` | `INDEX(invoiceId, sortOrder)` |
| **Payment** | `id` (UUID PK), `businessId` (FK), `invoiceId` (FK), `paymentDate`, `amountCents`, `method` (`EFT` \| `Cash` \| `Card` \| `Cheque`), `notes` | `INDEX(businessId, invoiceId, paymentDate)` |
| **ActivityLog** | `id` (UUID PK), `businessId` (FK), `customerId` (FK nullable), `entityType`, `entityId`, `action`, `summary`, `createdAt` | `INDEX(businessId, createdAt DESC)`, `INDEX(businessId, customerId, createdAt DESC)` |

### 6.2 Integrity & Query Rules

- **Zero Floating-Point Money Errors (`PRD` NFR-3.2):** Persist monetary fields as integer cents (`BIGINT`/`INTEGER`) or exact `DECIMAL(12,2)` in PostgreSQL, computing `taxCents = Math.round(subtotalCents * 0.10)` server-side.
- **Transactional Mutations:** Quote creation/update with line items, `Job -> Invoice` generation, `Payment` recording + balance update, and sequential numbering counters (`SequenceCounter` per `(businessId, entityType)`) always run inside database transactions (`BEGIN` / `COMMIT` / `ROLLBACK`).
- **Soft Deletion Only for Commercial Entities:** Customers are archived (`isArchived = true`) rather than hard-deleted so historical quotes, jobs, invoices, and tax records remain intact.
- **Duplicate Check Query:** Before customer save, the backend checks `(businessId, phone)` and `(businessId, email)` on non-archived customers and returns a non-blocking duplicate warning flag (`FR-3.3`).

---

## 7. Authentication & Authorization

### 7.1 Phase 1 Authentication Design

- **Password Storage:** Passwords must be >= 8 characters (plus client/server format checks) and hashed with `bcrypt` using at least 10 salt rounds (`PRD` NFR-2.1).
- **Session Mechanism (JWT):**
  - On successful login/registration, the server issues a signed JWT containing `{ sub: userId, businessId, iat, exp }`.
  - **Recommended Transport:** Store the JWT in an `HttpOnly`, `Secure` (in production), `SameSite=Lax` cookie to eliminate token theft via XSS. *(If cross-origin preview ports prevent cookies in specific dev setups, support `Authorization: Bearer <token>` with short-lived access tokens cleanly isolated behind the API client.)*
  - **Session Expiry UX (`DESIGN.md` §17.1):** Unsaved draft state in Quote/Job forms is preserved in client memory/`sessionStorage` if a `401` occurs so a tradesperson never loses site notes when re-authenticating.
- **Password Recovery:**
  - `POST /api/auth/forgot-password` generates a cryptographically random 32-byte token, stores its SHA-256 hash + 30-minute expiry in `PasswordResetToken`, and sends the link via email (logged cleanly in local dev when SMTP is not configured).
  - Returns a uniform `200 OK` response regardless of whether the email exists, preventing account enumeration (`DESIGN.md` §15.10).
  - `POST /api/auth/reset-password` validates token expiry/unused state, updates `passwordHash`, and invalidates all active reset tokens for that user.

### 7.2 Phase 1 Authorization & Tenant Isolation

- **Phase 1 Roles (`PRD` §4):**
  - `Unauthenticated / Public`: Access only to `/health` and `/api/auth/*` endpoints.
  - `Trade Owner / Sole Trader`: Full read/write access strictly scoped to their own `businessId`.
- **Mandatory Tenant Enforcement (`PRD` NFR-2.3):**
  - `businessId` is derived **exclusively** from the verified JWT payload (`req.auth.businessId`), never from request parameters, query strings, or JSON bodies.
  - Every `GET`, `PATCH`, `POST`, and `DELETE` query includes `businessId` in its `WHERE` clause. Accessing another tenant's UUID returns `404 Not Found` (avoiding resource existence leaks).

### 7.3 Phase 2 Multi-User Extensibility

When apprentice/admin/bookkeeper seats are introduced in Phase 2, add a `Membership` table `(userId, businessId, role)` and attach `role` + `permissions[]` to the JWT context without modifying `Customer`, `Quote`, `Job`, or `Invoice` schemas.

---

## 8. API Architecture

### 8.1 Conventions & Standards

- **Base Path:** `/api` (configurable via `VITE_API_URL`, defaulting to `http://localhost:5001/api`).
- **Transport:** JSON over HTTPS (`Content-Type: application/json`), camelCase field names matching `PRD.md` §6, ISO-8601 dates/timestamps, and integer cents (or stringified 2-decimal amounts) with explicit currency `AUD`.
- **Response Envelope:**
  - Success: `{ "data": <payload>, "meta": { ... } }`
  - Error: `{ "error": { "code": "VALIDATION_ERROR", "message": "...", "details": { ... } } }`

### 8.2 Core Endpoint Inventory

| Domain | Method & Path | Purpose & Key Rules |
|---|---|---|
| **System** | `GET /api/health` | Liveness/DB connectivity probe for deployment monitors |
| **Auth** | `POST /api/auth/register` | Create business owner account, seed default settings (10% GST), issue session |
| | `POST /api/auth/login` | Verify credentials (`bcrypt`), issue JWT; generic error on mismatch |
| | `POST /api/auth/logout` | Clear session cookie / revoke client session |
| | `POST /api/auth/forgot-password` | Issue 30-minute hashed reset token (uniform generic response) |
| | `POST /api/auth/reset-password` | Consume valid token, update password hash |
| | `GET /api/auth/me` | Return authenticated user & business context |
| **Business** | `GET /api/business` | Fetch business profile, ABN, bank details (BSB/Account), quote defaults |
| | `PATCH /api/business` | Update profile, payment terms, GST default, or branding metadata |
| **Customers** | `GET /api/customers` | Filter by `q` (name/phone/address), `archived=true\|false` |
| | `POST /api/customers` | Create customer; returns soft warning metadata if phone/email duplicates exist |
| | `GET /api/customers/:id` | Fetch customer details + summary counts |
| | `PATCH /api/customers/:id` | Update customer details or notes |
| | `POST /api/customers/:id/archive` | Toggle `isArchived` (`archive` / `restore`) |
| | `GET /api/customers/:id/timeline` | Chronological history of quotes, jobs, invoices, and payments (filterable by type) |
| **Quotes** | `GET /api/quotes` | Filter by `status`, `customerId`, `q`; default sort nearest expiry for `Sent` |
| | `POST /api/quotes` | Create quote (from trade template or blank) with server-calculated GST & totals |
| | `GET /api/quotes/:id` | Full quote with line items, customer snapshot, and business header |
| | `PATCH /api/quotes/:id` | Auto-save draft edits (`Draft`/`Sent` guards) and recalculate totals |
| | `POST /api/quotes/:id/send` | Transition `Draft` ➔ `Sent`, log activity |
| | `POST /api/quotes/:id/accept` | Transition `Sent` ➔ `Accepted`, return quick-schedule prompt data |
| | `POST /api/quotes/:id/reject` | Transition `Sent` ➔ `Rejected` |
| **Jobs** | `GET /api/jobs` | Filter by `status`, `dateFrom`, `dateTo`, `customerId`, `q` (feeds List, Kanban, Calendar) |
| | `POST /api/jobs` | Create job (optionally linked to `quoteId`), return any overlap conflicts |
| | `GET /api/jobs/:id` | Job detail with linked customer, quote, invoice, and status history |
| | `PATCH /api/jobs/:id` | Edit job fields or reschedule date/time/duration; returns conflict warnings |
| | `PATCH /api/jobs/:id/status` | Validated status transition (`New` ➔ `Scheduled` ➔ `InProgress` ➔ `Completed` / `Cancelled`) |
| | `GET /api/jobs/conflicts` | Check overlap for candidate `(date, startMinutes, durationMinutes, excludeJobId)` |
| **Invoices** | `GET /api/invoices` | Filter by `status` (`Draft`, `Sent`, `PartiallyPaid`, `Paid`, `Overdue`), `customerId` |
| | `POST /api/invoices/from-job/:jobId` | 1-click atomic invoice creation copying job/quote line items & GST |
| | `POST /api/invoices/from-quote/:quoteId` | 1-click invoice creation directly from accepted quote |
| | `PATCH /api/invoices/:id` | Adjust line items/due date while `Draft` or mark `Sent` |
| | `POST /api/invoices/:id/payments` | Record manual payment (`EFT`/`Cash`/`Card`/`Cheque`), update balance & status |
| | `DELETE /api/invoices/:id/payments/:paymentId` | Reverse erroneous payment record inside transaction and recalculate balance |
| **Dashboard** | `GET /api/dashboard/summary` | Aggregated KPIs, cashflow totals, today's next 3 jobs, open quotes, recent activity |

---

## 9. External Services

### 9.1 Phase 1 MVP External Dependencies (Minimal Footprint)

- **Device-Native Links (`tel:`, `sms:`, `mailto:`, Maps URL):** Zero third-party API fees or webhooks. The mobile browser hands off dialing, texting, email composition, and turn-by-turn navigation directly to iOS/Android native apps (`PRD` §8.1).
- **Transactional Email Service (Resend / Postmark / SMTP Relay):** Required *only* for password-reset emails in production; mocked/logged safely in local development.
- **Font Assets:** Pre-bundled locally in `frontend/public/fonts/` during build so runtime never depends on external Google Fonts CDN availability on poor regional 4G connections (`DESIGN.md` §4.1).

### 9.2 Phase 2 External Service Integrations

- **Accounting (Xero / MYOB):** OAuth 2.0 token vault + asynchronous sync worker to push invoices and payments.
- **Calendar Sync (Google Calendar / Microsoft Graph):** Outbound event sync and webhook-driven conflict updates.
- **Payments (Stripe / Square):** Hosted payment links and verified webhook handlers updating `Payment` records automatically.
- **SMS Reminders (Twilio):** Queue-driven 24-hour pre-visit customer SMS reminders.

---

## 10. AI Architecture

### 10.1 Phase 1 MVP Decision: No AI Services Required

Per `PRD.md` and `DESIGN.md`, **AI is intentionally excluded from Phase 1 MVP**:
- Quote speed (`< 60s`) is achieved deterministically using curated trade starter templates (Electrical, Plumbing, Carpentry, Painting) and instant customer typeahead.
- Financial totals (`Subtotal`, `10% GST`, `Balance Due`) and schedule collision detection must be 100% deterministic and auditable; probabilistic LLM outputs introduce unacceptable accuracy, latency, and cost risks for sole traders on job sites.

### 10.2 Phase 2 Optional AI Architecture (Future Extension)

If assistive AI is introduced in Phase 2 (e.g., voice-to-quote draft or job summary notes):
- Isolate AI calls inside a dedicated backend `aiService` behind a feature flag and per-tenant rate limits.
- Never allow AI output to write directly to financial tables or set prices authoritatively; AI returns unpersisted draft suggestions that the user edits and saves, with deterministic backend math recomputing all amounts.
- Strip PII (`email`, `phone`, `ABN`, `BSB`) before sending prompts to external LLM providers.

---

## 11. Environment Configuration

Configuration follows a strict fail-fast pattern sourced from environment variables (`.env` in local development, platform secrets in production):

| Scope | Variable | Requirement & Purpose |
|---|---|---|
| **Backend (Secret)** | `DATABASE_URL` | Required. PostgreSQL connection string (with SSL enabled in production). |
| **Backend (Secret)** | `JWT_SECRET` | Required (>= 32 random bytes in production). Signs auth tokens. |
| **Backend (Secret)** | `SMTP_HOST`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` | Optional in `development` (falls back to console log); required in `production` for password resets. |
| **Backend (Runtime)** | `BACKEND_PORT` | Defaults to `5001`. |
| **Backend (Runtime)** | `NODE_ENV` | `development` \| `test` \| `production`. Controls stack trace redaction and cookie `Secure` flag. |
| **Backend (Runtime)** | `CLIENT_URL` | Exact frontend origin (`http://localhost:8443` locally; production HTTPS domain) for strict CORS. |
| **Frontend (Public)** | `FRONTEND_PORT` | Defaults to `8443` for Vite dev server. |
| **Frontend (Public)** | `VITE_API_URL` | Public API base URL (`http://localhost:5001/api` locally; `/api` or `https://api...` in production). |

**Boot Validation Rule:** The backend parses and validates all required environment variables at startup before listening on `BACKEND_PORT`. Missing `DATABASE_URL` or weak/missing `JWT_SECRET` in `production` exits immediately with a clear startup error. Secrets must never be prefixed with `VITE_`.

---

## 12. Error Handling

### 12.1 Backend Error Strategy

- **Typed Error Hierarchy:** Domain services throw explicit typed errors mapped consistently by a single Express error-handling middleware:
  - `400 Bad Request` (`VALIDATION_ERROR`): Zod schema failure with per-field messages (`{ field: message }`).
  - `401 Unauthorized` (`AUTH_REQUIRED` / `INVALID_CREDENTIALS`): Missing, expired, or invalid JWT / wrong login credentials (never reveals whether email exists).
  - `404 Not Found` (`NOT_FOUND`): Entity missing or belongs to another `businessId`.
  - `409 Conflict` (`DUPLICATE_CONFLICT` / `INVALID_TRANSITION`): Sequence conflict or disallowed state transition.
  - `500 Internal Server Error` (`INTERNAL_ERROR`): Unhandled exceptions.
- **Production Safety:** Never return raw SQL errors, database constraint strings, or stack traces to clients in `production`. Log full structured error metadata (`requestId`, `businessId`, `route`, `stack`) server-side only.

### 12.2 Frontend Error & Resilience Strategy (`DESIGN.md` §9 & `PRD` §9)

- **Inline Field Validation:** Every API `400` field error maps directly beneath the affected input with error border + icon + actionable message (e.g., `"Enter a valid 10-digit Australian phone number"`).
- **Non-Blocking Warnings:** Duplicate customer phone/email and calendar time overlaps trigger amber warning banners without blocking legitimate user overrides.
- **Network / Server Disconnections:** Floating toast banner (`"Unable to connect to server. Check your connection."`) with retry trigger; read screens display an error panel with **"Try again"**.
- **Double-Submit Protection:** Action buttons disable immediately on click and show an inline spinner until the request settles.

---

## 13. Security Boundaries

### 13.1 Trust Boundaries

```text
[Untrusted Internet / Mobile Browser]
   |-- Boundary 1: TLS 1.2+ + Strict CORS Allowlist + Helmet Headers + Rate Limiting
[Express API Edge Middleware]
   |-- Boundary 2: JWT Signature Verification + Zod Schema Input Validation
[Controllers & Domain Services (Trusted Business Logic)]
   |-- Boundary 3: Mandatory businessId Scoping + Server-Side GST/Balance Calculation
[PostgreSQL Database (Private Network / VPC)]
```

### 13.2 Key Controls

- **Tenant Isolation (IDOR Prevention):** Every DB query filters by `req.auth.businessId`; client-supplied `businessId` or financial totals are ignored or overwritten server-side.
- **Injection Protection:** Parameterized queries via ORM/prepared statements prevent SQL injection; Zod enforces strict string lengths, enum values, positive amounts, and valid email/ABN/BSB formats.
- **XSS Mitigation:** React auto-escapes rendered text; `dangerouslySetInnerHTML` is forbidden; CSP and `X-Content-Type-Options: nosniff` headers applied via `helmet`; JWT stored in `HttpOnly` cookie where possible.
- **Brute-Force & Abuse Prevention:** Stricter rate limits on `/api/auth/login` and `/api/auth/forgot-password` (e.g., 10 requests / 15 min per IP) and global request body size cap (e.g., `100kb` JSON limit, separate size-checked upload limit if logos are uploaded).
- **Financial Tampering Prevention:** Clients submit line-item quantities and unit prices (or payment amounts), while the backend authoritatively computes subtotals, 10% GST, total due, remaining balance, and status transitions.

---

## 14. Testing & Deployment Approach

### 14.1 Testing Strategy (Pragmatic MVP Pyramid)

1. **Unit Tests (Fast, Mandatory on Every PR):**
   - Financial engine: integer-cent arithmetic, 10% GST edge rounding, partial payment accumulation, zero-balance `Paid` status transition, overdue date comparison (`Australia/Sydney`).
   - Scheduling conflict detector: boundary overlaps (`08:00–10:30` vs `10:30–12:00` allowed; `08:00–10:30` vs `09:30–11:00` flagged).
   - Shared formatters & Zod validators (ABN, BSB, AU mobile `+61 4XX` / `04XX`).
2. **Backend Integration Tests (Against Ephemeral Test PostgreSQL):**
   - Full lifecycle test: `Register -> Business Setup -> Customer -> Quote -> Accept -> Job -> Complete -> Invoice -> Partial Payment -> Final Payment`.
   - **Tenant Isolation Suite:** Assert Tenant B receives `404` when attempting to read, edit, archive, schedule, or pay Tenant A's records.
   - Rollback tests confirming failed transactions leave zero orphan line items or partial balances.
3. **Frontend & Design Quality Gates:**
   - Static checks: `tsc --noEmit` (zero errors), `npm run build` (Vite production bundle succeeds), and `npx impeccable detect` (`P0`/`P1` findings block release per `DESIGN.md` §2).
   - End-to-End smoke tests (Playwright) covering login, quote creation (`< 60s` workflow), Kanban move, calendar overlap warning, invoice generation, and print preview across `390x844` (mobile) and `1280x800` (desktop), plus WCAG 2.2 AA contrast, keyboard navigation, and 44px touch-target audits.

### 14.2 Deployment Approach

#### Phase 1 MVP Deployment (Simple & Low-Ops)
- **Single-Region Managed Hosting (Sydney / `ap-southeast-2` for lowest regional AU latency):**
  - **Frontend:** Static production build (`frontend/dist`) hosted on CDN/edge static hosting (Cloudflare Pages, Vercel, or served cleanly behind a reverse proxy) with immutable hashed asset caching and `index.html` revalidation.
  - **Backend:** Single stateless Node.js container (`backend/dist/index.js`) running on a managed PaaS (Railway, Fly.io, or Render) configured with `/api/health` readiness checks.
  - **Database:** Single managed PostgreSQL instance in `ap-southeast-2` with automated daily point-in-time backups and connection limits configured cleanly.
  - **CI/CD Pipeline:** On pull requests to `develop`/`main`: run TypeScript checks, unit + integration tests, `vite build`, and design audit. On merge to `main`: run database schema migrations (`migrate deploy`) cleanly before switching live traffic.

#### Phase 2 Scaling Path (Without Re-Architecting)
1. **API Horizontal Scaling:** Run multiple stateless Express instances behind a load balancer (enabled by stateless JWT auth and externalized PostgreSQL state).
2. **Connection Pooling:** Add PgBouncer / managed pooling in front of PostgreSQL as concurrent businesses grow.
3. **Async Worker Process:** Split a lightweight worker container running the same `backend/` codebase for scheduled overdue-invoice checks, Twilio SMS reminders, and Xero/MYOB webhook syncs—preserving the modular monolith without prematurely introducing microservices.

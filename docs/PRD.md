# Product Requirements Document (PRD) — TradieFlow (Phase 1 MVP)

**Document Version:** 1.0.0  
**Status:** Approved for Implementation  
**Target Release:** Phase 1 — Minimum Viable Product (MVP)  
**Author:** Senior Product Manager & Lead Architect  
**Domain:** Trade Services & Field Job Management (Port Macquarie & Mid North Coast, NSW, Australia)

---

## 1. Executive Summary & Problem Definition

### 1.1 Problem Statement
Sole traders and small trade business owners (electricians, plumbers, carpenters, painters) in regional Australia (specifically Port Macquarie and the Mid North Coast) waste an average of 5–10 hours each week on fragmented administrative tasks. They currently manage customer records, quotations, job bookings, invoices, and payment receipts across physical notebooks, loose text messages, email threads, and disparate spreadsheets. This leads to:
- Lost or delayed quotations.
- Double-booking and scheduling conflicts.
- Delayed invoicing and poor cash flow from uncollected debts.
- Lack of visibility into customer job and payment history.

### 1.2 Value Proposition
**TradieFlow** is a mobile-first job-management web application that eliminates administrative clutter. It provides an end-to-end operational pipeline in one simple tool:
> **Customer Inquiry ➔ One-Tap Quotation (with 10% AU GST) ➔ Client Acceptance ➔ Job Scheduling ➔ Work Completion ➔ One-Click Invoicing ➔ Manual Payment Tracking ➔ Customer History.**

### 1.3 Target Users & Personas
- **Primary Persona:** The Sole Trader (e.g., "John the Electrician"). Operates primarily on-site via smartphone; requires big tap targets, quick template quoting, on-the-go schedule checks, and immediate invoice generation before leaving the job site.
- **Secondary Persona:** Small Trade Team Lead (2–5 apprentices/subcontractors). Needs centralized job tracking (Kanban board) and visibility into outstanding invoice balances.

---

## 2. Core User Journeys & User Stories

### 2.1 Core User Journey: From Lead to Paid Invoice
1. **Inquiry Received:** John receives a call from David Smith in Port Macquarie regarding a switchboard upgrade.
2. **Customer Registration:** John adds David's contact details and site address into TradieFlow in under 30 seconds.
3. **Quotation Generation:** John creates a quotation using the pre-built "Switchboard Upgrade" template, adjusts estimated labour hours and materials, verifies the auto-calculated 10% GST, and exports/shares the quote.
4. **Acceptance & Booking:** David accepts the quote. John marks the quote as `Accepted` and schedules the job for Tuesday at 8:00 AM on the TradieFlow calendar.
5. **Job Execution:** On Tuesday, John moves the job to `In Progress` upon arrival, completes the electrical work, and marks it `Completed`.
6. **Invoicing:** John clicks "Generate Invoice" directly from the completed job. The invoice auto-populates all agreed items and tax calculations.
7. **Payment Recording:** David pays via direct bank transfer (EFT). John manually logs the payment in TradieFlow, reducing the outstanding balance to $0.00.
8. **Retention & Records:** John accesses David's profile later to review the complete timeline of quotes, jobs, and invoices.

### 2.2 Epic & User Stories

| ID | Persona | User Story | Acceptance Criteria |
|---|---|---|---|
| **US-01** | Tradesperson | As a trade business owner, I want to create an account and configure my business profile (name, ABN, contact info, default tax). | User can register with email/password; business details persist and automatically populate on quote/invoice headers. |
| **US-02** | Tradesperson | As a tradesperson, I want to quickly store and search customer details so I don't re-enter them repeatedly. | Customer records store full name, phone, email, and address; search filters instantly by name, address, or phone number. |
| **US-03** | Tradesperson | As a tradesperson, I want to create an itemized quote with trade templates and 10% GST so I can provide rapid pricing. | User can pick templates (Electrical, Plumbing, Carpentry); itemize labour and materials; 10% GST calculates automatically. |
| **US-04** | Tradesperson | As a tradesperson, I want to track quote statuses (`Draft`, `Sent`, `Accepted`, `Rejected`) so I know which leads require follow-up. | Status badges update dynamically; accepting a quote exposes an immediate "Schedule Job" prompt. |
| **US-05** | Tradesperson | As a tradesperson, I want a visual calendar and daily schedule so I can avoid overlapping commitments. | Jobs show date, time, duration; overlapping bookings trigger a clear visual warning banner. |
| **US-06** | Tradesperson | As a tradesperson, I want to view jobs as a Kanban board so I can track progress on active work. | Columns: `New`, `Scheduled`, `In Progress`, `Completed`; cards can be dragged or status-toggled with one tap. |
| **US-07** | Tradesperson | As a tradesperson, I want to generate an invoice directly from a job so I don't duplicate data entry. | Single button creates draft invoice copying job line items, customer details, and total due. |
| **US-08** | Tradesperson | As a tradesperson, I want to manually record payments received (Cash, Bank Transfer, Card Terminal) and track unpaid balances. | Users can log payment method, date, and amount; invoice state calculates `Paid`, `Partially Paid`, or `Overdue`. |
| **US-09** | Tradesperson | As a tradesperson, I want a business dashboard displaying key metrics so I have full visibility over revenue and tasks. | Displays active jobs, total customers, pending quote values, overdue invoices, and today's upcoming appointments. |
| **US-10** | Tradesperson | As a tradesperson, I want a customer activity history so I can see all previous work done for a client. | Customer profile includes chronological timeline of all quotes, jobs, invoices, and payments. |

---

## 3. Features & Functional Requirements

### 3.1 Feature 1: Authentication & Account Management
- **FR-1.1:** Email and password registration with secure validation (minimum 8 characters).
- **FR-1.2:** Token-based session authentication (JWT).
- **FR-1.3:** Password reset/recovery request flow.
- **FR-1.4:** Multi-tenant scoping: Every database record (customer, quote, job, invoice) must include a strict `businessId` / `userId` foreign key to prevent cross-business data leaks.

### 3.2 Feature 2: Business Profile
- **FR-2.1:** Business Name, Australian Business Number (ABN), Trade License Number.
- **FR-2.2:** Contact Phone, Business Email, and Physical/Mailing Address.
- **FR-2.3:** Configurable default payment terms (e.g., "Payment due within 7 days") and standard quotation notes.
- **FR-2.4:** Default Tax configuration (Default: 10% Australian GST, togglable per quote/invoice).

### 3.3 Feature 3: Customer Management
- **FR-3.1:** Customer CRUD: Add, View, Edit, Search, and Archive customer profiles.
- **FR-3.2:** Fields: Full Name, Company (optional), Mobile Phone, Email, Service Address, Billing Address, Internal Notes.
- **FR-3.3:** Duplicate Detection: Soft warning if mobile phone or email already exists in the system.
- **FR-3.4:** Quick Action: "Call", "SMS", "New Quote", and "New Job" shortcuts directly from the customer card.

### 3.4 Feature 4: Quotation Builder & Trade Templates
- **FR-4.1:** Customer picker (search existing customer or quick-add new customer inline).
- **FR-4.2:** Pre-built starter templates for common trades (Electrical, Plumbing, Carpentry, Painting).
- **FR-4.3:** Itemized line items categorized as:
  - `Labour`: Description, Hours, Hourly Rate ($/hr).
  - `Materials`: Description, Quantity, Unit Cost ($/unit).
- **FR-4.4:** Financial Calculations:
  - `Subtotal = Sum(Labour) + Sum(Materials)`
  - `GST (10%) = Subtotal * 0.10`
  - `Total Amount = Subtotal + GST`
- **FR-4.5:** Lifecycle States: `Draft` ➔ `Sent` ➔ `Accepted` ➔ `Rejected` (or `Expired`).
- **FR-4.6:** Document Export: Printable / PDF quotation view with business branding, client details, line items, and terms.

### 3.5 Feature 5: Job Management & Kanban Board
- **FR-5.1:** Job Creation: Linked to Customer, with optional link to accepted Quotation.
- **FR-5.2:** Job Fields: Job Title, Code (e.g., `J-1048`), Job Type/Category, Site Address, Scheduled Date, Start Time, Estimated Duration, Cost Estimate, Internal Notes.
- **FR-5.3:** Status Lifecycle: `New/Pending` ➔ `Scheduled` ➔ `In Progress` ➔ `Completed` ➔ `Cancelled`.
- **FR-5.4:** Dual Views:
  - **Kanban Board:** Columns for each status with drag-and-drop support and quick-action menu.
  - **List/Table View:** Filterable by status, date range, and customer name.

### 3.6 Feature 6: Scheduling & In-App Calendar
- **FR-6.1:** Monthly and weekly interactive calendar displaying scheduled jobs.
- **FR-6.2:** Daily Agenda widget showing today's jobs, start times, customer names, and addresses.
- **FR-6.3:** Collision Detection: Visual warning when two jobs for the same user overlap in scheduled start time and duration.
- **FR-6.4:** Rescheduling: Ability to edit date/time directly or drag items to new calendar slots.

### 3.7 Feature 7: Invoice Generation & Manual Payments
- **FR-7.1:** 1-Click Invoice Creation from a `Completed` Job or `Accepted` Quote.
- **FR-7.2:** Invoice Numbering: Unique sequential invoice identifiers (e.g., `INV-1042`).
- **FR-7.3:** Line Items & Totals: Inherits items from job/quote, with ability to add extra materials or adjustments before sending.
- **FR-7.4:** Manual Payment Recording:
  - Log payment date, amount received, and payment method (`Bank Transfer (EFT)`, `Cash`, `Card Terminal`, `Cheque`).
- **FR-7.5:** Balance Calculations:
  - `Remaining Balance = Total Invoice Amount - Total Payments Recorded`
- **FR-7.6:** Status Progression: `Draft` ➔ `Sent` ➔ `Partially Paid` ➔ `Paid` (or `Overdue` if past due date).
- **FR-7.7:** Document Export: Printable / PDF invoice document with payment instructions (BSB and Account Number).

### 3.8 Feature 8: Business Dashboard
- **FR-8.1:** Metric Cards (KPIs): Total Customers, Active Jobs (`In Progress`), Completed Jobs (month-to-date), Open Quotes awaiting reply.
- **FR-8.2:** Cash Flow Snapshot: Invoices Sent, Total Unpaid Amount, Overdue Amount.
- **FR-8.3:** Today's Schedule: Quick preview of next 3 scheduled jobs.
- **FR-8.4:** Quotations Awaiting Response: List of open quotes with quick follow-up trigger.
- **FR-8.5:** Recent Activity Stream: Log of latest actions (e.g., "Invoice marked paid", "Job completed").

### 3.9 Feature 9: Customer Work History & Timeline
- **FR-9.1:** Centralized profile page per customer.
- **FR-9.2:** Unified tabs / lists displaying all quotes, jobs, and invoices linked to that customer.
- **FR-9.3:** Chronological activity stream tracking historical status changes and communications.

---

## 4. Roles and Permissions

For Phase 1 MVP, the role system is deliberately kept simple to avoid over-engineering:

| Role | Permissions |
|---|---|
| **Trade Owner / Sole Trader** | Full administrative read/write access to their own business profile, customers, quotes, jobs, invoices, settings, and payments. Strictly isolated from all other business tenants. |
| **Unauthenticated / Public** | Restricted to Landing/Auth screens (Login, Register, Password Reset). No access to any application data. |

> **[ASSUMPTION]:** Multi-user role hierarchy (e.g., Apprentice vs. Admin vs. Bookkeeper with granular permissions) is deferred to Phase 2. All Phase 1 users operate as Business Owners of their own tenant.

---

## 5. Screen Inventory & Page Layouts

1. **Authentication Screens (`/auth`):**
   - Login (Email, Password, Remember Me, Forgot Password link).
   - Registration (Name, Business Name, Email, Password, Trade Specialty).
   - Password Reset Request & Confirmation.
2. **Dashboard (`/dashboard`):**
   - KPI metric row (4 cards: Customers, Active Jobs, Completed Jobs, Open Quotes).
   - Cashflow alert row (Sent, Unpaid, Overdue Invoices).
   - Main content split: Upcoming Jobs / Today's Schedule + Revenue Trend + Open Quotes widget.
3. **Jobs (`/jobs`):**
   - View toggle: Kanban Board vs. List Table.
   - Filter bar: Status pills (`All`, `New`, `Scheduled`, `In Progress`, `Completed`), Search, Customer filter.
   - Job Drawer / Modal: Form to create or edit job details with customer selector and date/time picker.
4. **Customers (`/customers`):**
   - Search bar with instant typeahead.
   - Customer Cards Grid with quick contact shortcuts.
   - Customer Profile / History Drawer: Details, Work History (Jobs, Quotes, Invoices), and Activity Log.
   - Add/Edit Customer Drawer.
5. **Quotations (`/quotations`):**
   - Quotation list with status filters (`Draft`, `Sent`, `Accepted`, `Rejected`).
   - Interactive Quote Builder: Customer selector, Trade template picker, Line-item table (Labour/Materials), Auto-GST calculation.
   - Printable / PDF Preview modal with Share/Email action triggers.
6. **Invoices (`/invoices`):**
   - Invoice list with financial status tags (`Paid`, `Partially Paid`, `Overdue`, `Sent`).
   - Invoice Detail / PDF Modal with banking BSB/Account payment instructions.
   - Record Payment Modal: Amount input, date picker, payment method selector, remaining balance preview.
7. **Calendar (`/calendar`):**
   - Full-month view and week view showing scheduled trade bookings.
   - Side panel with selected date's agenda and collision alert indicator.
8. **Settings (`/settings`):**
   - Business Profile Form: Business Name, ABN, License Number, Contact Details, Address.
   - Financial Preferences: Bank Details (BSB, Account Number), Default Payment Terms (Days), Default GST toggle.

---

## 6. Data Requirements & Domain Schema

```
User (Business Owner)
├── id: UUID [PK]
├── email: String [Unique]
├── passwordHash: String
├── name: String
├── businessName: String
├── abn: String
├── phone: String
├── address: String
├── bsb: String
├── accountNumber: String
├── defaultTaxRate: Float (default: 0.10)
└── createdAt / updatedAt

Customer
├── id: UUID [PK]
├── businessId: UUID [FK -> User.id]
├── name: String
├── company: String [Optional]
├── phone: String
├── email: String
├── address: String
├── notes: Text
├── isArchived: Boolean (default: false)
└── createdAt / updatedAt

Quote
├── id: UUID [PK]
├── businessId: UUID [FK -> User.id]
├── customerId: UUID [FK -> Customer.id]
├── quoteNumber: String (e.g., "Q-1082")
├── title: String
├── status: Enum [Draft, Sent, Accepted, Rejected, Expired]
├── subtotal: Decimal
├── taxAmount: Decimal
├── totalAmount: Decimal
├── notes: Text
├── expiryDate: Date
└── lineItems: JSON / Sub-table [Description, Type (Labour|Material), Quantity, UnitPrice, LineTotal]

Job
├── id: UUID [PK]
├── businessId: UUID [FK -> User.id]
├── customerId: UUID [FK -> Customer.id]
├── quoteId: UUID [FK -> Quote.id, Optional]
├── jobCode: String (e.g., "J-1048")
├── title: String
├── description: Text
├── siteAddress: String
├── scheduledDate: Date
├── startTime: String (e.g., "08:00")
├── durationHours: Float (e.g., 2.5)
├── status: Enum [New, Scheduled, InProgress, Completed, Cancelled]
├── estimatedCost: Decimal
└── createdAt / updatedAt

Invoice
├── id: UUID [PK]
├── businessId: UUID [FK -> User.id]
├── customerId: UUID [FK -> Customer.id]
├── jobId: UUID [FK -> Job.id, Optional]
├── invoiceNumber: String (e.g., "INV-1042")
├── status: Enum [Draft, Sent, PartiallyPaid, Paid, Overdue, Cancelled]
├── issueDate: Date
├── dueDate: Date
├── subtotal: Decimal
├── taxAmount: Decimal
├── totalAmount: Decimal
├── amountPaid: Decimal (default: 0.00)
├── balanceDue: Decimal
├── lineItems: JSON / Sub-table [Description, Quantity, UnitPrice, LineTotal]
└── payments: Sub-table [PaymentDate, Amount, Method (EFT|Cash|Card|Cheque), Notes]
```

---

## 7. Non-Functional Requirements (NFRs)

### 7.1 Performance & Responsiveness
- **NFR-1.1:** First Contentful Paint (FCP) under 1.5 seconds on 4G mobile connections.
- **NFR-1.2:** Mobile-First Layout: Optimized touch targets (minimum 44x44px), responsive drawer modals, and single-handed navigation.
- **NFR-1.3:** Seamless Client State Transitions: Optimistic UI updates with zero-latency tab switches between Dashboard, Jobs, and Quotes.

### 7.2 Security & Data Privacy
- **NFR-2.1:** Passwords hashed with bcrypt (salt rounds >= 10).
- **NFR-2.2:** JWT session tokens stored securely and validated on all authenticated API calls.
- **NFR-2.3:** Tenant Isolation: Strict database filtering enforcing `businessId === req.user.businessId` across all queries.
- **NFR-2.4:** Input Sanitization: Strict validation of request payloads to prevent SQL/NoSQL injection and XSS attacks.

### 7.3 Reliability & Availability
- **NFR-3.1:** Graceful failure handling on API disconnects with local toast error notifications.
- **NFR-3.2:** Financial Integrity: Monetary calculations rounded strictly to 2 decimal places with zero floating-point accumulation errors.

---

## 8. Integrations

### 8.1 Phase 1 Integrations (MVP Scope)
- **Local Device Messaging:** Native `mailto:` and `tel:` / `sms:` deep linking for immediate client contact from mobile screens.
- **Client Document Generation:** In-browser PDF generation / print stylesheets for quotations and invoices.

### 8.2 Future Integrations (Phase 2 Roadmap)
- **Accounting Platforms:** Two-way sync with Xero and MYOB.
- **Calendar Synchronization:** Google Calendar and Outlook Calendar bi-directional sync.
- **Payment Gateways:** In-app card processing via Stripe or Square reader.
- **Automated SMS Reminders:** Twilio integration for automated appointment reminders.

---

## 9. Loading, Empty, and Error States

### 9.1 Loading States
- **Data Tables & Lists:** Animated skeleton cards/rows matching the exact dimensions of final content.
- **Buttons / Actions:** Inline spinner replacing button icon; button disabled during network dispatch to prevent double submissions.

### 9.2 Empty States
- **Jobs:** "No jobs scheduled for this period" with clear "Add a Job" primary CTA button and calendar illustration.
- **Quotes:** "No quotations created yet" with "Create Quotation from Template" action.
- **Customers:** "Your customer directory is empty" with "Add First Customer" action.
- **Invoices:** "No invoices issued" with quick-link to bill completed jobs.

### 9.3 Error States
- **Network / Server Error:** Floating non-intrusive toast banner ("Unable to connect to server. Check your connection.").
- **Validation Errors:** Clear red error labels beneath affected input fields (e.g., "Enter a valid 10-digit Australian phone number").
- **Scheduling Conflict Warning:** Amber alert chip displaying "Job overlaps with J-1048 (David Smith, 8:00 AM)".

---

## 10. Scope Boundaries: MVP Scope vs. Out-of-Scope

### 10.1 In Scope (Phase 1 MVP)
✅ User registration, login, and secure multi-tenant authentication.  
✅ Business profile setup (ABN, address, default terms, GST).  
✅ Customer database with full CRUD, search, and history timeline.  
✅ Job management with interactive Kanban board and list view.  
✅ Quotation builder with trade templates, labour/materials items, and 10% AU GST.  
✅ Job scheduling with in-app calendar and overlap warning alerts.  
✅ 1-click invoice creation from completed jobs.  
✅ Manual payment recording (EFT, Cash, Card) and live balance tracking.  
✅ Business performance dashboard with cash flow and job KPIs.  
✅ Printable / PDF quotes and invoices.  

### 10.2 Out of Scope (Phase 1 — Explicitly Excluded)
❌ Online credit card processing or in-app payment gateway integrations (Stripe/Square).  
❌ Direct integration with external accounting packages (Xero, MYOB, QuickBooks).  
❌ Two-way Google Calendar / Apple Calendar synchronization.  
❌ Subcontractor dispatch algorithms or automated GPS fleet tracking.  
❌ Barcode scanning and physical warehouse inventory tracking.  

---

## 11. Assumptions & Decisions Requiring Approval

### 11.1 Documented Assumptions
- **`[ASSUMPTION-1]` Australian Tax Defaults:** GST is assumed to be fixed at 10.0% for all taxable trade goods and services across Australia.
- **`[ASSUMPTION-2]` Single-User Tenancy for MVP:** Each business account belongs to a single sole trader; sub-user/employee accounts are not required in Phase 1.
- **`[ASSUMPTION-3]` Offline Strategy:** Primary Phase 1 target is a high-speed web SPA running on mobile browsers with internet connectivity; native offline SQLite synchronization is deferred to native app packaging.
- **`[ASSUMPTION-4]` Manual Payment Logging:** All customer payments are made outside the app (direct EFT, bank transfer, or cash) and manually reconciled by the tradesperson in TradieFlow.

### 11.2 Decisions Requiring User Approval
- **`[DECISION REQUIRED 1] Database Choice:`** Recommend lightweight document store (MongoDB via Mongoose) or relational database (PostgreSQL via Prisma). *Current backend template is pre-configured for MongoDB URI, but can be switched to PostgreSQL/SQLite.*
- **`[DECISION REQUIRED 2] PDF Generation Strategy:`** Should PDF export use client-side print stylesheets (`window.print()`) or a server-side PDF generation engine (Puppeteer / PDFKit)? *(Recommendation: Client-side CSS print for Phase 1 to maximize speed and minimize server overhead).*
- **`[DECISION REQUIRED 3] Quote Expiry Default:`** Should quotes default to 30 days validity if not specified? *(Recommendation: Yes, 30 days standard).*

---

## 12. Success Criteria & KPIs for MVP Launch

1. **Quotation Speed:** A sole trader can create and export an itemized quotation in **under 60 seconds** using a template.
2. **Invoicing Friction:** A tradesperson can convert a completed job into an invoice and issue it in **under 20 seconds**.
3. **Reliability:** 100% data isolation between different trade accounts with zero cross-tenant data leaks.
4. **Calculations Precision:** Zero discrepancies in line-item subtotals, 10% GST additions, and payment balance subtractions.
5. **Usability:** 100% of core workflows operable on a standard mobile browser viewport (375px–430px width) with touch-friendly controls.

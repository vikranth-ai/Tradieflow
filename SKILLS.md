# TradieFlow — Skills

Repeatable procedures for building features in this repository. Each skill is a
step-by-step recipe grounded in the patterns already present in the code.

Companion documents:

| Document | Purpose |
| --- | --- |
| [PRD.md](PRD.md) | Phase 1 MVP product requirements |
| [docs/DESIGN.md](docs/DESIGN.md) | Visual design system, tokens, UX spec (source of truth for UI) |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | System architecture and data flow |
| [docs/AGENTS.md](docs/AGENTS.md) | Operational guide and Tailwind v4 rules |
| [docs/IMPLEMENTATION.md](docs/IMPLEMENTATION.md) | Technical changelog |

---

## 0. Orientation

### Stack

| Layer | Stack | Port |
| --- | --- | --- |
| `frontend/` | React 18, Vite 6, Tailwind CSS v4 (`@tailwindcss/vite`), `motion`, `lucide-react` | 8443 |
| `backend/` | Node.js, Express 4, TypeScript (NodeNext/ES2022), `tsx watch` | 5001 |

### Frontend layout

```
frontend/src/
├── App.tsx              # Responsive router — picks MobileApp or WebDashboard by UA/viewport
├── theme.css            # Design tokens (source of truth: docs/DESIGN.md)
├── index.css            # Global CSS entry — imports tailwindcss + theme.css
├── mobileview/          # Native mobile app
│   ├── App.tsx          # Auth flow + page switch
│   ├── navigation.ts    # MobilePage union + NavigationContext/useNavigate
│   ├── Dashboard.tsx    # …plus Customers, Jobs, Quotes, Invoices, Calendar, Settings
│   └── *.css            # One plain-CSS file per page
└── webview/             # Desktop / tablet app
    ├── WebDashboard.tsx # Shell: sidebar, topbar, view switch
    └── components/      # One *Page.tsx + *Page.css per view
```

### Backend layout

`backend/src/` — `routes/` → `controllers/` → `services/` → `models/`, with
`middleware/`, `types/`, `utils/`, `config/`. Every layer is currently an empty
`.gitkeep`; only `src/index.ts` exists, exposing `GET /api/health`.

### Commands

```bash
npm run dev:frontend     # or: cd frontend && npm run dev
npm run dev:backend      # or: cd backend && npm run dev
npm run build:frontend   # tsc && vite build
npm run build:backend    # tsc
```

`frontend` build runs `tsc` with `strict: true` — **type errors fail the build**.
There is no test runner and no linter configured; `tsc` plus a browser check is
the verification loop.

### Ground rules

- Money: `en-AU` / AUD. Mobile uses `value.toLocaleString("en-AU", { style: "currency", currency: "AUD" })`; webview uses `$${value.toFixed(2)}`.
- Dates: `DD/MM/YYYY` strings throughout.
- GST: 10% Australian. Subtotal → GST → Total, always in that order.
- Page CSS is **plain CSS in a per-page file**, not Tailwind utilities. Tailwind is installed and its tokens are available, but the existing pages hand-roll CSS with prefixed class names (`invoice-*`, `quote-*`, `customer-*`). Match the surrounding file.
- Class name prefixes are per-page: `invoice-card`, `quote-button`, `quote-field`, `source-card`. Reuse a neighbouring page's class before inventing a new one.
- Accessibility: icon-only buttons need `aria-label`; the bottom nav needs `aria-label="Main navigation"`; sheets use `role="dialog" aria-modal="true"`.
- Copy is Australian English, plain and trade-specific ("Balance owing", "Get paid faster").

---

## S1 — Add a new mobile page

The most common change. Six files, in this order.

1. **Register the route key** in `frontend/src/mobileview/navigation.ts`:

   ```ts
   export type MobilePage = "auth" | "dashboard" | "jobs" | "quotes" | "invoices" | ...;
   ```

2. **Create the page component** `frontend/src/mobileview/<Name>.tsx`.

   Conventions, copied from `Invoices.tsx`:
   - One `export default` component per file that owns state, plus small local components above it.
   - Screen state as a union: `type Screen = "list" | "create" | "details" | ...`, switched in the root component.
   - A local `Icon` component with a `Record<IconName, ReactNode>` of inline 24×24 stroke paths — do not import `lucide-react` in mobileview, the mobile pages each carry their own icon set.
   - Local `Button` helper with `variant: "primary" | "secondary" | "text"`.
   - Reuse `LineItemRow` and `LineItem` from `./Quotes` (they are exported) rather than reimplementing line-item rows.
   - Import sibling CSS for shared primitives: `import "./Quotes.css";`

3. **Create `frontend/src/mobileview/<Name>.css`** with the page-prefixed classes.

4. **Wire it into `frontend/src/mobileview/App.tsx`**:

   ```tsx
   import Invoices from "./Invoices";
   // ...
   case "invoices": return <Invoices />;
   ```

   Heavy pages use `lazy(() => import("./Dashboard"))` with a `<Suspense>`; follow that if the page is large.

5. **Add it to the bottom nav in every mobile screen that has one.** Each screen keeps
   its *own* nav array — there is no shared component:

   | File | Nav |
   | --- | --- |
   | `Dashboard.tsx` | `BottomNav` |
   | `Jobs.tsx` | `BottomNav` |
   | `Quotes.tsx` | `QuoteBottomNav` |
   | `Customers.tsx` | `BottomNav` |
   | `Calendar.tsx` | `CalendarBottomNav` |
   | `Settings.tsx` | `settings-bottom-nav` |
   | `Invoices.tsx` | `invoice-bottom-nav` |
   | `Settings.tsx` | drawer nav (keeps Calendar — the bottom nav does not) |

   ```tsx
   ["Invoices", "invoice", "invoices"],
   ```

   Each of those files also needs the `invoice` icon added to its local `IconName` union and `paths` record. Eight nav lists, eight icon additions — miss one and the tab bar is inconsistent between screens.

6. **Check the "active" state.** Each nav array marks the active tab by comparing the
   label string: `className={label === "Invoices" ? "active" : ""}`.

---

## S2 — Add a new web / tablet page

1. **Create `frontend/src/webview/components/<Name>Page.tsx`** and `<Name>Page.css`.
   The page is a self-contained component receiving callbacks from the shell:

   ```tsx
   <InvoicesPage onNavigateToJobs={() => setView("jobs")} ... />
   ```

2. **Wire it into `frontend/src/webview/WebDashboard.tsx`** — three edits:
   - Add to the `view` union and the `useState` initialiser:
     ```tsx
     const [view, setView] = useState<"dashboard" | "auth" | ... | "invoices">("dashboard");
     ```
   - Add a `Sidebar` entry in the `nav` array and an `onNavigate` branch:
     ```tsx
     if (label === "Invoices") onNavigate("invoices");
     ```
   - Add the render branch, and set the header title/subtitle to match:
     ```tsx
     view === "invoices" ? <InvoicesPage ... /> : ...
     ```

3. **Pick the icon source that matches the file you're editing.**
   - *Shell-level* icons (sidebar nav, topbar) live in `WebDashboard.tsx`'s shared
     `Icon` component — add the path to its `Record<IconName, ReactNode>` there.
   - *Page-level* icons follow the newer precedent in `InvoicesPage.tsx`: import
     named icons from `lucide-react` (`AlertCircle`, `Send`, `Pencil`, `Ban`, …).

   The two coexist today; `Sidebar.tsx`, `Header.tsx` and `StatCard.tsx` also use
   `lucide-react`. Don't mix both styles inside a single file.

---

## S3 — Add a backend endpoint

The backend is a skeleton; the layering below is the intended structure.

1. `backend/src/models/` — the data shape and persistence.
2. `backend/src/services/` — business logic and calculations (GST, balance, status transitions). Pure functions, no `req`/`res`.
3. `backend/src/controllers/` — request handling; parse input, call the service, shape the response.
4. `backend/src/routes/` — path + method → controller.
5. `backend/src/middleware/` — auth verification and error handling.
6. `backend/src/types/` — shared request/response types.

Register routes in `backend/src/index.ts`:

```ts
app.use('/api/invoices', invoiceRoutes);
```

Keep the health endpoint at `GET /api/health` and the CORS origin pointed at
`process.env.CLIENT_URL` (default `http://localhost:8443`).

---

## S4 — Build a line-item editor (quotes ↔ invoices)

Shared between quotes and invoices; the mobile implementation lives in `Quotes.tsx`
and is exported for reuse.

```tsx
export type LineItem = {
    id: number;
    description: string;
    type: ItemType;          // "Labour" | "Material"
    quantity: number;
    unitPrice: number;
};
```

- `LineItemRow` (`Quotes.tsx`) renders one row with edit / delete / reorder callbacks.
- Labour and Material are separate types and are never merged.
- Totals: `subtotal = Σ quantity × unitPrice`, then `GST = subtotal × 0.1`, then `Total = subtotal + GST`.
- Round money to 2 decimals at display time, not during accumulation.
- Invoice balance: `balance = max(0, total − Σ payments)`.

---

## S5 — Implement a status-driven workflow

Invoice status is the canonical example. The union drives the chip colour, the
primary action, and which menu items appear.

```ts
type InvoiceStatus = "Draft" | "Sent" | "Partially Paid" | "Paid" | "Overdue" | "Cancelled";
```

Rules:

- `Draft` → send → `Sent`.
- A payment equal to the balance → `Paid`; a smaller payment → `Partially Paid`.
- `Cancelled` invoices keep their history but are excluded from "awaiting payment" counts.
- The chip class is derived: `status.toLowerCase().replace(/\s+/g, "-")`, then
  `invoice-status-<slug>` in CSS.
- The primary action follows status — an overdue invoice offers *Send reminder*,
  a sent invoice offers *Share*, a paid invoice offers nothing.
- Counts in the list header exclude `Draft` and `Cancelled`.

Mirror the pattern for quote status (`Draft | Sent | Viewed | Accepted | Expired | Declined`).

---

## S6 — Apply the design system

- Tokens live in `frontend/src/theme.css` (Tailwind v4 `@theme` block) and mirror
  `docs/DESIGN.md`. Read the token before hardcoding a colour.
- Semantic tokens to reach for: `--surface-canvas`, `--surface-raised`,
  `--surface-sunken`, `--text-primary`, `--text-secondary`, `--text-error`,
  `--action-primary`, `--border-subtle`, `--border-control`.
- Status palette pairs a text and a fill colour per state:
  `--status-{blue,teal,green,amber,red,grey}-{text,fill}`.
- Safety orange (`--color-orange-500`) is **primary action only** — never use it for decoration.
- Radii: `--radius-small` 4px, `--radius-medium` 8px, `--radius-large` 16px.
- Spacing uses `--space-1` … `--space-6`; type uses `--text-caption` / `--text-body` / `--text-title`.
- Status chip markup (mobile and web agree):

  ```tsx
  <span className={`invoice-status invoice-status-${slug}`}><i />{status}</span>
  ```

- Every screen needs all three states wired: loading skeleton, empty state, and
  populated. The webview exposes a "Preview state" dropdown for exactly this — add
  your page to the same pattern.
- Sheets/dialogs are bottom sheets on mobile (`quote-overlay` + `quote-sheet`,
  with a `sheet-handle` grabber) and drawers/panels on web.

---

## S7 — Wire cross-links between views

Mobile navigation is context-based — `useNavigate()` from `./navigation`:

```tsx
const navigate = useNavigate();
navigate("invoices");
```

Replace placeholder toasts with real navigation when a surface becomes a real page:

```tsx
// before
onClick={() => notify("New invoice started")}
// after
onClick={() => navigate("invoices")}
```

The webview equivalent is a prop callback into the shell's `setView`.

---

## S8 — Verify a change

```bash
cd frontend && npm run build     # tsc (strict) + vite build
cd backend  && npm run build     # tsc
```

Then load the app and check the changed surface. The desktop app has a draggable
**Preview: Web View / Mobile View** capsule in the bottom-right corner — use it to
exercise both renderings without resizing the window. `frontend/src/App.tsx`
switches on user-agent and a 640px viewport width.

Checklist before calling a feature done:

- [ ] `npm run build:frontend` passes (strict TypeScript)
- [ ] Bottom nav is consistent across all six mobile screens
- [ ] Loading, empty and populated states all render
- [ ] Icon-only buttons have `aria-label`
- [ ] Totals and balances recompute correctly (GST 10%, balance = total − paid)
- [ ] Nothing added to `dist/` is committed

---

## S9 — Branch and commit

- `main` — stable, production-ready. `develop` — integration branch.
- Feature branches: `feat/<name>` or `fix/<name>`, created off `develop`.
- Commit messages follow Conventional Commits, as in the existing history:

  ```
  feat: add Invoices web/tablet pages and draggable Preview capsule
  chore: initial TradieFlow full-stack scaffold and DESIGN.md UI
  docs: update README with GitHub repo URL, architecture, and branch workflow
  ```

  Types in use: `feat`, `fix`, `docs`, `chore`, `refactor`, `style`, `test`.
- Never commit `.env` files, `.venv/`, or `dist/`.
- Update `docs/IMPLEMENTATION.md` when a feature lands — it is the running changelog.

---

## Gotchas

- **The bottom nav is duplicated eight times.** Adding a tab means editing seven
  screens plus the Settings drawer nav; the drawer keeps *Calendar* while the
  bottom navs do not.
- **`Quotes.tsx` is the source of shared mobile primitives.** `LineItem` and
  `LineItemRow` are exported from there; import them instead of copying.
- **Mobile and webview do not share components.** They use different icon sets,
  different button classes, and different CSS conventions. Porting a screen means
  rewriting it, not importing it.
- **Data is seeded, not fetched.** Both apps use local seed arrays and local state;
  there is no API client wired up yet. Adding a screen means adding to the seed data.
- **`.env` files are gitignored.** Copy from `.env.example` in the root, `frontend/`
  and `backend/` before running the servers.

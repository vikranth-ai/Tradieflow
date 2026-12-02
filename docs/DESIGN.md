# DESIGN.md — TradieFlow (Phase 1 MVP)

**Status:** Source of truth for visual design and UX
**Depends on:** PRD.md v1.0.0 (product source of truth)
**Platform:** Mobile-first responsive web app (primary viewport 375–430px, scales to desktop)
**Register:** Product UI (a working tool), not a marketing surface. Design serves the task.
**Locale:** English (Australia), AUD, GST 10%

If this document and the PRD disagree on behaviour, the PRD wins. If they disagree on appearance or interaction, this document wins.

---

## 0. How to use this document

1. Build the design system (section 3 to 8) before any screen. Build order:
   1. Colour, typography, spacing, icons
   2. Buttons, inputs, search bar, chips, cards
   3. Status chips, list items, tab bar, headers
   4. Form fields with validation states
   5. Line-item row (reused by quotes and invoices)
   6. Everything else (sheets, kanban, calendar, timeline)
2. Use tokens, never raw values. If a screen needs a value that has no token, the system is missing something. Fix the system, not the screen.
3. Reuse before inventing. A new component needs a reason that no existing component covers.
4. Review every screen against the principles (section 1) and the anti-patterns (section 2) before it ships.

---

## 1. Visual direction and design principles

### 1.1 Who this is for

John, a sole trader in Port Macquarie, standing on a roof, in a ute, or in a client's hallway. One hand free, glare on the screen, a minute between tasks, dusty fingers. He wants to quote before he leaves the driveway and invoice before he leaves the site. A second user, a small team lead, needs to see what is in progress and who owes money.

### 1.2 Direction: site paperwork, made fast

TradieFlow should feel like a good duplicate docket book that learned to do the maths: plain, sturdy, legible in sunlight, and trustworthy with money. It borrows from workwear and site signage (heavy grotesque headings, safety orange used for exactly one job, flat surfaces, ruled lines) and from printed quotes and invoices (columns of numbers that line up).

It does not look like a startup dashboard.

### 1.3 Principles

1. **Thumb first.** Primary actions sit in the lower half of the screen. Every control is at least 44px; most are 48px. Nothing important depends on hover.
2. **The next step is obvious.** Every quote, job and invoice screen leads with one primary action that depends on its status (section 14.1). Users never hunt for what to do next.
3. **Money is exact and always aligned.** Amounts use tabular figures, align right, show two decimals, and never shift layout when they change. Totals and balances are the most prominent numbers in any document.
4. **Quiet surfaces, loud status.** Backgrounds, borders and text stay neutral so that status (overdue, conflict, unpaid) is the only thing that raises its voice.
5. **Structure carries information.** Dividers, groups, columns and indentation exist because the content has that structure (labour vs materials, a timeline, a ledger). Nothing is decorative.
6. **Spend boldness in one place.** The one memorable element is safety orange on the primary action, plus a single orchestrated confirmation moment when an invoice reaches $0.00 (section 12.4). Everything else is restrained.
7. **Failures are specific.** Errors say what happened and what to do. Empty screens give the next action. No apologies, no vague "something went wrong".
8. **Same thing, same name, same look.** A status chip, an amount or a customer name looks identical wherever it appears. An action keeps its name through the whole flow ("Record payment" button, "Payment recorded" toast).

### 1.4 Voice and copy rules

- Sentence case everywhere. No all-caps labels.
- Plain verbs naming what happens: "Save customer", "Share quote", "Mark completed". Never "Submit", "OK" or "Confirm" on their own.
- Use the user's words: quote, job, invoice, customer, site address. Not "entity", "record" or "item" (except "line item" inside documents).
- Australian spelling and formats (section 3.6).
- No exclamation marks, emoji or jokes in the UI. Tone is a competent colleague.
- Toasts and confirmations reuse the action's verb in past tense: "Quote shared", "Job marked completed", "Payment recorded".

---

## 2. Anti-patterns (reject in review)

These are the common tells of generic generated interfaces. Their presence is a defect.

| Do not | Do instead |
|---|---|
| Inter or a system-default look on everything | Archivo + Public Sans as specified (section 4) |
| Purple-to-blue gradients, gradient washes, glassmorphism | Flat fills from the palette. No gradients anywhere |
| Cards nested inside cards | One level of surface. Use dividers and spacing inside it |
| Everything chopped into identical rounded cards | Rows with dividers for lists; cards only for kanban items, customer cards (desktop) and summary blocks |
| One border radius and one soft grey shadow on every element | Radius by role (section 5.3). Overlays only get shadow |
| Rounded-square icon tile above each heading or empty state | Plain 24px icon beside text, or none |
| Row of four identical KPI cards with big number, small label, gradient accent | One stat strip divided by rules; money-owed gets emphasis (section 15.1) |
| Tracked-out ALL-CAPS eyebrow above headings | No eyebrows. Headings stand alone |
| Accenting one word of a heading in colour or italic | Headings are set in one style |
| Pill-shaped buttons everywhere | 8px radius buttons (section 5.3) |
| Grey text on coloured backgrounds | Text colours are paired per surface (section 3.3) |
| Fade-and-slide-up on every section, hover lift on every card | Motion only answers an action (section 12) |
| Numbered 01/02/03 markers on non-sequences | Numbers only for real sequences (invoice numbers, job codes) |
| "→" appended to buttons and links | Plain labels |
| Placeholder text acting as the label | Persistent label above every field |
| Colour as the only carrier of meaning | Colour plus icon plus text label |
| Illustrated mascots, stock photos, decorative blobs | Simple line icon at most (section 11.2) |

**Automated check:** run `npx impeccable detect` (from the Impeccable project) against the source in CI and before release, and use its `critique` and `audit` passes during design review. Findings ranked P0/P1 block release.

---

## 3. Colour

### 3.1 Palette (primitives)

The interface is used outdoors in glare, so contrast targets exceed the minimum: body text is near-black on near-white, and status colours are dark enough to read on their tints.

**Ink (text and borders)**

| Token | Hex | Role |
|---|---|---|
| ink-900 | #16212B | Primary text, icons, focus ring, selected controls |
| ink-700 | #3A4856 | Secondary strong text, grey chip text |
| ink-500 | #5D6B78 | Secondary text, placeholder text, helper text |
| ink-400 | #7C8995 | Control borders (inputs, checkboxes). Meets 3:1 on white |
| line | #D5DADF | Dividers, card borders (decorative) |
| line-soft | #E7EAED | Subtle dividers inside dense lists |

**Paper (surfaces)**

| Token | Hex | Role |
|---|---|---|
| paper-0 | #FFFFFF | Raised surfaces: cards, inputs, sheets, documents |
| paper-50 | #F4F6F6 | App canvas behind content |
| paper-100 | #E9EDEE | Sunken areas: kanban lanes, read-only fields, skeletons, grey chip fill |

**Safety orange (brand, primary action)**

| Token | Hex | Role |
|---|---|---|
| orange-500 | #F26B1D | Primary button fill. Always paired with ink-900 text, never white |
| orange-600 | #D95510 | Primary button pressed |
| orange-700 | #B13F00 | Orange used as text or link on light surfaces |
| orange-50 | #FFF0E5 | Tinted selection background (rare) |

Orange is the primary action colour and nothing else. It is never used for status, warnings or decoration, so it keeps its meaning: "this is what to do next."

**Status**

| Token pair | Text/icon | Fill | Meaning |
|---|---|---|---|
| blue | #1F5FA8 | #E6EFF8 | Sent, Scheduled (waiting on someone or something) |
| teal | #0F6B6B | #DFF1F0 | In progress (work underway) |
| green | #1B7A43 | #E4F3EA | Accepted, Completed, Paid (done, good) |
| amber | #8A5A00 | #FBF0D9 | Partially paid, conflict warnings, duplicate warnings (needs attention) |
| red | #B3261E | #FBE9E7 | Overdue, Rejected, errors, destructive (problem) |
| grey | #3A4856 | #E9EDEE | Draft, New, Expired, Cancelled (inactive) |

All text/fill pairs above meet at least 4.5:1. Re-verify with a contrast checker when implementing; do not adjust hex values without re-checking.

### 3.2 Semantic tokens (what components reference)

Components use these names, never primitives directly.

| Semantic token | Maps to |
|---|---|
| text-primary | ink-900 |
| text-secondary | ink-500 |
| text-on-primary | ink-900 |
| text-link | orange-700 (underlined) |
| text-error | red text |
| surface-canvas | paper-50 |
| surface-raised | paper-0 |
| surface-sunken | paper-100 |
| border-control | ink-400 |
| border-subtle | line |
| action-primary | orange-500 (pressed: orange-600) |
| action-secondary-border | ink-900 |
| action-destructive | red text colour as fill, white text |
| focus-ring | ink-900 (white on dark surfaces) |
| scrim | ink-900 at 40% |

Dark theme is out of scope for Phase 1. Because components reference semantic tokens only, a dark theme can be added later by remapping this table.

### 3.3 Colour rules

1. Text on any tinted fill uses the paired status text colour, never grey.
2. Never place ink-500 text on a status tint or on orange.
3. Status is always expressed three ways: colour, icon, and label text (section 7.1).
4. Orange-500 is not used as text. Use orange-700.
5. Red fill is used only for destructive buttons. Everywhere else red is text, icon or tint.
6. Charts use ink tones plus one orange highlight. No rainbow series.
7. Print output is monochrome-safe (section 18).

---

## 4. Typography

### 4.1 Typefaces

| Role | Family | Weights | Fallback stack |
|---|---|---|---|
| Headings, wordmark, large totals | Archivo | 600, 700 | system sans |
| Body, UI, forms, tables | Public Sans | 400, 500, 600 | system sans |

Archivo gives headings the sturdy, signage-like presence that suits a trade tool. Public Sans is highly legible at small sizes and in glare, with proper tabular figures. Both are open-licence (SIL OFL).

Performance rules (PRD NFR-1.1, FCP under 1.5s on 4G):
- Self-host, Latin subset, WOFF2 only.
- Preload only Public Sans 400 and Archivo 700. Load other weights lazily.
- Font display swap. Fallback stacks are metric-adjusted to limit layout shift.
- Maximum of 5 font files in Phase 1.

No monospace face is used. Codes (J-1048, INV-1042, Q-1082) are set in Public Sans 600 with tabular figures.

### 4.2 Type scale

Base size is 16px. Inputs are never smaller than 16px (prevents mobile browsers zooming on focus). Nothing is smaller than 12px.

| Style | Size / line height | Family and weight | Use |
|---|---|---|---|
| title-xl | 32 / 38 (desktop only) | Archivo 700 | Page title on desktop |
| title-lg | 28 / 34 | Archivo 700 | Page title on mobile, auth screens |
| title | 22 / 28 | Archivo 700 | Sheet and drawer titles, document totals heading |
| heading | 18 / 24 | Archivo 600 | Section headings within a screen |
| body-lg | 18 / 26 | Public Sans 400 | Key values on detail screens (customer name, job title) |
| body | 16 / 24 | Public Sans 400 | Default text, form inputs, list primary line |
| body-strong | 16 / 24 | Public Sans 600 | Emphasis inside body, field values in read-only summaries |
| body-sm | 14 / 20 | Public Sans 400 | List secondary line, helper text, table cells on desktop |
| label | 14 / 20 | Public Sans 600 | Field labels, button labels (small), tab labels use caption-strong |
| caption | 12 / 16 | Public Sans 400 | Timestamps, metadata, counts |
| caption-strong | 12 / 16 | Public Sans 600 | Status chip text, tab bar labels, badges |
| money | 16 / 24 | Public Sans 600, tabular | Any amount in a list or row |
| money-lg | 28 / 32 | Archivo 700, tabular | Document total, balance due |
| money-xl | 36 / 40 | Archivo 700, tabular | Dashboard overdue amount |

### 4.3 Typography rules

1. Tabular, lining figures for all amounts, times, durations, codes and table numbers. Always.
2. Amounts show the dollar sign, thousands separator and two decimals: $1,250.00. Never round for display.
3. Line length for paragraphs (notes, terms) is at most 70 characters.
4. Headings are never all caps and never mix styles within one heading.
5. Letter-spacing is default except headings at 22px and above, which use slight negative tracking.
6. Truncate with an ellipsis only when the full text is available on tap or in the detail view. Customer names and addresses wrap to two lines before truncating. Amounts never truncate.
7. Minimum body contrast target is 7:1 (ink-900 on paper is about 16:1).
8. Support text scaling to 200% without loss of content or function.

---

## 5. Spacing, layout and shape

### 5.1 Spacing scale

Base unit is 4px. Only these values are used.

| Token | px | Typical use |
|---|---|---|
| space-1 | 4 | Icon to text gap inside small chips |
| space-2 | 8 | Label to field, icon to label, between chips |
| space-3 | 12 | Vertical padding in list rows, gap between related fields in a row |
| space-4 | 16 | Screen margin (mobile), field to field, card padding |
| space-5 | 20 | Rare. Between a heading and its content in documents |
| space-6 | 24 | Between sections on mobile, screen margin (tablet) |
| space-8 | 32 | Between sections on desktop, screen margin (desktop) |
| space-10 | 40 | Large separations on desktop |
| space-12 | 48 | Empty state vertical padding |
| space-16 | 64 | Auth screen top offset |
| heading-gap-before | 32 | Space above in-flow section headings (mapped to `space-8`, >= 2× `heading-gap-after`) |
| heading-gap-after | 8 | Space below in-flow section headings (mapped to `space-2`; next block top margin `0`) |
| stack-gap-sm | 12 | Gap below large metric values to secondary label (`space-3`, matches caption height) |
| lh-control | 1.4 | Line-height ratio for labels inside buttons, inputs, chips, and menu rows |

### 5.2 Layout grid

| Breakpoint | Width | Columns | Margin | Gutter | Navigation |
|---|---|---|---|---|---|
| Mobile | under 640 | 4 | 16 | 16 | Bottom tab bar |
| Tablet | 640 to 1023 | 8 | 24 | 16 | Left rail (72px, icons + labels) |
| Desktop | 1024 and up | 12 | 32 | 24 | Left sidebar (240px) |

Content maximum widths: lists and boards fill the available width up to 1280px; forms 560px; documents and builders 960px; reading text 70 characters.

Sticky elements on mobile: top app bar (56px), sticky filter bar when present, and a bottom action bar when a screen has one primary action. Respect device safe-area insets at the top and bottom.

### 5.3 Shape

Radius is assigned by role, not applied uniformly.

| Role | Radius | Applies to |
|---|---|---|
| none | 0 | Rows, dividers, tables, full-bleed sections |
| small | 4 | Chips (status, filter), checkboxes, badges, kanban conflict markers |
| medium | 8 | Buttons, inputs, selects, cards, toasts, menus |
| large | 16 (top corners only on mobile) | Bottom sheets, modals, side drawers |
| round | 50% | Avatars (initials), radio buttons, dots |

No pill buttons. No fully rounded filter chips.

### 5.4 Elevation and borders

- Default surfaces are flat on mobile. Separation comes from 1px borders (line) and the canvas colour difference.
- Overlays (menus, popovers, toasts, sheets, drawers, modals) and desktop WebView cards use a **3-layer dark ink (`ink-900`) shadow stack**: a 1px edge ring (`0 0 0 1px`), a tight contact shadow, and a soft lift (max blur 28px, max opacity 0.16) so surfaces stay crisp against light paper.
- Sheets, drawers and modals sit on a scrim (ink at 40%).
- A card never contains another bordered card.

---

## 6. Iconography

- One outline icon set, 24px grid, 1.75px stroke, rounded joins. Recommended: Lucide (open licence). Do not mix sets.
- Sizes: 20px inside buttons and chips, 24px in navigation and list rows, 16px inside status chips.
- A filled variant is used only for the active tab in the tab bar.
- Icons inherit the text colour of their context. Status icons use the status text colour.
- Icon-only buttons are allowed only for: back, close, search, more (overflow), clear, call, SMS, and show/hide password. Each has an accessible name and a 44px hit area. Everything else has a visible label.
- Emoji are never used as icons.
- Core icon vocabulary (fixed meanings, do not reuse for other things): home, briefcase (jobs), file-text (quotes), receipt (invoices), users (customers), calendar, settings, plus, search, phone, message, mail, share, download, more-horizontal, chevron-right, check, x, alert-triangle (warning), alert-circle (error), clock, pencil, trash, undo, wifi-off.

---

## 7. Core components

Every component below defines anatomy, states and rules. States for all interactive components: default, hover (pointer only), pressed, focus-visible, disabled, loading (where relevant).

### 7.1 Status chip

A non-interactive tag showing the state of a quote, job or invoice. The same chip appears in lists, headers, kanban cards and timelines.

**Anatomy:** 16px icon, caption-strong label, 24px height, 8px horizontal padding, 4px radius, filled with the status tint, text and icon in the status text colour.

**Rules:** never colour alone (icon and label always present); sentence-case labels; width hugs content; never wraps; never tappable (filters use filter chips instead).

| Entity | Status | Colour | Icon |
|---|---|---|---|
| Quote | Draft | grey | pencil |
| Quote | Sent | blue | send |
| Quote | Accepted | green | check |
| Quote | Rejected | red | x |
| Quote | Expired | grey | clock |
| Job | New | grey | circle (outline) |
| Job | Scheduled | blue | calendar |
| Job | In progress | teal | play |
| Job | Completed | green | check-circle |
| Job | Cancelled | grey | slash |
| Invoice | Draft | grey | pencil |
| Invoice | Sent | blue | send |
| Invoice | Partially paid | amber | circle-half |
| Invoice | Paid | green | check-circle |
| Invoice | Overdue | red | alert-circle |
| Invoice | Cancelled | grey | slash |

Overdue shows how late when space allows: "Overdue 6 days".

### 7.2 Buttons

| Variant | Appearance | Use |
|---|---|---|
| Primary | orange-500 fill, ink-900 label, medium radius | The single next step on a screen or sheet. Maximum one per view |
| Secondary | White fill, 1.5px ink-900 border, ink-900 label | Alternative actions |
| Tertiary | No fill or border, orange-700 underlined label | Low-emphasis actions (Cancel, Edit, Forgot password) |
| Destructive | Red fill, white label | Irreversible actions, used only inside a confirmation dialog |
| Icon | 44px hit area, no fill, ink-900 icon | Back, close, more, call, SMS |

**Sizes:** large 56px (bottom action bar, auth submit), default 48px, compact 40px (desktop pointer toolbars only). Minimum width 88px. Horizontal padding 20px. Label is label style (14/20, 600) at compact, body-strong (16/24) otherwise.

**States:**
- Hover (pointer): primary darkens to orange-600; secondary fills with paper-100.
- Pressed: primary orange-600; secondary paper-100; scale not changed.
- Focus-visible: 2px ink-900 outline with 2px offset (white on dark).
- Disabled: fill paper-100, label ink-500, no border change. A disabled primary must have a reason visible nearby (the missing field is marked), never a silent dead button.
- Loading: the button keeps its width; label is replaced by a spinner followed by a short verb ("Saving"); the button is disabled during the request to prevent double submit (PRD 9.1).

**Rules:**
- Mobile: primary button is full width inside a bottom action bar or at the end of a form. Secondary actions sit above it or beside it at half width.
- Pair at most two buttons side by side; cancel is tertiary and left, primary is right.
- Button labels are verb plus object where space allows: "Save customer", "Record payment".
- Destructive actions are never the default focus in a dialog.

### 7.3 Text input and form field

**Field anatomy (top to bottom):**
1. Label (label style, ink-900), always visible, never replaced by placeholder. Optional fields say "(optional)" in ink-500; required is the default and is not starred.
2. Control: 48px height, paper-0 fill, 1.5px ink-400 border, medium radius, 12px horizontal padding, body text.
3. Helper text (body-sm, ink-500), optional, reserves no space when absent.
4. Message line (body-sm), replaces helper text in warning or error states: icon plus text in status colour.

Spacing: 8px label to control, 4px control to helper, 16px between fields.

**States:**

| State | Appearance |
|---|---|
| Default | ink-400 border |
| Hover | Border darkens to ink-700 |
| Focus | 2px ink-900 border, no extra glow |
| Filled | As default; value in ink-900 |
| Read-only | paper-100 fill, no border emphasis, text selectable |
| Disabled | paper-100 fill, ink-500 text. Use sparingly; prefer read-only |
| Warning | 2px amber border, message with alert-triangle (does not block saving) |
| Error | 2px red border, message with alert-circle in red text. Field is marked invalid for assistive tech |
| Success | Only for asynchronous checks. A check icon inside the field and no message |

**Validation behaviour:**
- Validate on blur, not while typing the first time. After a field has shown an error, re-validate on every change so the error clears as soon as it is fixed.
- On submit with errors: focus moves to the first invalid field, scrolls it into view clear of sticky bars, and (when more than two fields are invalid) an error summary at the top lists each issue as a link to its field.
- Error messages say what is needed, not what is wrong: "Enter a 10-digit mobile number, like 0412 345 678".
- Never clear what the user typed on error.
- Required-field checks wait until blur or submit; never show errors on an untouched form.
- Warnings never block. Errors block only the submit action.

**Input types and behaviour:**

| Field | Behaviour |
|---|---|
| Text | Standard. Autocomplete attributes set where relevant |
| Email | Email keyboard. Trimmed on blur |
| Phone | Phone keypad. Formats as 0412 345 678 on blur. Error copy: "Enter a valid 10-digit Australian phone number" |
| Money | Decimal keypad. Dollar prefix inside the field, right-aligned digits, formats to two decimals on blur, rejects negatives except Adjustments |
| Quantity and hours | Decimal keypad, right-aligned, suffix shown (hrs, qty). Up to two decimals |
| Textarea | Min 3 lines, grows to 8 then scrolls. Character count only if a limit exists |
| Select | Native control on mobile, custom menu on desktop. Never fewer than 48px target |
| Date | Native date control on mobile. Shows as "Tue 3 Dec 2026". Desktop adds a calendar popover |
| Time | Native time control on mobile. Shows as "8:00 am". 15-minute steps |
| ABN | Numeric keypad, groups as 12 345 678 901, validates 11 digits |
| BSB | Numeric keypad, groups as 123-456, validates 6 digits |
| Account number | Numeric keypad, 6 to 10 digits |
| Password | Show/hide toggle (icon button with accessible name), rule shown as helper: "At least 8 characters" |
| Toggle | 44px hit area, label to the left, state also stated in text ("GST included" / "No GST") |
| Checkbox, radio | 24px visual, 44px hit area including label |
| Segmented control | 2 to 4 options, equal width, 48px height, selected option filled ink-900 with white text. Used for view switches and payment method |

### 7.4 Search bar

**Anatomy:** 48px height, paper-0 fill, 1.5px ink-400 border, medium radius, search icon (left), input with visible text "Search customers" style placeholder in ink-500, clear (x) icon button appears when text is present.

**Behaviour:**
- Filters the list instantly as the user types (150ms debounce). No submit button.
- Matches name, address and phone for customers; job code, title and customer name for jobs; quote and invoice numbers and customer names for those lists. Matching ignores case, spacing in phone numbers and punctuation.
- Matching text in results is shown in body-strong weight, not highlighter colour.
- Result count is announced to assistive tech ("12 customers").
- Empty result: "No customers match 'Smith Rd'" with a tertiary action "Clear search" and, on the customer screen, "Add 'Smith Rd' as a customer".
- On mobile the bar sits at the top of the list, under the header, and scrolls away with content. It does not stay sticky (filters do).
- Typeahead pickers (customer picker in forms) show a dropdown of up to 6 matches, each a list item with name and address, and a final option "Add new customer" that opens quick-add inline.

### 7.5 Chips

Two kinds, visually distinct.

**Filter chip (interactive):** 40px tall (44px hit area), 12px horizontal padding, 1.5px ink-400 border, 4px radius, body-sm 600 label, optional count in caption. Selected: ink-900 fill, white text, no border. Chips scroll horizontally on mobile with a visible partial next chip as the scroll affordance. Used for status filters (All, New, Scheduled, ...) and quote template picker.

**Info chip (read-only, inline):** like a status chip but used for flags, e.g. the scheduling conflict. Amber fill, alert-triangle icon, text as a short sentence. May wrap to two lines inside a card. Interactive only if it carries an action link ("View job").

### 7.6 Cards and surfaces

Three surface types only.

1. **List row (no card).** The default for any list. Full width, divider below, no border or radius. See 7.7.
2. **Entity card.** Used for kanban job cards and the desktop customer grid. paper-0 fill, 1px line border, 8px radius, 16px padding, no shadow. Tappable as a whole (opens detail), with distinct action buttons inside that stop propagation.
3. **Summary block.** A bordered paper-0 surface used for stat strips, totals, and grouped read-only details. Internal structure uses dividers, not further cards.

Rules: no card inside a card; no icon tile above card content; cards do not lift or animate on hover (a hover state is a border change to ink-700); a tappable card shows a pressed state with paper-50 fill.

### 7.7 List item

The primary building block of every list (customers, quotes, jobs in list view, invoices, activity, agenda).

**Anatomy (left to right):**
- Leading (optional): initials avatar 40px (customers), or a status icon, or time (agenda). Omit when it adds no information.
- Content: primary line (body, ink-900, one line, truncates), secondary line (body-sm, ink-500, up to two lines), optional tertiary line for status chip or metadata.
- Trailing: amount (money style, right-aligned), or status chip, or chevron. Not all three. Amount over chip when both are relevant; the chip moves to the tertiary line.

**Specs:** min height 64px; 12px vertical and 16px horizontal padding; divider (line-soft) inset to align with content, not under the avatar; whole row is the tap target; pressed state paper-50.

**Content patterns:**

| List | Primary | Secondary | Trailing | Tertiary |
|---|---|---|---|---|
| Customer | Name | Company if present, else suburb and phone | Call and SMS icon buttons (mobile) | none |
| Quote | Q-1082, David Smith | Switchboard upgrade | $2,640.00 | Status chip, "Expires 30 Dec" |
| Job | J-1048, Switchboard upgrade | David Smith, 12 Smith Rd | Time "8:00 am" | Status chip |
| Invoice | INV-1042, David Smith | Issued 3 Dec, due 10 Dec | Balance $660.00 | Status chip |
| Activity | "Invoice INV-1042 marked paid" | David Smith | Relative time | none |

Rows may offer swipe actions on touch, but every swipe action must also be reachable from the detail view or overflow menu. Swipe is a shortcut, never the only path.

### 7.8 Tab bar (mobile navigation)

Fixed to the bottom on mobile. Height 64px plus the bottom safe-area inset. paper-0 fill, 1px line top border.

**Tabs (5):** Home, Jobs, Quotes, Invoices, Customers.

**Each tab:** 24px icon above a caption-strong label, both always visible, equal width, full-height 64px hit area. Inactive: ink-500 outline icon and label. Active: ink-900 filled icon and label, plus a 3px orange-500 bar flush with the top edge of the tab.

**Badge:** a count badge (red fill, white caption-strong text, min 20px) appears on Invoices when invoices are overdue. Maximum "9+". Announced as "3 overdue" to assistive tech.

**Rules:**
- Switching tabs keeps each tab's scroll position and filter state.
- The tab bar hides while the on-screen keyboard is open and when a bottom sheet is open.
- Calendar and Settings are not tabs (see section 8.1).
- Selecting the active tab scrolls to top, a second time resets filters.

### 7.9 Headers

**App bar (list screens, mobile):** 56px, paper-0, 1px line bottom border. Left: page title (title-lg collapses to heading in the bar, 22px max). Right: search icon button (where the screen has search) and the primary "New" action as a compact secondary button with plus icon and label ("New job"). One header action only besides search.

**Detail header (any entity detail):** 56px bar with back icon button (left), entity code as title ("Q-1082"), more icon button (right, opens overflow menu). Below the bar, a summary block (7.6) shows: name or title (body-lg), customer name (links to profile), status chip, 2 to 3 key facts (total, date, site), then the primary action row (14.1).

**Desktop:** page header sits in the content area: title-xl on the left, primary action on the right, with filters and search in a row beneath. The sidebar replaces the tab bar.

**Sheet and drawer header:** title (title style), close icon button on the right. No sticky shadow; a divider appears only once content scrolls beneath it.

### 7.10 Navigation (desktop and tablet)

- **Sidebar (desktop, 240px):** wordmark at top, then Dashboard, Jobs, Calendar, Customers, Quotations, Invoices, and Settings at the bottom with the account name. Item height 48px, icon plus label. Active item: ink-900 text, paper-100 fill, 3px orange-500 bar on the left edge.
- **Rail (tablet, 72px):** same items, icon above caption label.
- Breadcrumbs are not used. Depth is shallow (list, then detail in a drawer or page), so back navigation and the sidebar suffice.

### 7.11 Sheets, drawers, modals and menus

| Component | Mobile | Tablet and desktop | Use |
|---|---|---|---|
| Bottom sheet | Slides up from bottom, large top radius, max height 90% of screen, drag handle, scrim | Becomes right-hand drawer | Create and edit forms (job, customer), record payment, pickers, "More" |
| Right drawer | n/a (becomes sheet) | 480px wide, full height | Customer profile, job details, create and edit forms |
| Modal dialog | Centred, 16px inset, large radius | Centred, 480px max | Confirmations only (archive, cancel, delete) and short decisions |
| Overflow menu | Bottom sheet list | Popover list | Secondary actions on a detail view |
| Popover | Not used on mobile | Dropdown for selects, date picker, typeahead | Desktop pointer contexts |

**Rules:**
- Forms with more than one screen of fields open as full-screen pages on mobile, not sheets, so the keyboard never crowds the content.
- Sheets can be dismissed by drag down, scrim tap, close button and Escape. If the form is dirty, dismissal asks "Discard changes?" with "Keep editing" (primary) and "Discard" (destructive).
- Focus is trapped inside the overlay, returns to the triggering element on close, and the page behind is inert.
- Confirmation dialogs: title states action and object ("Archive David Smith?"), one sentence of consequence ("He will be hidden from your customer list. His quotes, jobs and invoices stay."), then two buttons: tertiary "Cancel" and destructive-or-primary action named by its verb ("Archive customer").

### 7.12 Toast and banner

**Toast:** transient feedback. 8px radius, ink-900 fill, white text, optional text action (white underlined, for example "Undo"). Appears bottom centre on mobile, 16px above the tab bar; bottom left on desktop. Success toasts auto-dismiss after 4 seconds; toasts with an action stay 8 seconds; error toasts persist until dismissed or retried. One toast at a time, queued. Announced politely to assistive tech (errors assertively).

**Banner:** persistent in-flow message below the header. Used for offline status, scheduling conflicts, and "quote accepted, schedule the job" prompts. Tinted by status, icon, one sentence, optional action link, optional dismiss. Never covers content.

### 7.13 Avatar

Initials only, 40px circle (32px compact, 56px on profiles), paper-100 fill, ink-700 text in caption-strong or body-strong. No photos, no random colours. Business and customer entities share the same treatment.

### 7.14 Skeletons, empty states, error blocks

Defined in section 11.

---

## 8. Navigation model

### 8.1 Information architecture

| Level | Items |
|---|---|
| Primary (tab bar, mobile) | Home (`/dashboard`), Jobs (`/jobs`), Quotes (`/quotations`), Invoices (`/invoices`), Customers (`/customers`) |
| Reached from primary | Calendar (`/calendar`): from the Jobs view switcher and the Home schedule widget. Settings (`/settings`): from the account button in the Home header |
| Desktop sidebar | All seven items are shown directly |
| Auth (public) | `/auth` login, register, reset |

On mobile, the Jobs screen has a three-way segmented control: **Board, List, Calendar**. The `/calendar` route remains and is the same view as the Calendar segment. This keeps five tabs while meeting PRD screen requirements.

### 8.2 Global patterns

- **Creating things:** every list header has a "New ..." action. Home has a "New" button opening a sheet with "New quote", "New job", "New customer". Creating from a customer profile pre-fills the customer.
- **Back behaviour:** the back button returns to the previous screen in the same tab, preserving scroll and filters. Deep links open the detail with back leading to its list.
- **Detail views:** on mobile, quote and invoice details are full pages; job and customer details open as sheets over the list; on desktop all details open in the right drawer except quote builder and invoice detail which are pages.
- **Linking between entities:** customer names, job codes, quote numbers and invoice numbers are links everywhere they appear in detail views.
- **Contact shortcuts:** phone numbers open `tel:`, SMS opens `sms:`, emails open `mailto:`. Each is an explicit button with an icon and label, never an unmarked link.
- **Session expiry:** on an authentication failure the app saves unsaved form state in memory, redirects to login, and returns the user to the same screen after login with the draft restored.

---

## 9. Forms (patterns)

### 9.1 General layout

- Single column. Labels above fields. One field per row, except short related pairs on mobile (hours and rate, date and time, BSB and account) which may sit side by side at 50% each with 12px gap, and only when each fits in 160px.
- Group related fields under a heading (heading style) with 24px above each group. Do not number sections unless the form is truly a sequence.
- Order fields by what the user knows first. For customers: name, mobile, email, service address, then optional fields.
- Primary submit button at the end of the form on mobile in a sticky bottom bar (56px). On desktop it sits bottom-right of the form or drawer.
- Autofocus the first field on short forms (customer quick-add, record payment). Never autofocus on long forms.
- Unsaved changes are guarded on navigation away.
- Smart defaults over blank fields: today's date, 30-day quote expiry (PRD Decision 3), payment terms from settings, GST on, amount prefilled with the balance due.

### 9.2 Specific forms

| Form | Fields (in order) | Notes |
|---|---|---|
| Login | Email, Password, Remember me, Forgot password link | Submit label "Log in". Error: "Email or password is incorrect" without saying which |
| Register | Your name, Business name, Email, Password, Trade specialty (select) | Trade specialty chooses default quote templates. Submit "Create account" |
| Reset | Email, then new password | Confirmation screen states where the email was sent |
| Customer | Full name, Mobile, Email, Company (optional), Service address, Billing address (checkbox "Same as service address"), Internal notes | Duplicate warning is amber and non-blocking: "A customer with this mobile already exists: David Smith. View customer" |
| Customer quick-add (inline in quote and job) | Name, Mobile | Four fields max; saves and selects the customer without leaving the parent form |
| Job | Customer, Title, Job type, Site address (prefilled from customer), Date, Start time, Duration (hours), Cost estimate, Internal notes | Conflict check runs as soon as date, time or duration change (section 14.4) |
| Quote | Customer, Template, Title, Expiry date, Line items, GST toggle, Notes | See section 15.5 |
| Payment | Amount, Date, Method, Notes (optional) | See section 15.7 |
| Business profile | Business name, ABN, Trade licence number, Phone, Email, Address | Grouped under "Business details" |
| Financial settings | BSB, Account number, Payment terms (days), Standard quote notes, GST default toggle | Grouped under "Payments and documents" |

---

## 10. Line-item row (shared by quotes and invoices)

The most reused and most error-sensitive component. One component, three variants, three modes. Quotes and invoices use the identical component so users learn it once.

### 10.1 Variants

| Variant | Fields | Calculation |
|---|---|---|
| Labour | Description, Hours, Rate ($/hr) | Hours × Rate |
| Material | Description, Quantity, Unit cost ($/unit) | Quantity × Unit cost |
| Adjustment (invoices only) | Description, Amount (can be negative) | Amount |

The line total is computed, read-only and always visible. Calculation uses exact decimal arithmetic rounded to two places per line (PRD NFR-3.2). Subtotal is the sum of rounded line totals.

### 10.2 Modes

1. **Edit mode (builder).** Fields are editable inline. See layouts below.
2. **View mode (detail screens).** Read-only. Description, then quantity and rate as secondary text ("3.5 hrs × $95.00"), line total right-aligned.
3. **Document mode (preview and print).** Table layout with columns: Description, Qty or Hours, Rate or Unit cost, Amount. Numbers right-aligned in tabular figures.

### 10.3 Edit mode layout

**Mobile (under 640):** each row is a stacked block separated from the next by a divider, not a card.

```
Labour
+-------------------------------------------+
| Description                               |
| [ Switchboard install and test         ]  |
|                                           |
| Hours            Rate ($/hr)              |
| [ 3.5      ]  x  [ $ 95.00        ]       |
|                                           |
| [trash] Remove               Line total   |
|                                 $332.50   |
+-------------------------------------------+
```

- Description is full width, wraps, grows to three lines.
- Numeric fields sit side by side, each at least 120px, with a multiplication sign between.
- Line total is right-aligned in money style; the remove action is a tertiary icon-and-label button at the left of the same line.
- The type is shown by the group heading (Labour, Materials), not by a badge on every row.

**Tablet and desktop (640 and up):** one grid row per item with columns: Description (flexible), Hours or Quantity (96px), Rate or Unit cost (120px), Line total (120px, read-only), Remove (44px icon button). Column headers appear once per group. Rows have a 56px minimum height and a divider between.

### 10.4 Group and totals structure

- Line items are grouped under **Labour** and **Materials** headings (heading style), each with its own subtotal on the group footer. Invoices add a third group **Adjustments** only when one exists.
- Each group ends with an add button: "Add labour" or "Add material" (secondary, full width on mobile). The new row is added at the group end and its description field takes focus.
- A template insertion fills groups with prefilled rows; users edit values in place.
- Totals block follows the groups (summary block, section 7.6):

| Row | Style | Notes |
|---|---|---|
| Subtotal | body, money | |
| GST (10%) | body, money | Shows "No GST" and $0.00 if the toggle is off. Toggle sits in the same row |
| Total | title / money-lg | Strongest element in the block |
| Paid so far (invoices) | body, money | Only when payments exist |
| Balance due (invoices) | money-lg, red if overdue | Strongest element on invoices |

- On mobile, a sticky summary bar above the bottom action shows "Total $2,640.00" in money-lg and the primary action (for example "Preview and share"), so the total is always visible while scrolling lines.

### 10.5 Behaviour

- Recalculate on every keystroke; no layout shift because widths are fixed and figures are tabular.
- Empty or zero rows: a row with no description and zero amount is dropped on save without warning; a row with an amount and no description is flagged "Add a description".
- Validation: hours, quantity and rates must be zero or more; at most two decimals; description required when an amount exists; maximum amounts sanity-checked with a warning (not an error) above $100,000.
- Remove deletes immediately and shows a toast "Line removed. Undo" for 8 seconds. No confirmation dialog.
- Reorder: drag handle on desktop; on mobile, a "Reorder" mode in the group heading overflow. Reordering is optional for Phase 1.
- When an invoice is generated from a job or quote, copied rows are marked in the read view only as part of normal content (no "copied" badge). Rows added on the invoice behave identically.
- Keyboard: Tab moves description to quantity to rate; Enter in the last field of the last row adds a new row of the same type.

---

## 11. Loading, empty and error states

### 11.1 Loading

| Context | Pattern |
|---|---|
| Lists and tables | Skeleton rows matching exact final row height, spacing and column positions; 6 rows on mobile, enough to fill the viewport on desktop. paper-100 blocks with a slow opacity pulse (about 1.4s). No spinners for list loads |
| Kanban | Four lanes with 3 skeleton cards each |
| Dashboard | Skeleton for the stat strip, schedule list, and widget lists with the final dimensions |
| Detail views | Header and summary block render immediately from list data when available; remaining sections skeleton |
| Buttons | Inline spinner replacing the icon, label becomes a progressive verb, button disabled (section 7.2) |
| Whole-screen initial load | App shell (tab bar, header) renders immediately; content area shows skeletons |
| Document preview | Skeleton page shape at A4 ratio |
| Tab switches | Instant. Show cached data immediately and refresh in the background (PRD NFR-1.3). A thin 2px orange progress line under the header appears only if the refresh exceeds 600ms |

Reduced motion: skeleton pulse is replaced by a static fill.

### 11.2 Empty states

**Anatomy:** centred block with 48px vertical padding: a 48px line icon in ink-500 (no tile, no illustration scene), a heading (heading style), one sentence of explanation (body, ink-500, 60 characters per line max), and one primary button. A secondary text link is allowed. The empty state replaces the list area only; header and filters remain.

| Screen | Heading | Explanation | Primary action |
|---|---|---|---|
| Jobs (none at all) | No jobs yet | Jobs you create or book from accepted quotes show up here. | Add a job |
| Jobs (period or filter) | No jobs scheduled for this period | Try another date range or filter. | Add a job |
| Quotes | No quotations created yet | Start from a template and send your first quote in under a minute. | Create quotation from template |
| Customers | Your customer directory is empty | Add a customer once and reuse their details on every quote and job. | Add first customer |
| Invoices | No invoices issued | Bill a completed job in one tap. | View completed jobs |
| Customer history | Nothing here yet | Quotes, jobs and invoices for this customer appear here. | New quote |
| Search or filter, no results | No [things] match "[term]" | Check the spelling or clear the search. | Clear search |
| Dashboard schedule | Nothing booked today | Your next job is Tue 3 Dec, 8:00 am. | View calendar |
| Calendar day | No jobs on this day | | Add a job |

Filtered-empty and truly-empty are different screens with different copy. Never show the truly-empty onboarding message when the user merely filtered everything out.

### 11.3 Errors

| Error | Presentation | Copy pattern |
|---|---|---|
| Field validation | Inline message under the field (section 7.3) | What to enter: "Enter a valid 10-digit Australian phone number" |
| Form submit failed (server) | Error summary banner at top of form; fields keep values; submit button re-enabled | "We couldn't save this job. Check your connection and try again." |
| Network or server (action) | Persistent error toast with "Retry" | "Unable to connect to server. Check your connection." |
| Optimistic update rolled back | Toast with the change named | "Couldn't mark job completed. Change undone." |
| Screen load failed | Error block replacing the list area: alert icon, heading, one sentence, "Try again" primary | "Couldn't load invoices" / "Check your connection and try again." |
| Offline | Persistent banner below the header: wifi-off icon, "You're offline. Changes can't be saved until you reconnect." Submit buttons are disabled with this reason shown. Drafts are kept in memory | |
| Not found | Full-page: "That quote doesn't exist or was deleted." with "Back to quotes" | |
| Session expired | Redirect to login with message "Your session ended. Log in to continue." | |
| Scheduling conflict | Amber info chip and banner, non-blocking: "Overlaps J-1048 (David Smith, 8:00 am)" with "View job" and "Change time" | |
| Duplicate customer | Amber inline warning under the field, non-blocking | |
| Payment greater than balance | Field error: "Amount can't be more than the $660.00 balance due." | |

Error writing rules: say what happened, say what to do, no apology, no codes shown to the user, no blame. Never use red for non-errors.

---

## 12. Interactions and animation

### 12.1 Motion tokens

| Token | Duration | Use |
|---|---|---|
| instant | 80ms | Press feedback |
| fast | 150ms | Chips, toggles, hover, focus |
| base | 220ms | Sheet and drawer open and close, accordion, banner enter |
| slow | 320ms | Reserved: payment confirmation moment, view transitions on desktop |

Easing: `cubic-bezier(0.32, 0.72, 0, 1)` (`ease-out`) for entering and exiting elements, `cubic-bezier(0.77, 0, 0.175, 1)` (`ease-in-out`) for on-screen moves/resizes, and `ease` (150ms) for hover/colour changes (`@media (hover: hover) and (pointer: fine)` only). Exits run ~25% faster than enters (`170ms`). Buttons scale to `0.97` on `:active`, popovers/modals start at `scale(0.95–0.97)` (never `0`), submit errors use a `360ms` horizontal shake, and table/list row sweeps use instant state swaps. Animate only opacity and transform (`will-change: transform` only on active moving overlays); loading spinners keep moving under `prefers-reduced-motion: reduce`.

### 12.2 Rules

1. Motion answers an action (open, expand, confirm, move). There are no scroll-triggered entrances, staggered page-load fades, parallax, or hover lift effects.
2. The interface must be fully usable with all motion removed. When the user prefers reduced motion, durations drop to instant, slides become fades, skeleton pulses become static, and the confirmation moment becomes a plain state change.
3. Touch feedback: pressed state appears within 80ms of touch start. No tap delay.
4. Optimistic updates: lists and statuses update immediately on action; the change rolls back with a toast if the request fails (PRD NFR-1.3).
5. Never block the user for animation. Inputs are accepted while transitions run.

### 12.3 Specific interactions

| Interaction | Behaviour |
|---|---|
| Sheet and drawer | Slide up (mobile) or in from right (desktop) in base duration; scrim fades in; drag handle supports swipe down to dismiss with velocity threshold |
| Tab switch | Instant swap, no slide; content area keeps scroll position |
| Status change (job card) | Card moves to the new column (kanban) or the chip changes (list) with a 150ms cross-fade; a toast confirms with Undo |
| Kanban drag | Touch: long-press 250ms to lift. Pointer: drag after 8px movement. Lifted card gets overlay elevation and a slight scale (1.02); source slot shows a dashed outline; target lane highlights with a 2px ink-900 border; edge auto-scroll while dragging. Drop animates in fast duration. Every drag has a non-drag equivalent (section 14.2) |
| Calendar drag | Same lift rules; the target slot shows the proposed time label; conflicts show amber immediately before drop |
| Pull to refresh | Mobile lists support it; a spinner appears under the header |
| Accordion and expandable rows | Height animates only inside a bounded container; content is not scrolled out of view |
| Add line item | New row appears without animation; description focused; scroll keeps the row clear of the keyboard and sticky bar |
| Remove line item | Row collapses in fast duration; Undo toast |
| Copy or share | Button label changes to "Link copied" for 2 seconds; no toast |
| Long actions (more than 400ms) | Button shows loading state; if over 3 seconds, helper text "Still working" appears |

### 12.4 The one signature moment

When a recorded payment brings the balance to $0.00, the invoice header resolves the transition in the slow duration: the balance figure updates, the status chip changes from Sent, Overdue or Partially paid to Paid, and its check icon draws in. The toast reads "Payment recorded. Invoice paid." This is the single piece of non-functional motion in the product, earned by the user's action. Under reduced motion it is an instant state change.

---

## 13. Responsive behaviour

### 13.1 Rules by breakpoint

| Element | Mobile (under 640) | Tablet (640 to 1023) | Desktop (1024 and up) |
|---|---|---|---|
| Navigation | Bottom tab bar | Left rail | Left sidebar |
| Page header | App bar with title and "New" | Title row inside content | Title row with primary button right |
| Lists | Single-column list rows | List rows, optional two-pane (list + detail) | Table (jobs, quotes, invoices) or card grid (customers) |
| Kanban | One lane at a time; a segmented lane switcher with counts at top; swipe horizontally between lanes with the next lane's edge visible | Two to three lanes visible, horizontal scroll | Four lanes visible side by side, each 280 to 320px |
| Forms | Full-screen pages or bottom sheets; single column | Right drawer 480px | Right drawer 480px or centred page at 560px |
| Calendar | Month grid compact with job count markers; selected day agenda below the grid; week view shows a 3-day window | Month plus side agenda panel; full week view | Month or week with side panel (320px) for the selected day |
| Quote builder | Stacked, sticky total and action bar | Stacked with side-by-side numeric fields | Two columns: builder (max 640) and live totals and preview summary (320) |
| Dashboard | Single column in a fixed priority order | Two columns | Main (8 cols) and side (4 cols) |
| Dialogs | Centred with 16px inset, buttons stacked full width | Centred, buttons right | Same |
| Documents (preview) | Scaled to fit width, scroll vertical | Fit width | A4 centred at 720px |
| Tables | Do not exist; replaced by list rows | Table when all columns fit, else list | Table |

### 13.2 Principles

- Design for 375px first. Test at 320px, 375px, 430px, 768px, 1024px and 1440px. No horizontal page scroll at any width down to 320px (kanban lane scroll is the one allowed exception).
- Thumb zone: the most frequent actions (primary button, tabs, filters) are in the lower two-thirds of the screen; destructive or rare actions sit in overflow menus at the top.
- Landscape phones: tab bar stays; sticky bars shrink to 48px; sheets cap at 80% height.
- On-screen keyboard: sticky bottom action bar rides above the keyboard; the tab bar hides; the focused field scrolls into view with 16px clearance above the keyboard.
- Input modes match the data (numeric, decimal, tel, email) to show the right keypad.
- Tables on tablet and desktop have sticky headers, right-aligned numeric columns, 56px rows, and row click opening the detail. Column sorting is available on date, amount and status.
- Images and previews never overflow; documents scale.
- Safe areas respected on notched devices.

---

## 14. Status-driven workflows

### 14.1 Primary action by status

Each detail view shows a single primary button determined by status. Secondary actions go in a row below or in the overflow menu.

| Entity and status | Primary | Secondary | Overflow |
|---|---|---|---|
| Quote, Draft | Share quote | Edit | Duplicate, Delete |
| Quote, Sent | Mark accepted | Mark rejected, Share again | Edit, Duplicate |
| Quote, Accepted | Schedule job | Generate invoice | Duplicate |
| Quote, Rejected or Expired | Duplicate as new quote | n/a | Delete |
| Job, New | Schedule job | Edit | Cancel job |
| Job, Scheduled | Start job | Reschedule | Cancel job |
| Job, In progress | Mark completed | Edit | Cancel job |
| Job, Completed | Generate invoice | View invoice if one exists | Reopen job |
| Job, Cancelled | Reopen job | n/a | n/a |
| Invoice, Draft | Share invoice | Edit | Delete |
| Invoice, Sent, Partially paid or Overdue | Record payment | Share again, Download PDF | Edit, Cancel invoice |
| Invoice, Paid | Download PDF | n/a | Reopen |

Moving a quote to Accepted immediately shows a banner with the "Schedule job" action (PRD US-04). Generating an invoice navigates to the draft invoice with the primary action "Share invoice" ready, supporting the under-20-seconds goal.

### 14.2 Kanban

**Columns:** New, Scheduled, In progress, Completed. Cancelled jobs are hidden by default and shown via a "Show cancelled" filter chip.

**Lane header:** title (heading), count (caption), and nothing else. Lanes sit on paper-100 as sunken areas; cards sit on top. Lane order is fixed.

**Job card:**
- Line 1: job code and title (body-strong; the code in ink-700).
- Line 2: customer name.
- Line 3: date and start time, duration ("Tue 3 Dec, 8:00 am, 2.5 hrs").
- Line 4: site address, truncated to one line.
- Conflict chip when overlapping.
- Footer: one next-step button sized 44px high ("Start job", "Mark completed", "Generate invoice") plus an overflow icon button for other actions.

**Moving cards, three equivalent ways (PRD US-06):** drag and drop, the next-step button on the card, and a "Move to" option in the overflow menu. Keyboard users lift with Space, move with arrow keys, and drop with Space; changes are announced.

### 14.3 Calendar

- **Month view:** 7-column grid; each day cell at least 44px tall on mobile. Days with jobs show up to three small status-coloured markers (shape-differentiated by status icon is not required at this size; the day agenda carries the full information) and "+2" beyond three. Today has a 2px ink-900 ring; the selected day is ink-900 fill with white text. Days with a conflict show an amber triangle marker.
- **Week view:** time axis 6 am to 6 pm by default and scrolls to the current time. Job blocks are positioned by start and duration with the job code, customer and time. Conflict blocks use an amber outline, a diagonal-stripe fill, and the alert-triangle icon, so conflicts are visible without colour.
- **Day agenda (side panel on desktop, below the grid on mobile):** list rows with time on the left, job title, customer, and address (with a "Directions" text action opening the device maps). Header shows the date and a conflict banner when present.
- **Navigation:** previous and next buttons (44px), a "Today" secondary button, and a month and week segmented control. Swipe horizontally on mobile to move between months or weeks.
- **Rescheduling:** edit date and time through the job sheet, or drag to a new slot where drag is supported. Both paths show the same conflict check.

### 14.4 Conflict detection

- Check runs live when date, start time or duration changes, in the job form, on calendar drag, and on kanban scheduling.
- Result is a warning, never a block: an amber info chip below the time fields ("Overlaps J-1048 (David Smith, 8:00 am)") with "View job" and "Change time" actions.
- The chip remains visible on the job card, in list rows, and on the calendar until resolved.
- Overlap is defined as any shared time between two jobs with a scheduled status for the same user.

---

## 15. Page-level layout guidance

All wireframes show the mobile layout. Desktop adaptations follow section 13.

### 15.1 Dashboard (`/dashboard`)

**Priority order on mobile (John's questions, in order):** What am I doing today? Who owes me money? What needs following up? How is the month going?

```
+-----------------------------------+
| Good morning, John    [account]   |
| Tue 3 Dec                         |
+-----------------------------------+
| Today                             |
| 8:00 am  J-1048 Switchboard...    |
|          David Smith, 12 Smith Rd |
| 11:30 am J-1050 Hot water...      |
| [!] J-1052 overlaps J-1050        |
| View calendar                     |
+-----------------------------------+
| Money owed                        |
| $4,820.00 unpaid                  |
| $1,540.00 overdue (red text)      |
| 6 invoices sent                   |
| [ View overdue invoices ]         |
+-----------------------------------+
| 42 Customers | 3 Active | 11 Done |
| (stat strip, 4 cells, one block)  |
+-----------------------------------+
| Quotes awaiting reply             |
| Q-1082 David Smith  $2,640.00     |
|   Sent 5 days ago    [Follow up]  |
| ...                               |
+-----------------------------------+
| Revenue (last 6 months)           |
| (bar chart)                       |
+-----------------------------------+
| Recent activity (5 items)         |
+-----------------------------------+
| Home  Jobs  Quotes  Invoices  Cust|
+-----------------------------------+
```

**Rules:**
- Header greeting is body-lg with the date in caption. This is orientation, not decoration.
- "Today" shows the next three jobs (PRD 3.8) as list rows. Tapping a row opens the job; each row has a "Directions" text action.
- "Money owed" is the strongest block: unpaid total in money-xl, overdue amount in red money style only when above zero, count of sent invoices, and a direct link into the invoice list pre-filtered by overdue.
- The four PRD KPIs (customers, active jobs, completed this month, open quotes) form one **stat strip**: a single summary block divided into four cells by vertical dividers (two by two on small phones), each with a number in money-lg style and a label in body-sm. Each cell links to its list. They are not four separate cards, and have no icons or gradients.
- "Quotes awaiting reply" rows have a "Follow up" tertiary action opening a sheet with "Call", "SMS" and "Email" actions.
- Revenue chart: simple monthly bars in ink-300 tone with the current month in ink-900; the value labelled on each bar; no gridline clutter; no gradient; a "View as table" toggle for accessibility. Chart is last on mobile and sits in the main column on desktop.
- Recent activity is a plain list (section 7.7) limited to five items with "See all customer history" not applicable; there is no separate page in Phase 1, so no link.
- Desktop: main column (8) holds Today, Revenue, Quotes awaiting reply; side column (4) holds Money owed and Recent activity; the stat strip spans the top.

### 15.2 Jobs (`/jobs`)

```
+-----------------------------------+
| Jobs                [+ New job]   |
| [Board | List | Calendar]         |
| [All][New][Scheduled][In prog]... |
| [Search jobs                 ]    |
+-----------------------------------+
| (content: one kanban lane or list)|
```

- View switcher is a segmented control (48px).
- Filter chips: All, New, Scheduled, In progress, Completed, with counts. On Board view on mobile the chips act as the lane switcher.
- Additional filters (date range, customer) open from a "Filters" secondary button into a sheet.
- List view rows follow the job pattern in 7.7. On desktop, List view is a table with columns: Job, Customer, Scheduled, Status, Estimate (right-aligned).
- Create or edit job: sheet (mobile full page) with fields in section 9.2. Customer selector first, which prefills the site address.
- Job detail (sheet or drawer): summary block with code, title, status chip, customer link, date and time, address with "Directions", estimate; primary action by status; sections for Description and notes, Linked quote, Linked invoice.

### 15.3 Customers (`/customers`)

- Header "Customers" with "New customer". Search bar directly below with instant typeahead. Filter chips: Active, Archived.
- Mobile: list rows with initials avatar; trailing Call and SMS icon buttons (44px each). Desktop: a grid of entity cards (three columns on wide screens) showing name, company, address, mobile, and four labelled action buttons in a row (Call, SMS, New quote, New job).
- Customer profile (sheet on mobile, drawer on desktop):

```
+-----------------------------------+
| [back]                    [more]  |
| [DS] David Smith                  |
| Smith Electrical Pty Ltd          |
| 0412 345 678  d.smith@email.com   |
| 12 Smith Rd, Port Macquarie       |
| [Call] [SMS] [New quote] [New job]|
+-----------------------------------+
| History:  All | Quotes | Jobs | Inv |
| Tue 3 Dec  Invoice INV-1042 paid  |
| Tue 3 Dec  Job J-1048 completed   |
| Mon 25 Nov Quote Q-1082 accepted  |
| ...                               |
+-----------------------------------+
| Internal notes                    |
+-----------------------------------+
```

- Quick action buttons on the profile are secondary buttons, 48px, equal width, icon above label.
- History is the **timeline** component (section 16.1).
- Archive lives in the overflow menu with a confirmation dialog.

### 15.4 Quotations (`/quotations`)

- List with filter chips: All, Draft, Sent, Accepted, Rejected. Expired appears under Rejected and Expired grouping label "Closed" is not used; Expired is its own chip when any exist.
- Row pattern per 7.7. A sort control (newest, amount, expiry) is in the Filters sheet.
- Default sort: Sent quotes nearest expiry first within a "needs follow-up" mindset; otherwise newest first. The chosen sort persists.

### 15.5 Quote builder

A single scrolling form. No numbered steps; headings name each part.

```
+-----------------------------------+
| [x] New quote               [more]|
+-----------------------------------+
| Customer                          |
| [ Search or add customer       ]  |
|                                   |
| Template                          |
| [Electrical][Plumbing][Carpentry] |
| [Painting][Blank]                 |
|                                   |
| Quote title                       |
| [ Switchboard upgrade          ]  |
| Valid until                       |
| [ 30 Dec 2026                  ]  |
|                                   |
| Labour                            |
|  (line-item rows)                 |
|  [ Add labour ]       Subtotal    |
| Materials                         |
|  (line-item rows)                 |
|  [ Add material ]     Subtotal    |
|                                   |
| Totals                            |
|  Subtotal            $2,400.00    |
|  GST (10%) [on]        $240.00    |
|  Total               $2,640.00    |
|                                   |
| Notes and terms                   |
| [ prefilled from Settings      ]  |
+-----------------------------------+
| Total $2,640.00 [Preview & share] |
+-----------------------------------+
```

- Customer picker is a typeahead input; "Add new customer" opens inline quick-add and returns with the customer selected.
- Template chips replace the line items group content; if the quote already has items, selecting a template asks "Replace current items?" with "Replace" and "Add to existing".
- Template pick, line-item edit and total check should all be reachable without leaving this screen, supporting the 60-second goal.
- The quote is saved as Draft automatically as the user works. A small "Saved" caption in the header confirms, with no toast.
- Preview and share opens the document preview (section 18) as a full-screen sheet with actions: "Share" (device share sheet or email), "Download PDF", "Print". Sharing marks the quote Sent after confirmation text "Mark quote as sent?" only if the user has not already sent it.
- Desktop: two columns; right column shows the live totals and a thumbnail preview of the document.

### 15.6 Invoices (`/invoices`)

- List with filter chips: All, Sent, Partially paid, Overdue, Paid, Draft. Overdue chip shows the count in red text.
- Row shows balance due as trailing amount (not total) with the status chip below.
- Invoice detail (page):

```
+-----------------------------------+
| [back] INV-1042           [more]  |
+-----------------------------------+
| David Smith                       |
| [Overdue 6 days]                  |
| Issued 3 Dec    Due 10 Dec        |
| Job J-1048                        |
+-----------------------------------+
| Balance due                       |
| $660.00                           |
| (money-lg, red when overdue)      |
| [ Record payment ]  (primary 56)  |
+-----------------------------------+
| Line items (view mode)            |
| Subtotal / GST / Total            |
| Paid so far                       |
+-----------------------------------+
| Payments received                 |
| 5 Dec  Bank transfer   $1,980.00  |
+-----------------------------------+
| Pay to: BSB 123-456               |
| Account 12345678                  |
+-----------------------------------+
```

- The balance due block is the focal point; it appears above the line items because the user opens this screen to chase or record money.
- Payment history is a list of rows; each can be edited or removed from its overflow with confirmation.
- Bank details block repeats the settings values and is also in the document.

### 15.7 Record payment

Bottom sheet on mobile, centred modal on desktop.

- Title "Record payment". Context line: "INV-1042, David Smith, balance $660.00".
- Fields: Amount (prefilled with balance due, money field), Date paid (default today), Method (2 by 2 grid of selectable options: Bank transfer (EFT), Cash, Card terminal, Cheque; one selected), Notes (optional).
- Live preview directly under the fields: "Balance after this payment: $0.00" in money-lg, updating as the amount changes. Becomes amber with "Partially paid" if above zero.
- Primary button states the value: "Record payment $660.00". Cancel is tertiary.
- On success the sheet closes, the invoice header updates, and the confirmation moment (12.4) plays if the balance reaches zero.

### 15.8 Calendar (`/calendar`)

See section 14.3. Mobile layout: segmented control (Month, Week), month grid, then selected day agenda. Header action is "New job" with date prefilled to the selected day.

### 15.9 Settings (`/settings`)

- Single column form grouped under headings: **Business details**, **Payments and documents**, **Account**.
- Business details: business name, ABN, trade licence number, phone, email, address.
- Payments and documents: BSB, account number, payment terms in days, standard quote notes, GST default toggle.
- Account: name, email, change password, log out.
- Save is a sticky bottom action ("Save changes") that is disabled until a field changes. A "Saved" caption confirms; no navigation away.
- Preview of how the business header looks on a document is shown beneath the business details group (a small document header preview), because these fields drive quote and invoice headers.

### 15.10 Authentication (`/auth`)

- Single centred column, max 400px, 64px top offset on mobile, no hero, no illustration, no split screen.
- Wordmark "TradieFlow" (Archivo 700) above the title, left-aligned with the form. One line of plain text beneath the title only where needed.
- Login: Email, Password with show/hide, Remember me checkbox, Forgot password tertiary link, large primary "Log in", then a text link "Create an account".
- Register: as section 9.2. Password rule shown as helper before any error.
- Reset: success state tells the user exactly what to do next ("We've sent a link to d.smith@email.com").
- Errors do not distinguish unknown email from wrong password.

---

## 16. Additional components

### 16.1 Timeline

Used in customer history (PRD US-10, FR-9.3).

- Vertical list grouped by date headings (caption-strong, ink-500). Each entry is a list row with a 24px type icon on a 1px vertical connector line, text, and a time.
- Entry text names the thing and the event: "Quote Q-1082 accepted", "Job J-1048 completed", "Invoice INV-1042 marked paid", "Payment of $660.00 recorded (bank transfer)".
- Entry text is a link to the entity.
- Filter via a segmented control or chips: All, Quotes, Jobs, Invoices.
- Dates: relative for the last 7 days ("Tue 8:00 am"), absolute after ("25 Nov 2026").

### 16.2 Stat strip

A single summary block divided into 2 to 4 cells with rules. Each cell: number (money-lg style or numeric equivalent), label (body-sm). Entire cell is a link to the list it counts. Four cells in a row on tablet and desktop, two-by-two under 400px.

### 16.3 Document preview and print layout

Applies to quotes and invoices (PRD FR-4.6, FR-7.7).

- Rendered as paper-0 A4 portrait on a paper-100 backdrop in preview.
- Header: business name (Archivo 700), ABN, licence number, address, phone, email on the left; document type, number and dates on the right.
- Customer block: name, company, site address.
- Line items in table form (Labour group, Materials group, group subtotals).
- Totals right-aligned beneath; total in money-lg.
- Quote: validity date, notes and terms. Invoice: due date, payment terms, and a bordered "How to pay" block with BSB and account number and the invoice number as the payment reference.
- Print stylesheet: black on white, no orange fills (the only brand colour on print is the wordmark in ink-900), 11pt body, tabular figures, margins 18mm, rows never split across pages, page numbers in the footer, and repeating table header on continued pages.
- Status chips are not printed. A paid invoice prints a "Paid" label in ink-900 text with a 1.5px border.

### 16.4 Charts

One chart type in Phase 1: the monthly revenue bar chart. Rules: single hue, current period emphasised, values labelled directly, axes minimal, accessible table alternative, no tooltips as the only way to read values, no animation on load.

---

## 17. Accessibility

Target: WCAG 2.2 level AA, with outdoor-use contrast goals beyond AA.

### 17.1 Requirements

| Area | Requirement |
|---|---|
| Contrast | Text 4.5:1 minimum (body targets 7:1). Large text and UI boundaries 3:1. Re-verify when palette changes |
| Colour independence | Status always has icon and text. Conflicts use an icon and a striped fill. Errors use an icon and message |
| Touch targets | At least 44 by 44px for every interactive element (WCAG 2.2 requires 24px; this product uses 44px as a floor). Minimum 8px between adjacent targets |
| Focus | Visible focus on every interactive element: 2px ink-900 outline with 2px offset. Never removed. Focus order follows visual order. Focus not obscured by sticky bars (scroll padding accounts for header and bottom bar) |
| Keyboard | Everything operable by keyboard. Kanban, calendar drag and sheet gestures have keyboard equivalents. No keyboard traps; overlays trap focus deliberately and release on close |
| Screen readers | Semantic landmarks (header, nav, main). One h1 per screen. Headings nested in order. Lists use list markup. Tables use table markup with headers on desktop |
| Forms | Every control has a programmatic label. Required, invalid and described-by states are exposed. Error summary links to fields. Helper and error text associated with the field |
| Live regions | Toasts and form errors announced. Search result counts announced. Kanban moves and conflict warnings announced. Loading states announced once ("Loading jobs") and completion announced |
| Status | Status chip text is read as part of the item ("Invoice INV-1042, David Smith, $660.00, overdue 6 days") |
| Money | Amounts are single text nodes so assistive tech reads "660 dollars", not split fragments. Negative amounts use a proper minus sign |
| Motion | Respect the reduced-motion preference everywhere (section 12.2). No flashing. No auto-playing animation beyond the one payment moment |
| Zoom and reflow | Layout holds at 200% text size and 320px width without two-dimensional scrolling (except kanban lanes and wide tables in scroll containers) |
| Orientation | Works in portrait and landscape |
| Time limits | Session expiry preserves drafts; no timed actions other than toast dismissal, and actionable toasts last 8 seconds with persistent alternatives (the Undo is also available in the overflow menu where practical) |
| Target size in text | Inline links in paragraphs are underlined and have enough line spacing; actions in lists use full-row targets |
| Language | Document language set to en-AU |
| Skip link | "Skip to main content" visible on focus on desktop |
| Dialogs | role and label set, focus moves in, Escape closes, focus returns to trigger |
| Calendar | Grid semantics with day labels; selected day and today announced; arrow keys move between days; Page Up and Page Down switch months |
| Drag and drop | Always has a button or menu alternative |
| Charts | Data available as a table; not reliant on colour or hover |

### 17.2 Testing checklist (per component and screen)

1. Keyboard only: complete the main task without a mouse.
2. Screen reader pass (VoiceOver on iOS, TalkBack on Android, one desktop reader).
3. 200% zoom and 320px width.
4. Reduced motion on.
5. Outdoor simulation: maximum screen brightness reduction and grayscale; status must still be distinguishable.
6. One-handed use on a 6.7-inch phone: primary actions reachable by thumb.
7. Run the Impeccable `audit` pass and detector (`npx impeccable detect`) and resolve P0 and P1 findings.

---

## 18. Formatting conventions (Australian)

| Item | Format | Example |
|---|---|---|
| Currency | AUD, dollar sign, thousands separator, two decimals | $1,250.00 |
| Negative amounts | Proper minus sign before the dollar sign | −$50.00 |
| Date (UI) | Weekday, day, month abbreviation, year when not current | Tue 3 Dec; 3 Dec 2026 |
| Date (documents) | Day, month name, year | 3 December 2026 |
| Time | 12-hour, lowercase am and pm | 8:00 am |
| Duration | Hours with up to one decimal | 2.5 hrs |
| Phone | Mobile grouping 4-3-3 | 0412 345 678 |
| ABN | 2-3-3-3 | 12 345 678 901 |
| BSB | 3-3 with hyphen | 123-456 |
| Codes | Prefix, hyphen, number | Q-1082, J-1048, INV-1042 |
| GST label | "GST (10%)" always shown on documents | |
| Addresses | Street, suburb, state, postcode on separate lines in documents; one line in lists | 12 Smith Rd, Port Macquarie NSW 2444 |
| Spelling | Australian English | colour, organisation |

---

## 19. Governance

- **Tokens first.** Colour, type, spacing, radius, motion and elevation come from tokens in this document. A raw value in a component is a defect.
- **One definition per component.** If two screens need the same thing, they use the same component. The line-item row, status chip, list item and form field must not be re-implemented per screen.
- **Review gate.** Before any screen ships: check the principles (section 1), the anti-patterns (section 2), the empty, loading and error states (section 11), the accessibility checklist (section 17.2), and responsive behaviour at the listed widths (section 13.2).
- **Change process.** Changes to tokens or shared components update this document in the same change that updates the product.
- **Performance budget.** Respect PRD NFR-1.1 (FCP under 1.5s on 4G). Fonts, icons and charts are lazy-loaded when not used above the fold. No decorative imagery.
- **Layout & component micro-rules (`charles-design-tips`):**
  - Align mixed bare text sizes on a shared row using `baseline` (`align-items: baseline`).
  - Give interactive controls (`buttons`, `inputs`, `chips`, `menu items`) side padding at least 2× vertical padding (`padding-inline >= 2 * padding-block`) and control label line-height `1.4` (`lh-control`), keeping label height roughly 40–60% of control height.
  - Keep destructive actions (`Delete`, `Remove`, `Archive`) separated to the opposite end from `Save` (`margin-inline-end: auto`) inside action footers unless the dialog itself confirms that destructive action.
  - Right-align quantity/currency columns and their column headers in desktop data tables with `tabular-nums`.
  - Keep paragraphs longer than two lines left-aligned (`text-align: left`) and never bold whole paragraphs.

---

## 20. Open decisions

1. **Calendar placement on mobile.** This document places Calendar inside Jobs (view switcher) and keeps `/calendar` as a route to preserve five tabs. Confirm, or swap Customers into a "More" sheet to give Calendar its own tab.
2. **Typeface licensing and hosting.** Archivo and Public Sans are open-licence and self-hostable. Confirm before implementation.
3. **PDF strategy (PRD Decision Required 2).** This document assumes the recommended client-side print stylesheet approach (section 16.3). If server-side generation is chosen, the print rules still apply to the rendered output.
4. **Quote expiry default (PRD Decision Required 3).** The quote form defaults to 30 days, per the PRD recommendation.
5. **Logo.** Phase 1 uses a typographic wordmark only. A mark can be added later without changing the system.
6. **Reorder of line items.** Included as optional for Phase 1; can be deferred without affecting any other behaviour.

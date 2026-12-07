import { useEffect, useRef, useState, type ReactNode } from "react";
import CalendarPage from "./components/Calendar";
import InvoicesPage from "./components/InvoicesPage";

type IconName =
  | "activity"
  | "archive"
  | "bell"
  | "briefcase"
  | "calendar"
  | "check"
  | "chevron"
  | "clock"
  | "customers"
  | "dashboard"
  | "dollar"
  | "file"
  | "invoice"
  | "eye"
  | "lock"
  | "logout"
  | "mail"
  | "menu"
  | "more"
  | "plus"
  | "quote"
  | "search"
  | "settings"
  | "spark"
  | "trend"
  | "trash"
  | "upload"
  | "warning"
  | "x";

const paths: Record<IconName, ReactNode> = {
  activity: (
    <>
      <path d="M4 12h3l2-5 4 10 2-5h5" />
      <path d="M4 20h16" />
    </>
  ),
  archive: (
    <>
      <rect x="3" y="4" width="18" height="5" rx="1" />
      <path d="M5 9v11h14V9M9 13h6" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
    </>
  ),
  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  chevron: <path d="m9 18 6-6-6-6" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  customers: (
    <>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </>
  ),
  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="2" />
      <rect x="14" y="3" width="7" height="7" rx="2" />
      <rect x="3" y="14" width="7" height="7" rx="2" />
      <rect x="14" y="14" width="7" height="7" rx="2" />
    </>
  ),
  dollar: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M16 8h-6a2 2 0 0 0 0 4h4a2 2 0 0 1 0 4H8M12 6v12" />
    </>
  ),
  file: (
    <>
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6M8 13h8M8 17h5" />
    </>
  ),
  invoice: (
    <>
      <path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" />
      <path d="M9 8h6M9 12h6M9 16h3" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  logout: (
    <>
      <path d="M10 17l5-5-5-5M15 12H3" />
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  more: (
    <>
      <circle cx="5" cy="12" r="1" fill="currentColor" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
      <circle cx="19" cy="12" r="1" fill="currentColor" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  quote: (
    <>
      <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
      <path d="M8 9h8M8 13h5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  settings: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-2.83 2.83-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1 1.55V21h-4v-.08a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06-2.83-2.83.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3v-4h.08a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.88l-.06-.06 2.83-2.83.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3h4v.08a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.88-.34l.06-.06 2.83 2.83-.06.06A1.7 1.7 0 0 0 19.4 9a1.7 1.7 0 0 0 1.55 1H21v4h-.08a1.7 1.7 0 0 0-1.55 1z" />
    </>
  ),
  spark: (
    <>
      <path d="m12 3 1.4 4.6L18 9l-4.6 1.4L12 15l-1.4-4.6L6 9l4.6-1.4z" />
      <path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z" />
    </>
  ),
  trend: (
    <>
      <path d="m3 17 6-6 4 4 8-8" />
      <path d="M15 7h6v6" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6" />
    </>
  ),
  upload: (
    <>
      <path d="M12 16V4M7 9l5-5 5 5" />
      <path d="M5 14v5h14v-5" />
    </>
  ),
  warning: (
    <>
      <path d="M10.3 3.7 2.4 18a2 2 0 0 0 1.75 3h15.7a2 2 0 0 0 1.75-3L13.7 3.7a2 2 0 0 0-3.4 0z" />
      <path d="M12 9v4M12 17h.01" />
    </>
  ),
  x: <path d="m6 6 12 12M18 6 6 18" />,
};

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

const nav = [
  ["Dashboard", "dashboard"],
  ["Jobs", "briefcase"],
  ["Customers", "customers"],
  ["Quotations", "quote"],
  ["Invoices", "invoice"],
  ["Calendar", "calendar"],
  ["Authentication", "lock"],
  ["Notifications", "bell"],
  ["Settings", "settings"],
] as [string, IconName][];

function Logo() {
  return (
    <div className="logo">
      <span className="logo-mark">
        <img src="/favicon.png" alt="TradieFlow logo" className="logo-img" />
      </span>
      <span className="logo-type">
        Tradie<span>Flow</span>
      </span>
    </div>
  );
}

function Sidebar({
  open,
  close,
  active,
  onNavigate,
  onLogout,
}: {
  open: boolean;
  close: () => void;
  active: string;
  onNavigate: (view: "dashboard" | "auth" | "settings" | "customers" | "jobs" | "quotations" | "invoices" | "calendar") => void;
  onLogout: () => void;
}) {
  return (
    <>
      {open && <button className="scrim" onClick={close} aria-label="Close menu" />}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-top">
          <Logo />
          <button className="mobile-close icon-button" onClick={close} aria-label="Close menu">
            <Icon name="x" />
          </button>
        </div>
        <nav aria-label="Main navigation">
          <p className="nav-label">Workspace</p>
          {nav.map(([label, icon]) => (
            <a
              href="#"
              key={label}
              className={`nav-item ${label.toLowerCase() === active ? "active" : ""}`}
              onClick={(event) => {
                event.preventDefault();
                if (label === "Authentication") onNavigate("auth");
                if (label === "Settings") onNavigate("settings");
                if (label === "Dashboard") onNavigate("dashboard");
                if (label === "Customers") onNavigate("customers");
                if (label === "Jobs") onNavigate("jobs");
                if (label === "Quotations") onNavigate("quotations");
                if (label === "Invoices") onNavigate("invoices");
                if (label === "Calendar") onNavigate("calendar");
                close();
              }}
            >
              <Icon name={icon} />
              <span>{label}</span>
              {label === "Notifications" && <b>3</b>}
            </a>
          ))}
        </nav>
        <div className="sidebar-account">
          <div className="avatar">JD</div>
          <div className="account-copy">
            <strong>John's Electrical</strong>
            <span>Port Macquarie, NSW</span>
          </div>
          <button className="icon-button logout" aria-label="Log out" onClick={onLogout}>
            <Icon name="logout" size={18} />
          </button>
        </div>
      </aside>
    </>
  );
}

function Header({
  onMenu,
  title = "Dashboard",
  subtitle = "Good morning, John — here’s what’s happening today.",
  onQuickCreate,
}: {
  onMenu: () => void;
  title?: string;
  subtitle?: string;
  onQuickCreate?: (label: string) => void;
}) {
  const [newOpen, setNewOpen] = useState(false);
  const newRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (!newRef.current?.contains(event.target as Node)) setNewOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  return (
    <header className="topbar">
      <button className="mobile-menu icon-button" onClick={onMenu} aria-label="Open menu">
        <Icon name="menu" />
      </button>
      <div className="page-heading">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="header-actions">
        <label className="search">
          <Icon name="search" size={18} />
          <input aria-label="Global search" placeholder="Search customers, jobs, quotes…" />
          <kbd>⌘ K</kbd>
        </label>
        <div className="new-wrap" ref={newRef}>
          <button
            className="button primary"
            onClick={() => setNewOpen(!newOpen)}
            aria-expanded={newOpen}
          >
            <Icon name="plus" size={18} />
            New <Icon name="chevron" size={14} />
          </button>
          {newOpen && (
            <div className="new-menu">
              <p>Create new</p>
              {[
                ["New Quote", "quote"],
                ["New Job", "briefcase"],
                ["New Customer", "customers"],
                ["New Invoice", "invoice"],
              ].map(([label, icon]) => (
                <button
                  key={label}
                  onClick={() => {
                    setNewOpen(false);
                    onQuickCreate?.(label);
                  }}
                >
                  <span>
                    <Icon name={icon as IconName} size={18} />
                  </span>
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
        <button className="icon-button notification" aria-label="Notifications, 3 unread">
          <Icon name="bell" />
          <span>3</span>
        </button>
        <button className="profile-button" aria-label="Open profile menu">
          <span className="avatar small">JD</span>
          <Icon name="chevron" size={14} />
        </button>
      </div>
    </header>
  );
}

const kpis: {
  label: string;
  value: string;
  trend: string;
  detail: string;
  icon: IconName;
  colour: string;
}[] = [
    {
      label: "Total customers",
      value: "248",
      trend: "+12.4%",
      detail: "vs last month",
      icon: "customers",
      colour: "blue",
    },
    {
      label: "Jobs in progress",
      value: "12",
      trend: "+2",
      detail: "since last week",
      icon: "briefcase",
      colour: "orange",
    },
    {
      label: "Jobs completed",
      value: "37",
      trend: "+8.2%",
      detail: "this month",
      icon: "check",
      colour: "green",
    },
    {
      label: "Quotes awaiting",
      value: "8",
      trend: "$14.6k",
      detail: "potential value",
      icon: "quote",
      colour: "violet",
    },
  ];

function KpiCard({ item }: { item: (typeof kpis)[number] }) {
  return (
    <article className="card kpi-card">
      <div className={`metric-icon ${item.colour}`}>
        <Icon name={item.icon} />
      </div>
      <p>{item.label}</p>
      <div className="kpi-value">{item.value}</div>
      <div
        className={`trend ${item.colour === "orange" || item.colour === "violet" ? "neutral" : ""}`}
      >
        <Icon name="trend" size={14} />
        <strong>{item.trend}</strong>
        <span>{item.detail}</span>
      </div>
    </article>
  );
}

const money = [
  {
    label: "Invoices sent",
    count: "24 invoices",
    value: "$48,250",
    icon: "invoice" as IconName,
    colour: "blue",
  },
  {
    label: "Unpaid",
    count: "11 invoices",
    value: "$18,420",
    icon: "clock" as IconName,
    colour: "amber",
  },
  {
    label: "Overdue",
    count: "4 invoices",
    value: "$6,850",
    icon: "warning" as IconName,
    colour: "red",
  },
];

function MoneyCard({ item, onOpenInvoices }: { item: (typeof money)[number]; onOpenInvoices?: () => void }) {
  return (
    <article className={`card money-card ${item.colour === "red" ? "overdue" : ""}`}>
      <div className="money-title">
        <span className={`metric-icon compact ${item.colour}`}>
          <Icon name={item.icon} size={18} />
        </span>
        <span>
          <strong>{item.label}</strong>
          <small>{item.count}</small>
        </span>
      </div>
      <div className="money-bottom">
        <strong>{item.value}</strong>
        {item.colour === "red" ? (
          <button className="text-button" onClick={onOpenInvoices}>
            Send reminder <Icon name="chevron" size={14} />
          </button>
        ) : (
          <button className="text-button" onClick={onOpenInvoices}>
            View invoices <Icon name="chevron" size={14} />
          </button>
        )}
      </div>
    </article>
  );
}

type Job = {
  date: string;
  time: string;
  title: string;
  type: string;
  customer: string;
  suburb: string;
  status: "In progress" | "Scheduled" | "Confirmed";
};
const jobs: Job[] = [
  {
    date: "Tue, 14 May",
    time: "8:00 am",
    title: "Electrical connection repair",
    type: "Repair · J-1048",
    customer: "David Smith",
    suburb: "Port Macquarie",
    status: "In progress",
  },
  {
    date: "Tue, 14 May",
    time: "10:30 am",
    title: "Switchboard safety inspection",
    type: "Inspection · J-1051",
    customer: "Sarah Williams",
    suburb: "Lake Cathie",
    status: "Scheduled",
  },
  {
    date: "Tue, 14 May",
    time: "1:30 pm",
    title: "Ceiling fan installation",
    type: "Installation · J-1053",
    customer: "Coastal Realty",
    suburb: "Wauchope",
    status: "Confirmed",
  },
  {
    date: "Wed, 15 May",
    time: "9:00 am",
    title: "New power point installation",
    type: "Installation · J-1055",
    customer: "Michael Brown",
    suburb: "Bonny Hills",
    status: "Scheduled",
  },
];

function StatusChip({ status }: { status: Job["status"] }) {
  return (
    <span className={`status ${status.toLowerCase().replace(" ", "-")}`}>
      <i />
      {status}
    </span>
  );
}

function EmptyJobs() {
  return (
    <div className="empty-state">
      <span>
        <Icon name="calendar" size={28} />
      </span>
      <h3>No jobs scheduled</h3>
      <p>Your schedule is clear for this period.</p>
      <button className="button secondary">
        <Icon name="plus" size={17} />
        Add a job
      </button>
    </div>
  );
}

function JobsSkeleton() {
  return (
    <div className="skeleton-wrap" aria-label="Loading jobs">
      {[1, 2, 3, 4].map((n) => (
        <div className="skeleton-row" key={n}>
          <i />
          <span />
          <span />
          <span />
          <b />
        </div>
      ))}
    </div>
  );
}

function UpcomingJobs() {
  const [tab, setTab] = useState("Today");
  const [state, setState] = useState<"populated" | "loading" | "empty">("populated");
  return (
    <section className="card jobs-card">
      <div className="card-header">
        <div>
          <h2>Upcoming jobs</h2>
          <p>Your next scheduled visits</p>
        </div>
        <a href="#">
          View all jobs <Icon name="chevron" size={14} />
        </a>
      </div>
      <div className="jobs-toolbar">
        <div className="tabs" role="tablist">
          {["Today", "This week", "Next 7 days"].map((label) => (
            <button
              role="tab"
              aria-selected={tab === label}
              className={tab === label ? "selected" : ""}
              key={label}
              onClick={() => setTab(label)}
            >
              {label}
              {label === "Today" && <span>3</span>}
            </button>
          ))}
        </div>
        <label className="state-select">
          Preview state
          <select value={state} onChange={(e) => setState(e.target.value as typeof state)}>
            <option value="populated">Populated</option>
            <option value="loading">Loading</option>
            <option value="empty">Empty</option>
          </select>
        </label>
      </div>
      {state === "loading" ? (
        <JobsSkeleton />
      ) : state === "empty" ? (
        <EmptyJobs />
      ) : (
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                <th>
                  Date & time <span>↕</span>
                </th>
                <th>Job</th>
                <th>Customer</th>
                <th>Suburb</th>
                <th>Status</th>
                <th>
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {jobs.slice(0, tab === "Today" ? 3 : 4).map((job) => (
                <tr key={job.title}>
                  <td>
                    <strong>{job.date}</strong>
                    <small>{job.time}</small>
                  </td>
                  <td>
                    <strong>{job.title}</strong>
                    <small>{job.type}</small>
                  </td>
                  <td>{job.customer}</td>
                  <td>{job.suburb}</td>
                  <td>
                    <StatusChip status={job.status} />
                  </td>
                  <td>
                    <button
                      className="icon-button row-more"
                      aria-label={`Actions for ${job.title}`}
                    >
                      <Icon name="more" size={19} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

const calendarDays = [
  28, 29, 30, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24,
  25, 26, 27, 28, 29, 30, 31, 1,
];
function CalendarCard({ onOpenCalendar }: { onOpenCalendar?: () => void }) {
  return (
    <section className="card calendar-card">
      <div className="calendar-head">
        <h2>May 2024</h2>
        <div>
          <button className="icon-button" aria-label="Previous month">
            <Icon name="chevron" size={17} />
          </button>
          <button className="icon-button next" aria-label="Next month">
            <Icon name="chevron" size={17} />
          </button>
        </div>
      </div>
      <div className="weekdays">
        {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
          <span key={i}>{d}</span>
        ))}
      </div>
      <div className="month-grid">
        {calendarDays.map((day, i) => (
          <button
            key={i}
            className={`${i < 3 || i > 33 ? "muted" : ""} ${day === 14 && i === 16 ? "today" : ""}`}
          >
            {day}
            {[8, 11, 14, 16, 18, 22, 28].includes(day) && i > 2 && i < 34 ? <i /> : null}
          </button>
        ))}
      </div>
      <div className="schedule">
        <div className="schedule-title">
          <h3>Today’s schedule</h3>
          <span>3 jobs</span>
        </div>
        <div className="schedule-item orange">
          <time>8:00</time>
          <div>
            <strong>Electrical repair</strong>
            <span>David Smith · 1.5 hrs</span>
          </div>
        </div>
        <div className="schedule-item blue">
          <time>10:30</time>
          <div>
            <strong>Safety inspection</strong>
            <span>Sarah Williams · 2 hrs</span>
          </div>
        </div>
        <button className="schedule-more" onClick={onOpenCalendar}>+ 1 more job today</button>
      </div>
    </section>
  );
}

const quotes = [
  {
    initials: "DS",
    name: "David Smith",
    detail: "Q-1082 · Sent 8 days ago",
    amount: "$4,250.00",
    tone: "blue",
  },
  {
    initials: "CR",
    name: "Coastal Realty",
    detail: "Q-1080 · Sent 6 days ago",
    amount: "$7,840.00",
    tone: "orange",
  },
  {
    initials: "ML",
    name: "Michelle Lee",
    detail: "Q-1079 · Sent 4 days ago",
    amount: "$2,480.00",
    tone: "green",
  },
];

function QuotesCard() {
  return (
    <section className="card list-card">
      <div className="card-header">
        <div>
          <h2>Quotations awaiting response</h2>
          <p>$14,570 potential value</p>
        </div>
        <a href="#">
          View all <Icon name="chevron" size={14} />
        </a>
      </div>
      <div className="quote-list">
        {quotes.map((q) => (
          <div className="quote-item" key={q.name}>
            <span className={`customer-avatar ${q.tone}`}>{q.initials}</span>
            <div>
              <strong>{q.name}</strong>
              <small>{q.detail}</small>
            </div>
            <strong className="quote-amount">{q.amount}</strong>
            <button className="button follow">Follow up</button>
          </div>
        ))}
      </div>
    </section>
  );
}

const activities: { icon: IconName; tone: string; text: ReactNode; time: string }[] = [
  {
    icon: "dollar",
    tone: "green",
    text: (
      <>
        <strong>Invoice #INV-1042</strong> was marked as paid by David Smith
      </>
    ),
    time: "38 minutes ago",
  },
  {
    icon: "check",
    tone: "blue",
    text: (
      <>
        You completed <strong>Hot water system repair</strong> for Angela Martin
      </>
    ),
    time: "2 hours ago",
  },
  {
    icon: "quote",
    tone: "orange",
    text: (
      <>
        <strong>Quote #Q-1082</strong> was viewed by David Smith
      </>
    ),
    time: "Yesterday, 4:22 pm",
  },
  {
    icon: "customers",
    tone: "violet",
    text: (
      <>
        <strong>Michael Brown</strong> was added as a new customer
      </>
    ),
    time: "Yesterday, 11:08 am",
  },
];

function ActivityCard() {
  return (
    <section className="card list-card">
      <div className="card-header">
        <div>
          <h2>Recent activity</h2>
          <p>Latest updates across your business</p>
        </div>
        <button className="icon-button">
          <Icon name="more" size={19} />
        </button>
      </div>
      <div className="activity-list">
        {activities.map((a, i) => (
          <div className="activity-item" key={i}>
            <span className={`activity-icon ${a.tone}`}>
              <Icon name={a.icon} size={17} />
            </span>
            <div>
              <p>{a.text}</p>
              <time>{a.time}</time>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

type AuthScreen = "login" | "register" | "forgot" | "email" | "reset" | "success" | "expired";
type PreviewState = "default" | "error" | "loading";

function BrandPanel() {
  return (
    <section className="auth-brand">
      <Logo />
      <div className="brand-copy">
        <span className="brand-eyebrow">Built for Australian tradies</span>
        <h1>Run your trade business from one place</h1>
        <p>Less paperwork. More time on the tools.</p>
        <div className="benefits">
          {[
            ["quote", "Quote in minutes", "Create and send professional quotes on the spot."],
            ["calendar", "Schedule jobs easily", "Keep your team and your week organised."],
            ["dollar", "Get paid faster", "Invoice quickly and stay on top of payments."],
          ].map(([icon, title, copy]) => (
            <div className="benefit" key={title}>
              <span>
                <Icon name={icon as IconName} size={20} />
              </span>
              <div>
                <strong>{title}</strong>
                <small>{copy}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="tool-art" aria-hidden="true">
        <svg viewBox="0 0 420 210" fill="none">
          <path
            d="M41 166c69-71 127-96 211-89 50 4 90 24 128 66"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="5 9"
          />
          <path
            d="m78 98 37 37m-23-48 35 35-14 14-35-35c-12 4-25 1-34-8-10-10-13-25-7-38l22 22 18-18-22-22c13-6 28-3 38 7 9 9 12 22 8 34Z"
            stroke="currentColor"
            strokeWidth="5"
          />
          <path
            d="m253 37 37 37-15 15-37-37-23 23-19-19 47-47 19 19-9 9Z"
            stroke="currentColor"
            strokeWidth="5"
          />
          <path
            d="M324 92v30m-13-30v30m-7 0h27v20c0 14-11 25-25 25s-25-11-25-25v-20h23"
            stroke="currentColor"
            strokeWidth="5"
          />
        </svg>
      </div>
    </section>
  );
}

function AuthField({
  label,
  type = "text",
  placeholder,
  error,
  value,
  onChange,
  autoComplete,
}: {
  label: string;
  type?: string;
  placeholder: string;
  error?: string;
  value: string;
  onChange: (value: string) => void;
  autoComplete?: string;
}) {
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  return (
    <label className={`auth-field ${error ? "has-error" : ""}`}>
      <span>{label}</span>
      <div className="field-control">
        <input
          type={password && visible ? "text" : type}
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
        />
        {password && (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Hide password" : "Show password"}
          >
            <Icon name="eye" size={18} />
          </button>
        )}
      </div>
      {error && (
        <small>
          <Icon name="warning" size={13} />
          {error}
        </small>
      )}
    </label>
  );
}

function AuthButton({
  children,
  loading,
  onClick,
  kind = "primary",
}: {
  children: ReactNode;
  loading?: boolean;
  onClick?: () => void;
  kind?: "primary" | "secondary" | "danger";
}) {
  return (
    <button type="button" className={`auth-button ${kind}`} onClick={onClick} disabled={loading}>
      {loading && <i className="spinner" />}
      {loading ? "Please wait…" : children}
    </button>
  );
}

function AuthFooter() {
  return (
    <footer className="auth-footer">
      <span>© 2024 TradieFlow</span>
      <nav aria-label="Legal links">
        <a href="#">Terms</a>
        <a href="#">Privacy</a>
        <a href="#">Support</a>
      </nav>
    </footer>
  );
}

function ErrorBanner({ children }: { children: ReactNode }) {
  return (
    <div className="auth-error" role="alert">
      <Icon name="warning" size={18} />
      <div>
        <strong>We couldn’t log you in</strong>
        <span>{children}</span>
      </div>
    </div>
  );
}

function AuthFlow({ onDashboard }: { onDashboard: () => void }) {
  const [screen, setScreen] = useState<AuthScreen>("login");
  const [preview, setPreview] = useState<PreviewState>("default");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [mobile, setMobile] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [remember, setRemember] = useState(true);
  const [countdown, setCountdown] = useState(38);
  const isError = preview === "error";
  const isLoading = preview === "loading";

  useEffect(() => {
    if (screen !== "email" || countdown <= 0) return;
    const timer = window.setTimeout(() => setCountdown(countdown - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [screen, countdown]);

  const go = (next: AuthScreen) => {
    setPreview("default");
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const titles: Record<AuthScreen, [string, string]> = {
    login: ["Welcome back", "Log in to manage your business."],
    register: ["Create your account", "Start running your business with less admin."],
    forgot: [
      "Forgot your password?",
      "No worries. Enter your email and we’ll send you a reset link.",
    ],
    email: ["Check your email", "We’ve sent a password reset link to"],
    reset: ["Create a new password", "Choose a strong password you haven’t used before."],
    success: ["Password updated", "Your password has been reset successfully."],
    expired: [
      "This link has expired",
      "For your security, password reset links expire after 30 minutes.",
    ],
  };

  return (
    <div className="auth-shell">
      <BrandPanel />
      <section className="auth-panel">
        <div className="auth-mobile-logo">
          <Logo />
        </div>
        <div className="auth-state-preview" aria-label="Preview component states">
          <span>Preview</span>
          {(["default", "error", "loading"] as PreviewState[]).map((state) => (
            <button
              key={state}
              className={preview === state ? "active" : ""}
              onClick={() => setPreview(state)}
            >
              {state}
            </button>
          ))}
        </div>
        <div className={`auth-card ${screen === "register" ? "wide" : ""}`}>
          {screen === "email" || screen === "success" || screen === "expired" ? (
            <div className={`auth-illustration ${screen}`}>
              <span>
                <Icon
                  name={screen === "email" ? "mail" : screen === "success" ? "check" : "warning"}
                  size={30}
                />
              </span>
            </div>
          ) : null}
          <div className="auth-title">
            <h2>{titles[screen][0]}</h2>
            <p>
              {titles[screen][1]}{" "}
              {screen === "email" && <strong>{email || "john@johnselectrical.com.au"}</strong>}
            </p>
          </div>

          {screen === "login" && (
            <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
              {isError && <ErrorBanner>Incorrect email or password. Please try again.</ErrorBanner>}
              <AuthField
                label="Email address"
                type="email"
                placeholder="you@business.com.au"
                value={email}
                onChange={setEmail}
                autoComplete="email"
                error={isError ? "Enter a valid email address" : undefined}
              />
              <AuthField
                label="Password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={setPassword}
                autoComplete="current-password"
                error={isError ? "Password is incorrect" : undefined}
              />
              <div className="auth-options">
                <label className="check-row">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={(e) => setRemember(e.target.checked)}
                  />
                  <span>
                    <Icon name="check" size={13} />
                  </span>
                  Remember me
                </label>
                <button type="button" className="auth-link" onClick={() => go("forgot")}>
                  Forgot password?
                </button>
              </div>
              <AuthButton loading={isLoading} onClick={() => onDashboard()}>
                Log in
              </AuthButton>
              <p className="auth-switch">
                New to TradieFlow?{" "}
                <button type="button" onClick={() => go("register")}>
                  Create account
                </button>
              </p>
            </form>
          )}

          {screen === "register" && (
            <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
              {isError && (
                <div className="auth-error compact" role="alert">
                  <Icon name="warning" size={18} />
                  <span>
                    This email is already registered.{" "}
                    <button type="button" onClick={() => go("login")}>
                      Log in instead
                    </button>
                  </span>
                </div>
              )}
              <div className="auth-field-grid">
                <AuthField
                  label="Full name"
                  placeholder="John Davidson"
                  value={name}
                  onChange={setName}
                  error={isError ? "Enter your full name" : undefined}
                />
                <AuthField
                  label="Business name"
                  placeholder="John’s Electrical"
                  value={business}
                  onChange={setBusiness}
                  error={isError ? "Enter a business name" : undefined}
                />
                <AuthField
                  label="Email address"
                  type="email"
                  placeholder="you@business.com.au"
                  value={email}
                  onChange={setEmail}
                  error={isError ? "This email is already registered" : undefined}
                />
                <AuthField
                  label="Mobile number"
                  type="tel"
                  placeholder="+61 4XX XXX XXX"
                  value={mobile}
                  onChange={setMobile}
                  error={isError ? "Enter a valid Australian number" : undefined}
                />
              </div>
              <AuthField
                label="Password"
                type="password"
                placeholder="Create a password"
                value={password}
                onChange={setPassword}
                error={isError ? "Password does not meet requirements" : undefined}
              />
              <div className="strength">
                <div>
                  <i className={password.length > 2 ? "on" : ""} />
                  <i className={password.length > 5 ? "on" : ""} />
                  <i className={password.length > 7 ? "on" : ""} />
                </div>
                <span>
                  {password.length > 7
                    ? "Strong password"
                    : "Use 8+ characters, uppercase and a number"}
                </span>
              </div>
              <AuthField
                label="Confirm password"
                type="password"
                placeholder="Enter password again"
                value={confirm}
                onChange={setConfirm}
                error={isError ? "Passwords do not match" : undefined}
              />
              <label className="check-row terms">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                />
                <span>
                  <Icon name="check" size={13} />
                </span>
                <em>
                  I agree to the <a href="#">Terms</a> and <a href="#">Privacy Policy</a>
                </em>
              </label>
              <AuthButton loading={isLoading} onClick={() => onDashboard()}>
                Create account
              </AuthButton>
              <p className="auth-switch">
                Already have an account?{" "}
                <button type="button" onClick={() => go("login")}>
                  Log in
                </button>
              </p>
            </form>
          )}

          {screen === "forgot" && (
            <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
              <AuthField
                label="Email address"
                type="email"
                placeholder="you@business.com.au"
                value={email}
                onChange={setEmail}
                error={isError ? "Enter a valid email address" : undefined}
              />
              <AuthButton loading={isLoading} onClick={() => go("email")}>
                Send reset link
              </AuthButton>
              <button type="button" className="back-link" onClick={() => go("login")}>
                <Icon name="chevron" size={15} />
                Back to login
              </button>
            </form>
          )}

          {screen === "email" && (
            <div className="auth-form centred">
              <p className="email-help">
                Click the link in the email to reset your password. Check your spam folder if you
                don’t see it.
              </p>
              <AuthButton onClick={() => go("reset")}>Open reset link</AuthButton>
              <p className="resend">
                Didn’t receive it?{" "}
                <button disabled={countdown > 0} onClick={() => setCountdown(38)}>
                  Resend email
                </button>
                {countdown > 0 && <span> in 0:{String(countdown).padStart(2, "0")}</span>}
              </p>
              <button type="button" className="subtle-link" onClick={() => go("expired")}>
                Preview expired link
              </button>
            </div>
          )}

          {screen === "reset" && (
            <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
              <AuthField
                label="New password"
                type="password"
                placeholder="Create a new password"
                value={password}
                onChange={setPassword}
                error={isError ? "Password does not meet requirements" : undefined}
              />
              <div className="requirements">
                {[
                  ["8+ characters", password.length >= 8],
                  ["One uppercase letter", /[A-Z]/.test(password)],
                  ["One number", /\d/.test(password)],
                ].map(([text, met]) => (
                  <span className={met ? "met" : ""} key={String(text)}>
                    <Icon name="check" size={13} />
                    {text}
                  </span>
                ))}
              </div>
              <AuthField
                label="Confirm new password"
                type="password"
                placeholder="Enter password again"
                value={confirm}
                onChange={setConfirm}
                error={isError ? "Passwords do not match" : undefined}
              />
              <AuthButton loading={isLoading} onClick={() => go("success")}>
                Update password
              </AuthButton>
            </form>
          )}

          {screen === "success" && (
            <div className="auth-form centred">
              <AuthButton onClick={() => go("login")}>Back to login</AuthButton>
            </div>
          )}
          {screen === "expired" && (
            <div className="auth-form centred">
              <p className="email-help">
                Request a new link and we’ll get you back into your account.
              </p>
              <AuthButton onClick={() => go("forgot")}>Request a new link</AuthButton>
              <button className="back-link" onClick={() => go("login")}>
                <Icon name="chevron" size={15} />
                Back to login
              </button>
            </div>
          )}
        </div>
        <AuthFooter />
      </section>
    </div>
  );
}

type QuoteStatus = "Draft" | "Sent" | "Viewed" | "Accepted" | "Expired" | "Declined";
type QuoteRecord = {
  id: number;
  number: string;
  customer: string;
  initials: string;
  job: string;
  total: string;
  issued: string;
  expires: string;
  status: QuoteStatus;
};

const quoteRecords: QuoteRecord[] = [
  { id: 1, number: "QT-2025-0142", customer: "Sarah Mitchell", initials: "SM", job: "Switchboard upgrade", total: "$1,485.00", issued: "25/05/2025", expires: "24/06/2025", status: "Accepted" },
  { id: 2, number: "QT-2025-0141", customer: "Robert Bennett", initials: "RB", job: "Hot water connection", total: "$780.00", issued: "24/05/2025", expires: "23/06/2025", status: "Viewed" },
  { id: 3, number: "QT-2025-0140", customer: "Emma Chen", initials: "EC", job: "Ceiling fan installation", total: "$1,230.00", issued: "22/05/2025", expires: "21/06/2025", status: "Sent" },
  { id: 4, number: "QT-2025-0139", customer: "Tom Williams", initials: "TW", job: "Outdoor lighting repair", total: "$495.00", issued: "20/05/2025", expires: "19/06/2025", status: "Draft" },
  { id: 5, number: "QT-2025-0138", customer: "Amanda Hughes", initials: "AH", job: "Home office power", total: "$920.00", issued: "12/04/2025", expires: "12/05/2025", status: "Expired" },
  { id: 6, number: "QT-2025-0137", customer: "David Lee", initials: "DL", job: "Safety inspection", total: "$340.00", issued: "08/05/2025", expires: "07/06/2025", status: "Declined" },
];

const quoteStatuses: QuoteStatus[] = ["Draft", "Sent", "Viewed", "Accepted", "Expired", "Declined"];
type QuoteLine = { id: number; description: string; qty: number; price: number; type: "Labour" | "Material" };

function QuoteStatusChip({ status }: { status: QuoteStatus }) {
  return <span className={`quote-status ${status.toLowerCase()}`}><i />{status}</span>;
}

function LineItemRowsEditor({
  lines,
  onChange,
}: {
  lines: QuoteLine[];
  onChange: (next: QuoteLine[]) => void;
}) {
  const update = (id: number, key: keyof QuoteLine, value: string | number) =>
    onChange(lines.map((item) => (item.id === id ? { ...item, [key]: value } : item)));
  const add = (type: "Labour" | "Material") =>
    onChange([
      ...lines,
      { id: Date.now(), description: type === "Labour" ? "Labour" : "Material", qty: 1, price: 0, type },
    ]);
  return (
    <>
      <div className="line-items-head">
        <span>Description</span>
        <span>Qty</span>
        <span>Unit price</span>
        <span>Type</span>
        <span>Total</span>
        <span />
      </div>
      <div className="line-items">
        {lines.map((item) => (
          <div className="line-item-row" key={item.id}>
            <input
              aria-label="Description"
              value={item.description}
              onChange={(event) => update(item.id, "description", event.target.value)}
            />
            <input
              aria-label="Quantity"
              type="number"
              min="1"
              value={item.qty}
              onChange={(event) => update(item.id, "qty", Number(event.target.value))}
            />
            <label>
              <b>$</b>
              <input
                aria-label="Unit price"
                type="number"
                value={item.price}
                onChange={(event) => update(item.id, "price", Number(event.target.value))}
              />
            </label>
            <select
              value={item.type}
              onChange={(event) => update(item.id, "type", event.target.value as "Labour" | "Material")}
            >
              <option>Labour</option>
              <option>Material</option>
            </select>
            <strong>${(item.qty * item.price).toFixed(2)}</strong>
            <button
              onClick={() => onChange(lines.filter((line) => line.id !== item.id))}
              aria-label="Delete item"
            >
              <Icon name="trash" size={16} />
            </button>
          </div>
        ))}
      </div>
      <div className="line-item-actions">
        <button type="button" onClick={() => add("Labour")}>
          <Icon name="plus" size={14} /> Add labour
        </button>
        <button type="button" onClick={() => add("Material")}>
          <Icon name="plus" size={14} /> Add material
        </button>
      </div>
    </>
  );
}

function QuotePaper({
  customer = "Sarah Mitchell",
  customerAddress = "Port Macquarie NSW 2444",
  lines,
  docType = "QUOTATION",
  docNumber = "QT-2025-0142",
  issued = "25/05/2025",
  dueLabel = "Valid until",
  validity = "24/06/2025",
  alreadyPaid,
  balanceDue,
  isOverdue = false,
  paymentTerms = "14 days",
  notes,
  compact = false,
}: {
  customer?: string;
  customerAddress?: string;
  lines?: QuoteLine[];
  docType?: string;
  docNumber?: string;
  issued?: string;
  dueLabel?: string;
  validity?: string;
  alreadyPaid?: number;
  balanceDue?: number;
  isOverdue?: boolean;
  paymentTerms?: string;
  notes?: string;
  compact?: boolean;
}) {
  const items = lines ?? [
    { id: 1, description: "Supply and install switchboard", qty: 1, price: 980, type: "Labour" as const },
    { id: 2, description: "RCBO safety switches", qty: 5, price: 74, type: "Material" as const },
  ];
  const subtotal = items.reduce((sum, item) => sum + item.qty * item.price, 0);
  const gst = subtotal * 0.1;
  const total = subtotal + gst;
  const isInvoice = docType === "TAX INVOICE";
  return (
    <div className={`quote-paper ${compact ? "compact" : ""}`}>
      <div className="quote-paper-accent" />
      <header>
        <QuoteLogo compact />
        <div>
          <strong>{docType}</strong>
          <span>{docNumber}</span>
        </div>
      </header>
      <div className="quote-paper-meta">
        <div>
          <small>{isInvoice ? "Billed to" : "Prepared for"}</small>
          <strong>{customer || "Select a customer"}</strong>
          <span>{customerAddress}</span>
        </div>
        <div>
          <span>
            <small>Issued</small>
            {issued}
          </span>
          <span>
            <small>{dueLabel}</small>
            {validity || "—"}
          </span>
        </div>
      </div>
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>{item.description || "Line item"}</td>
              <td>{item.qty}</td>
              <td>${item.price.toFixed(2)}</td>
              <td>${(item.qty * item.price).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="quote-paper-totals">
        <span>
          Subtotal <b>${subtotal.toFixed(2)}</b>
        </span>
        <span>
          GST (10%) <b>${gst.toFixed(2)}</b>
        </span>
        <strong>
          Total (AUD) <b>${total.toFixed(2)}</b>
        </strong>
        {typeof alreadyPaid === "number" && (
          <span>
            Already paid <b style={{ color: "var(--text-success)" }}>−${alreadyPaid.toFixed(2)}</b>
          </span>
        )}
        {typeof balanceDue === "number" && (
          <strong>
            Balance due{" "}
            <b style={{ color: isOverdue ? "var(--text-error)" : "var(--text-primary)" }}>
              ${balanceDue.toFixed(2)}
            </b>
          </strong>
        )}
      </div>
      {isInvoice ? (
        <div className="inv-pdf-instructions">
          <strong>How to pay</strong>
          <span>
            Bank transfer (EFT) · BSB 123-456 · Account 12345678 · Reference: {docNumber}
          </span>
          <span>
            Payment terms: {paymentTerms} from invoice date.
            {notes ? ` ${notes}` : ""}
          </span>
        </div>
      ) : (
        <div className="quote-paper-footer">
          <strong>Thank you for choosing John’s Electrical.</strong>
          <span>Payment terms: {paymentTerms} from invoice date.</span>
        </div>
      )}
    </div>
  );
}

function TemplatePicker({ close, select }: { close: () => void; select: (template: string) => void }) {
  const sections = [
    { title: "Start from scratch", items: [["Blank quote", "A clean quote with no pre-filled items"]] },
    { title: "Electrical", items: [["Residential service", "Call-out, labour and common materials"], ["Switchboard upgrade", "Board, RCBOs and compliance testing"]] },
    { title: "Plumbing", items: [["General plumbing", "Labour, fittings and call-out"], ["Hot water system", "Supply and installation template"]] },
    { title: "Carpentry", items: [["Decking project", "Timber, fixings and labour"], ["Custom cabinetry", "Materials and workshop labour"]] },
  ];
  return (
    <div className="modal-backdrop template-backdrop" role="presentation" onMouseDown={close}>
      <div className="template-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <header><div><span>New quotation</span><h2>Choose a template</h2><p>Save time with a template, or begin with a blank quote.</p></div><button className="icon-button" onClick={close}><Icon name="x" size={19} /></button></header>
        <div className="template-modal-body">{sections.map((section) => <section key={section.title}><h3>{section.title}</h3><div>{section.items.map(([name, description]) => <button key={name} onClick={() => select(name)}><span className={name === "Blank quote" ? "blank" : ""}><Icon name={name === "Blank quote" ? "file" : section.title === "Electrical" ? "spark" : "briefcase"} size={20} /></span><div><strong>{name}</strong><small>{description}</small></div><Icon name="chevron" size={15} /></button>)}</div></section>)}</div>
      </div>
    </div>
  );
}

function SendQuoteModal({ close, sent }: { close: () => void; sent: () => void }) {
  const [channel, setChannel] = useState<"email" | "sms">("email");
  const [sending, setSending] = useState(false);
  const [recipient, setRecipient] = useState("sarah.mitchell@email.com");
  const [message, setMessage] = useState("Hi Sarah,\n\nPlease find attached our quotation for your switchboard upgrade. Let me know if you have any questions.\n\nCheers,\nJohn");
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={close}>
      <div className="send-quote-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <header><div><span>QT-2025-0142</span><h2>Send quotation</h2><p>Choose how you’d like to send this quote.</p></div><button className="icon-button" onClick={close}><Icon name="x" size={18} /></button></header>
        <div className="send-channel-tabs"><button className={channel === "email" ? "active" : ""} onClick={() => { setChannel("email"); setRecipient("sarah.mitchell@email.com"); }}><Icon name="mail" size={16} /> Email</button><button className={channel === "sms" ? "active" : ""} onClick={() => { setChannel("sms"); setRecipient("0412 345 678"); }}><Icon name="customers" size={16} /> SMS</button></div>
        <div className="send-quote-body"><SettingsField label={channel === "email" ? "Recipient email" : "Mobile number"} value={recipient} onChange={setRecipient} /><label className="settings-field"><span>Message</span><textarea value={message} onChange={(event) => setMessage(event.target.value)} /></label><div className="attachment-chip"><span><Icon name="file" size={17} /></span><div><strong>QT-2025-0142.pdf</strong><small>Quotation · 184 KB</small></div><Icon name="check" size={15} /></div></div>
        <footer><button className="settings-button secondary" onClick={close}>Cancel</button><button className="settings-button primary" onClick={() => { setSending(true); window.setTimeout(sent, 700); }} disabled={sending}>{sending ? <span className="button-spinner" /> : <Icon name={channel === "email" ? "mail" : "customers"} size={16} />}{sending ? "Sending…" : `Send ${channel === "email" ? "email" : "SMS"}`}</button></footer>
      </div>
    </div>
  );
}

function QuoteSent({ done }: { done: () => void }) {
  return (
    <main className="quote-sent-page">
      <div className="sent-paper-scene"><div className="sent-paper"><div /><i /><i /><i /><span><Icon name="check" size={22} /></span></div><span className="sent-trail one" /><span className="sent-trail two" /></div>
      <span className="section-kicker">Quotation sent</span><h1>It’s on its way to Sarah</h1><p>QT-2025-0142 was emailed to <strong>sarah.mitchell@email.com</strong>. We’ll let you know when it’s viewed.</p><div><button className="settings-button secondary" onClick={done}>Back to quotations</button><button className="settings-button primary" onClick={done}>View quote</button></div>
    </main>
  );
}

function QuoteBuilder({ back, sent }: { back: () => void; sent: () => void }) {
  const [customer, setCustomer] = useState("Sarah Mitchell");
  const [job, setJob] = useState("J-1058 · Switchboard upgrade");
  const [lines, setLines] = useState<QuoteLine[]>([
    { id: 1, description: "Supply and install switchboard", qty: 1, price: 980, type: "Labour" },
    { id: 2, description: "RCBO safety switches", qty: 5, price: 74, type: "Material" },
  ]);
  const [notes, setNotes] = useState("Includes removal and disposal of the existing board and electrical compliance certificate.");
  const [terms, setTerms] = useState("Payment due within 14 days of invoice. Quote subject to site access and inspection.");
  const [validity, setValidity] = useState("2025-06-24");
  const [mobileTab, setMobileTab] = useState<"edit" | "preview">("edit");
  const [sendOpen, setSendOpen] = useState(false);
  const [toast, setToast] = useState("");
  const subtotal = lines.reduce((sum, item) => sum + item.qty * item.price, 0);
  return (
    <main className="quote-builder-page">
      <div className="quote-builder-heading"><button className="customer-back" onClick={back}><Icon name="chevron" size={15} /> Back to quotations</button><div><div><span>Draft</span><h1>New quotation</h1><p>QT-2025-0142 · Auto-saved just now</p></div><button className="icon-button"><Icon name="more" size={19} /></button></div></div>
      <div className="quote-mobile-tabs"><button className={mobileTab === "edit" ? "active" : ""} onClick={() => setMobileTab("edit")}>Edit quote</button><button className={mobileTab === "preview" ? "active" : ""} onClick={() => setMobileTab("preview")}><Icon name="eye" size={15} /> Preview</button></div>
      <div className="quote-builder-grid">
        <div className={`quote-editor ${mobileTab === "preview" ? "mobile-hidden" : ""}`}>
          <section className="card quote-section"><header><span>1</span><div><h2>Customer and job</h2><p>Who is this quotation for?</p></div></header><div className="quote-fields-two"><SettingsField label="Customer" value={customer} onChange={setCustomer}><span className="select-wrap"><select id="field-customer" value={customer} onChange={(event) => setCustomer(event.target.value)}><option>Sarah Mitchell</option><option>Robert Bennett</option><option>Emma Chen</option></select><Icon name="chevron" size={15} /></span></SettingsField><SettingsField label="Link to job" value={job} onChange={setJob}><span className="select-wrap"><select id="field-link-to-job" value={job} onChange={(event) => setJob(event.target.value)}><option>J-1058 · Switchboard upgrade</option><option>No linked job</option></select><Icon name="chevron" size={15} /></span></SettingsField></div></section>
          <section className="card quote-section line-items-section"><header><span>2</span><div><h2>Line items</h2><p>Add labour and materials for this quotation.</p></div></header><LineItemRowsEditor lines={lines} onChange={setLines} /><div className="builder-totals"><span>Subtotal <b>${subtotal.toFixed(2)}</b></span><span>GST (10%) <b>${(subtotal * 0.1).toFixed(2)}</b></span><strong>Total <b>${(subtotal * 1.1).toFixed(2)} AUD</b></strong></div></section>
          <section className="card quote-section"><header><span>3</span><div><h2>Notes and terms</h2><p>Set expectations before the customer accepts.</p></div></header><div className="quote-notes-grid"><label className="settings-field"><span>Customer notes</span><textarea value={notes} onChange={(event) => setNotes(event.target.value)} /></label><label className="settings-field"><span>Terms and conditions</span><textarea value={terms} onChange={(event) => setTerms(event.target.value)} /></label></div><div className="validity-field"><SettingsField label="Valid until" type="date" value={validity} onChange={setValidity} helper="30 days from issue date" /></div></section>
        </div>
        <aside className={`quote-preview-pane ${mobileTab === "edit" ? "mobile-hidden" : ""}`}><div className="quote-preview-head"><span><Icon name="eye" size={15} /> Live preview</span><button><Icon name="file" size={14} /> A4 PDF</button></div><div className="quote-preview-canvas"><QuotePaper customer={customer} lines={lines} validity={validity ? validity.split("-").reverse().join("/") : ""} /></div><div className="quote-preview-total"><span>Quote total <small>Including 10% GST</small></span><strong>${(subtotal * 1.1).toFixed(2)}</strong></div></aside>
      </div>
      <div className="quote-action-bar"><span><Icon name="check" size={14} /> All changes saved</span><div><button className="settings-button secondary" onClick={() => { setToast("Draft saved"); window.setTimeout(() => setToast(""), 2500); }}>Save draft</button><button className="settings-button secondary" onClick={() => setMobileTab("preview")}><Icon name="eye" size={15} /> Preview PDF</button><button className="settings-button primary" onClick={() => setSendOpen(true)}><Icon name="mail" size={15} /> Send quote</button></div></div>
      {sendOpen && <SendQuoteModal close={() => setSendOpen(false)} sent={() => { setSendOpen(false); sent(); }} />}
      {toast && <div className="customer-toast" role="status"><span><Icon name="check" size={16} /></span><strong>{toast}</strong></div>}
    </main>
  );
}

function QuoteDetails({ quote, back, schedule }: { quote: QuoteRecord; back: () => void; schedule: () => void }) {
  return (
    <main className="quote-details-page">
      <button className="customer-back" onClick={back}><Icon name="chevron" size={15} /> Back to quotations</button>
      {quote.status === "Accepted" && <div className="accepted-banner"><span><Icon name="check" size={19} /></span><div><strong>Quote accepted by {quote.customer}</strong><p>Accepted on 27/05/2025. You can now schedule the work.</p></div><button className="settings-button primary" onClick={schedule}><Icon name="calendar" size={15} /> Schedule job</button></div>}
      <header className="quote-details-head card"><div><span>{quote.number} · Issued {quote.issued}</span><div><h1>{quote.job}</h1><QuoteStatusChip status={quote.status} /></div><p>Prepared for {quote.customer}</p></div><div><button className="settings-button secondary"><Icon name="eye" size={15} /> Preview PDF</button><button className="settings-button secondary"><Icon name="settings" size={15} /> Edit</button><button className="settings-button primary"><Icon name="mail" size={15} /> Send again</button></div></header>
      <div className="quote-details-grid"><section className="card quote-detail-summary"><div className="job-card-heading"><h2>Quote summary</h2></div><div className="quote-summary-customer"><span className="customer-avatar blue">{quote.initials}</span><div><strong>{quote.customer}</strong><small>sarah.mitchell@email.com · 0412 345 678</small></div></div><dl><div><dt>Quote total</dt><dd>{quote.total}</dd></div><div><dt>GST included</dt><dd>$135.00</dd></div><div><dt>Issued</dt><dd>{quote.issued}</dd></div><div><dt>Expires</dt><dd>{quote.expires}</dd></div><div><dt>Linked job</dt><dd>J-1058 · {quote.job}</dd></div><div><dt>Payment terms</dt><dd>14 days</dd></div></dl><div className="quote-status-actions"><h3>Status actions</h3><button><Icon name="mail" size={15} /> Send reminder</button><button><Icon name="check" size={15} /> Mark accepted</button><button><Icon name="x" size={15} /> Mark declined</button></div></section><section className="card quote-detail-pdf"><header><h2>Quotation PDF</h2><button><Icon name="file" size={14} /> Download PDF</button></header><div><QuotePaper compact customer={quote.customer} /></div></section><section className="card quote-activity"><div className="job-card-heading"><h2>Activity</h2></div><div className="job-history"><div className="current"><i><Icon name="check" size={14} /></i><p><strong>Quote accepted</strong><span>{quote.customer} accepted online</span></p><time>27/05/2025, 9:16 am</time></div><div><i><Icon name="eye" size={14} /></i><p><strong>Quote viewed</strong><span>Opened from email link</span></p><time>26/05/2025, 4:03 pm</time></div><div><i><Icon name="mail" size={14} /></i><p><strong>Quote sent</strong><span>Sent by John Davidson</span></p><time>25/05/2025, 2:44 pm</time></div></div></section></div>
    </main>
  );
}

function QuotationsPage() {
  const [filter, setFilter] = useState<"All" | QuoteStatus>("All");
  const [query, setQuery] = useState("");
  const [preview, setPreview] = useState<JobsPreviewState>("populated");
  const [templates, setTemplates] = useState(false);
  const [builder, setBuilder] = useState(false);
  const [sent, setSent] = useState(false);
  const [detail, setDetail] = useState<QuoteRecord | null>(null);
  const [menu, setMenu] = useState<number | null>(null);
  const [toast, setToast] = useState("");
  const rows = quoteRecords.filter((quote) => (filter === "All" || quote.status === filter) && `${quote.number} ${quote.customer} ${quote.job}`.toLowerCase().includes(query.toLowerCase()));
  if (sent) return <QuoteSent done={() => { setSent(false); setBuilder(false); }} />;
  if (builder) return <QuoteBuilder back={() => setBuilder(false)} sent={() => setSent(true)} />;
  if (detail) return <QuoteDetails quote={detail} back={() => setDetail(null)} schedule={() => { setToast("Job scheduling opened"); window.setTimeout(() => setToast(""), 3000); }} />;
  return (
    <main className="quotes-main">
      <div className="customers-page-head"><div><span>Workspace</span><Icon name="chevron" size={12} /><b>Quotations</b><h1>Quotations <em>{quoteRecords.length}</em></h1><p>Create, send and track customer quotations.</p></div><button className="settings-button primary add-customer" onClick={() => setTemplates(true)}><Icon name="plus" size={17} /> New quote</button></div>
      <section className="quotes-list-card card"><div className="quotes-toolbar"><label className="customer-search"><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search quote number, customer or job…" />{query && <button onClick={() => setQuery("")}><Icon name="x" size={15} /></button>}</label><div className="quotes-sort"><span>Sort by</span><select><option>Recently issued</option><option>Highest value</option><option>Expiring soon</option></select><Icon name="chevron" size={14} /></div><label className="customer-state"><span>View</span><select value={preview} onChange={(event) => setPreview(event.target.value as JobsPreviewState)}><option value="populated">Populated</option><option value="loading">Loading</option><option value="empty">Empty</option><option value="error">Error</option></select></label></div>
        <div className="quote-filter-tabs">{(["All", ...quoteStatuses] as const).map((status) => <button key={status} className={filter === status ? "active" : ""} onClick={() => setFilter(status)}>{status}<span>{status === "All" ? quoteRecords.length : quoteRecords.filter((quote) => quote.status === status).length}</span></button>)}</div>
        {preview === "loading" ? <CustomerTableSkeleton /> : preview === "error" ? <div className="customer-error"><span><Icon name="warning" size={24} /></span><h3>We couldn’t load your quotations</h3><p>Check your connection and try again.</p><button className="settings-button secondary" onClick={() => setPreview("populated")}>Try again</button></div> : preview === "empty" || !rows.length ? <div className="customer-empty"><span><Icon name={query ? "search" : "quote"} size={27} /></span><h3>{query ? "No matching quotations" : "Create your first quotation"}</h3><p>{query ? "Try another search term or status." : "Build a professional quote and send it to your customer."}</p><button className="settings-button primary" onClick={() => query ? setQuery("") : setTemplates(true)}>{query ? "Clear search" : "New quote"}</button></div> : <><div className="quotes-table-wrap"><table className="quotes-data-table"><thead><tr>{["Quote no.", "Customer", "Job", "Total", "Issued", "Expires", "Status"].map((heading, index) => <th key={heading}><button>{heading}{index < 2 && <Icon name="chevron" size={12} />}</button></th>)}<th /></tr></thead><tbody>{rows.map((quote) => <tr key={quote.id} onClick={() => setDetail(quote)}><td><strong>{quote.number}</strong></td><td><span className="job-customer-cell"><span className="customer-avatar blue">{quote.initials}</span>{quote.customer}</span></td><td>{quote.job}</td><td><strong>{quote.total}</strong></td><td>{quote.issued}</td><td>{quote.expires}</td><td><QuoteStatusChip status={quote.status} /></td><td className="row-action" onClick={(event) => event.stopPropagation()}><button className="icon-button" onClick={() => setMenu(menu === quote.id ? null : quote.id)}><Icon name="more" size={18} /></button>{menu === quote.id && <div className="row-menu"><button onClick={() => setDetail(quote)}><Icon name="eye" size={15} /> View</button><button onClick={() => setBuilder(true)}><Icon name="settings" size={15} /> Edit</button><button><Icon name="mail" size={15} /> Send</button></div>}</td></tr>)}</tbody></table></div><div className="quotes-card-list">{rows.map((quote) => <article key={quote.id} onClick={() => setDetail(quote)}><header><div><span>{quote.number}</span><h3>{quote.job}</h3></div><QuoteStatusChip status={quote.status} /></header><div className="quote-mobile-customer"><span className="customer-avatar blue">{quote.initials}</span><p><strong>{quote.customer}</strong><span>Issued {quote.issued}</span></p><strong>{quote.total}</strong></div><footer><span>Expires {quote.expires}</span><span>View quote <Icon name="chevron" size={13} /></span></footer></article>)}</div><div className="customer-pagination"><span>Showing 1–{rows.length} of {rows.length} quotations</span><div><button disabled><Icon name="chevron" size={14} /></button><button className="active">1</button><button>2</button><button><Icon name="chevron" size={14} /></button></div></div></>}
      </section>
      {templates && <TemplatePicker close={() => setTemplates(false)} select={() => { setTemplates(false); setBuilder(true); }} />}
      {toast && <div className="customer-toast"><span><Icon name="check" size={16} /></span><strong>{toast}</strong></div>}
    </main>
  );
}

type JobManagementStatus = "New" | "Scheduled" | "In Progress" | "Completed" | "Cancelled";
type JobManagementJob = {
  id: number;
  code: string;
  title: string;
  customer: string;
  initials: string;
  suburb: string;
  address: string;
  date: string;
  time: string;
  cost: string;
  status: JobManagementStatus;
  description: string;
};

const managedJobs: JobManagementJob[] = [
  { id: 1, code: "J-1058", title: "Switchboard upgrade", customer: "Sarah Mitchell", initials: "SM", suburb: "Port Macquarie", address: "14 Ocean Drive, Port Macquarie NSW 2444", date: "31/05/2025", time: "8:00 am", cost: "$1,485.00", status: "Scheduled", description: "Replace existing ceramic fuse board with a modern safety switch board and complete compliance testing." },
  { id: 2, code: "J-1057", title: "Hot water system connection", customer: "Robert Bennett", initials: "RB", suburb: "Lake Cathie", address: "8 Tallong Drive, Lake Cathie NSW 2445", date: "29/05/2025", time: "10:30 am", cost: "$780.00", status: "In Progress", description: "Electrical connection for replacement heat pump hot water system." },
  { id: 3, code: "J-1056", title: "Ceiling fan installation", customer: "Emma Chen", initials: "EC", suburb: "Wauchope", address: "22 High Street, Wauchope NSW 2446", date: "03/06/2025", time: "1:00 pm", cost: "$520.00", status: "New", description: "Supply and install three ceiling fans in bedrooms." },
  { id: 4, code: "J-1055", title: "Outdoor lighting repair", customer: "Tom Williams", initials: "TW", suburb: "Bonny Hills", address: "5 Seaview Parade, Bonny Hills NSW 2445", date: "27/05/2025", time: "9:00 am", cost: "$340.00", status: "Completed", description: "Fault-find and repair garden and entry lighting circuits." },
  { id: 5, code: "J-1054", title: "Power point installation", customer: "Amanda Hughes", initials: "AH", suburb: "Port Macquarie", address: "31 Hill Street, Port Macquarie NSW 2444", date: "04/06/2025", time: "11:00 am", cost: "$460.00", status: "Scheduled", description: "Install four double power points in home office." },
  { id: 6, code: "J-1053", title: "Safety inspection", customer: "David Lee", initials: "DL", suburb: "Kendall", address: "17 Comboyne Street, Kendall NSW 2439", date: "22/05/2025", time: "2:30 pm", cost: "$280.00", status: "Cancelled", description: "Residential electrical safety inspection and report." },
  { id: 7, code: "J-1052", title: "Shed sub-board", customer: "Karen Patel", initials: "KP", suburb: "Port Macquarie", address: "92 Pacific Drive, Port Macquarie NSW 2444", date: "06/06/2025", time: "7:30 am", cost: "$1,920.00", status: "New", description: "Install sub-board and circuit to detached workshop." },
];

const jobStatuses: JobManagementStatus[] = ["New", "Scheduled", "In Progress", "Completed", "Cancelled"];
type JobsPreviewState = "populated" | "loading" | "empty" | "error";

function JobStatusPill({ status }: { status: JobManagementStatus }) {
  return <span className={`job-status ${status.toLowerCase().replaceAll(" ", "-")}`}><i />{status}</span>;
}

function JobDrawer({ job, close, saved }: { job?: JobManagementJob; close: () => void; saved: () => void }) {
  const [customer, setCustomer] = useState(job?.customer ?? "");
  const [customerOpen, setCustomerOpen] = useState(false);
  const [title, setTitle] = useState(job?.title ?? "");
  const [description, setDescription] = useState(job?.description ?? "");
  const [address, setAddress] = useState(job?.address.split(",")[0] ?? "");
  const [suburb, setSuburb] = useState(job?.suburb ?? "");
  const [useCustomerAddress, setUseCustomerAddress] = useState(Boolean(job));
  const [cost, setCost] = useState(job?.cost.replace(/[$,]/g, "") ?? "");
  const [start, setStart] = useState(job ? "2025-05-31" : "");
  const [completion, setCompletion] = useState(job ? "2025-06-02" : "");
  const [status, setStatus] = useState<JobManagementStatus>(job?.status ?? "New");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);
  const chooseCustomer = (name: string) => {
    setCustomer(name);
    setCustomerOpen(false);
    setErrors({ ...errors, customer: "" });
    if (name === "Sarah Mitchell") { setAddress("14 Ocean Drive"); setSuburb("Port Macquarie"); }
    if (name === "Robert Bennett") { setAddress("8 Tallong Drive"); setSuburb("Lake Cathie"); }
  };
  const save = () => {
    const next: Record<string, string> = {};
    if (!customer) next.customer = "Select a customer";
    if (!title.trim()) next.title = "Job title is required";
    if (!address.trim()) next.address = "Enter the job address";
    if (!cost || Number(cost) <= 0) next.cost = "Enter an estimated cost";
    if (!start) next.start = "Select a start date";
    setErrors(next);
    if (!Object.keys(next).length) { setSaving(true); window.setTimeout(saved, 650); }
  };
  return (
    <div className="drawer-backdrop" role="presentation" onMouseDown={close}>
      <aside className="customer-drawer job-drawer" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-head"><div><span>{job ? job.code : "New work order"}</span><h2>{job ? "Edit job" : "Create new job"}</h2><p>Add the work details, schedule and estimated cost.</p></div><button className="icon-button" onClick={close} aria-label="Close"><Icon name="x" size={19} /></button></div>
        <div className="drawer-body">
          <div className="drawer-section">
            <h3>Customer and job details</h3>
            <div className={`settings-field customer-picker ${errors.customer ? "has-error" : ""}`}>
              <span>Customer</span>
              <button className="customer-picker-trigger" onClick={() => setCustomerOpen(!customerOpen)}><span>{customer || "Search or select a customer"}</span><Icon name="chevron" size={15} /></button>
              {errors.customer && <small>{errors.customer}</small>}
              {customerOpen && <div className="customer-picker-menu"><label><Icon name="search" size={15} /><input placeholder="Search customers…" autoFocus /></label>{["Sarah Mitchell", "Robert Bennett", "Emma Chen", "Tom Williams"].map((name, index) => <button key={name} onClick={() => chooseCustomer(name)}><span>{name.split(" ").map((part) => part[0]).join("")}</span><div><b>{name}</b><small>{index % 2 ? "Lake Cathie" : "Port Macquarie"}</small></div></button>)}<button className="add-customer-option"><Icon name="plus" size={15} /> Add new customer</button></div>}
            </div>
            <SettingsField label="Job title" value={title} onChange={(value) => { setTitle(value); setErrors({ ...errors, title: "" }); }} error={errors.title} placeholder="e.g. Switchboard upgrade" />
            <label className="settings-field"><span>Description</span><textarea value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Describe the work to be completed…" /><small>{description.length}/500 characters</small></label>
          </div>
          <div className="drawer-section">
            <div className="drawer-section-heading"><h3>Job address</h3><label className="mini-toggle"><input type="checkbox" checked={useCustomerAddress} onChange={(event) => setUseCustomerAddress(event.target.checked)} /><span><i /></span>Use customer’s address</label></div>
            <div className="drawer-form-grid"><div className="drawer-full"><SettingsField label="Street address" value={address} onChange={(value) => { setAddress(value); setErrors({ ...errors, address: "" }); }} error={errors.address} /></div><SettingsField label="Suburb" value={suburb} onChange={setSuburb} /><SettingsField label="State"><span className="select-wrap"><select id="field-state" defaultValue="NSW"><option>NSW</option><option>QLD</option><option>VIC</option></select><Icon name="chevron" size={15} /></span></SettingsField></div>
          </div>
          <div className="drawer-section">
            <h3>Schedule and cost</h3>
            <div className="drawer-form-grid">
              <SettingsField label="Estimated cost" value={cost} onChange={(value) => { setCost(value.replace(/[^\d.]/g, "")); setErrors({ ...errors, cost: "" }); }} error={errors.cost}><span className="prefix-input"><b>$</b><input id="field-estimated-cost" value={cost} onChange={(event) => { setCost(event.target.value.replace(/[^\d.]/g, "")); setErrors({ ...errors, cost: "" }); }} placeholder="0.00" /></span></SettingsField>
              <SettingsField label="Status"><span className="select-wrap"><select id="field-status" value={status} onChange={(event) => setStatus(event.target.value as JobManagementStatus)}>{jobStatuses.map((item) => <option key={item}>{item}</option>)}</select><Icon name="chevron" size={15} /></span></SettingsField>
              <SettingsField label="Start date" type="date" value={start} onChange={(value) => { setStart(value); setErrors({ ...errors, start: "" }); }} error={errors.start} />
              <SettingsField label="Expected completion" type="date" value={completion} onChange={setCompletion} helper="Optional" />
            </div>
          </div>
        </div>
        <div className="drawer-footer"><button className="settings-button secondary" onClick={close}>Cancel</button><button className="settings-button primary" onClick={save} disabled={saving}>{saving ? <span className="button-spinner" /> : <Icon name="check" size={16} />}{saving ? "Saving…" : job ? "Save changes" : "Create job"}</button></div>
      </aside>
    </div>
  );
}

function ChangeJobStatusModal({ job, close, confirm }: { job: JobManagementJob; close: () => void; confirm: (status: JobManagementStatus) => void }) {
  const [status, setStatus] = useState<JobManagementStatus>(job.status);
  const needsConfirmation = status === "Completed" || status === "Cancelled";
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={close}>
      <div className="settings-modal job-status-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button modal-close" onClick={close} aria-label="Close"><Icon name="x" size={18} /></button>
        <span className={`modal-icon ${status === "Cancelled" ? "danger" : "warning"}`}><Icon name={status === "Completed" ? "check" : "briefcase"} size={23} /></span>
        <h2>Change job status</h2><p>Update the current status for <strong>{job.code} · {job.title}</strong>.</p>
        <label className="settings-field"><span>New status</span><span className="select-wrap"><select value={status} onChange={(event) => setStatus(event.target.value as JobManagementStatus)}>{jobStatuses.map((item) => <option key={item}>{item}</option>)}</select><Icon name="chevron" size={15} /></span></label>
        {needsConfirmation && <div className={`status-confirmation ${status.toLowerCase()}`}><Icon name={status === "Completed" ? "check" : "warning"} size={17} /><p><strong>{status === "Completed" ? "Mark this job as completed?" : "Cancel this job?"}</strong><span>{status === "Completed" ? "This will make the job ready for invoicing." : "Scheduled work will be removed from the calendar."}</span></p></div>}
        {status === "Cancelled" && <label className="settings-field"><span>Cancellation reason <em>Optional</em></span><textarea placeholder="Add a reason or note…" /></label>}
        <div><button className="settings-button secondary" onClick={close}>Cancel</button><button className={`settings-button ${status === "Cancelled" ? "danger" : "primary"}`} onClick={() => confirm(status)}>Update status</button></div>
      </div>
    </div>
  );
}

function JobDetails({ job, back, edit, changeStatus }: { job: JobManagementJob; back: () => void; edit: () => void; changeStatus: () => void }) {
  return (
    <main className="job-details-page">
      <button className="customer-back" onClick={back}><Icon name="chevron" size={15} /> Back to jobs</button>
      <header className="job-details-head card"><div><span>{job.code} · Created 22/05/2025</span><div><h1>{job.title}</h1><JobStatusPill status={job.status} /></div><p>{job.address}</p></div><div><button className="settings-button secondary" onClick={changeStatus}>Change status <Icon name="chevron" size={14} /></button><button className="settings-button primary" onClick={edit}><Icon name="settings" size={15} /> Edit job</button></div></header>
      <div className="job-details-grid">
        <div className="job-details-primary">
          <section className="card job-customer-card"><div className="job-card-heading"><h2>Customer</h2><button>View profile <Icon name="chevron" size={13} /></button></div><div className="job-customer-main"><span className="customer-avatar blue">{job.initials}</span><div><strong>{job.customer}</strong><small>{job.suburb}, NSW</small></div></div><div className="job-contact-actions"><a href="tel:0412345678"><Icon name="customers" size={15} /> 0412 345 678</a><a href="mailto:customer@email.com"><Icon name="mail" size={15} /> Send email</a></div></section>
          <section className="card job-information-card"><div className="job-card-heading"><h2>Job information</h2></div><dl><div><dt>Scheduled</dt><dd>{job.date} at {job.time}</dd></div><div><dt>Expected completion</dt><dd>02/06/2025</dd></div><div><dt>Estimated cost</dt><dd>{job.cost} <span>incl. GST</span></dd></div><div><dt>Assigned to</dt><dd><span className="mini-avatar">JD</span> John Davidson</dd></div><div className="wide"><dt>Job address</dt><dd>{job.address}</dd></div><div className="wide"><dt>Description</dt><dd>{job.description}</dd></div></dl></section>
          <section className="card job-history-card"><div className="job-card-heading"><h2>Status history</h2></div><div className="job-history"><div className="current"><i><Icon name="calendar" size={14} /></i><p><strong>Scheduled</strong><span>Job scheduled for 31/05/2025</span></p><time>26/05/2025, 2:14 pm</time></div><div><i><Icon name="quote" size={14} /></i><p><strong>Quote accepted</strong><span>QT-2025-0142 accepted by customer</span></p><time>25/05/2025, 10:02 am</time></div><div><i><Icon name="plus" size={14} /></i><p><strong>Job created</strong><span>Created by John Davidson</span></p><time>22/05/2025, 4:38 pm</time></div></div></section>
        </div>
        <aside className="card linked-items"><div className="job-card-heading"><div><h2>Linked items</h2><p>Quotes, schedule and invoices</p></div></div>
          <article className="linked-item populated"><span className="linked-icon quote"><Icon name="quote" size={18} /></span><div><small>Quotation</small><strong>QT-2025-0142</strong><p>$1,485.00 · Accepted</p></div><button><Icon name="chevron" size={14} /></button></article>
          <article className="linked-item populated"><span className="linked-icon schedule"><Icon name="calendar" size={18} /></span><div><small>Schedule</small><strong>31/05/2025</strong><p>8:00 am – 4:00 pm</p></div><button><Icon name="chevron" size={14} /></button></article>
          <article className="linked-item empty"><span className="linked-icon invoice"><Icon name="invoice" size={18} /></span><div><small>Invoice</small><strong>No invoice yet</strong><p>Create one when work is complete</p></div><button>Create invoice</button></article>
          <div className="linked-quick-actions"><button><Icon name="quote" size={15} /> Create quote</button><button><Icon name="calendar" size={15} /> Schedule job</button></div>
        </aside>
      </div>
    </main>
  );
}

function JobsPage() {
  const [items, setItems] = useState(managedJobs);
  const [filter, setFilter] = useState<"All" | JobManagementStatus>("All");
  const [query, setQuery] = useState("");
  const [mode, setMode] = useState<"table" | "board">("table");
  const [preview, setPreview] = useState<JobsPreviewState>("populated");
  const [drawer, setDrawer] = useState<JobManagementJob | "new" | null>(null);
  const [detail, setDetail] = useState<JobManagementJob | null>(null);
  const [statusJob, setStatusJob] = useState<JobManagementJob | null>(null);
  const [menu, setMenu] = useState<number | null>(null);
  const [toast, setToast] = useState("");
  const filtered = items.filter((job) => (filter === "All" || job.status === filter) && `${job.title} ${job.customer} ${job.code} ${job.suburb}`.toLowerCase().includes(query.toLowerCase()));
  const showToast = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 3500); };
  const updateStatus = (job: JobManagementJob, status: JobManagementStatus) => {
    setItems(items.map((item) => item.id === job.id ? { ...item, status } : item));
    if (detail?.id === job.id) setDetail({ ...detail, status });
    setStatusJob(null); showToast(`Job moved to ${status}`);
  };
  if (detail) return <><JobDetails job={detail} back={() => setDetail(null)} edit={() => setDrawer(detail)} changeStatus={() => setStatusJob(detail)} />{drawer && <JobDrawer job={drawer === "new" ? undefined : drawer} close={() => setDrawer(null)} saved={() => { setDrawer(null); showToast("Job details updated"); }} />}{statusJob && <ChangeJobStatusModal job={statusJob} close={() => setStatusJob(null)} confirm={(status) => updateStatus(statusJob, status)} />}{toast && <div className="customer-toast" role="status"><span><Icon name="check" size={16} /></span><strong>{toast}</strong><button className="toast-close" onClick={() => setToast("")}><Icon name="x" size={15} /></button></div>}</>;
  return (
    <main className="jobs-main">
      <div className="customers-page-head jobs-page-head"><div><span>Workspace</span><Icon name="chevron" size={12} /><b>Jobs</b><h1>Jobs <em>{items.length}</em></h1><p>Plan, track and complete every job from one place.</p></div><button className="settings-button primary add-customer" onClick={() => setDrawer("new")}><Icon name="plus" size={17} /> New job</button></div>
      <section className="jobs-list-card card">
        <div className="jobs-list-toolbar">
          <label className="customer-search job-search"><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search jobs, customers or locations…" />{query && <button onClick={() => setQuery("")}><Icon name="x" size={15} /></button>}</label>
          <label className="job-date-range"><Icon name="calendar" size={16} /><span>26 May – 30 Jun 2025</span><Icon name="chevron" size={13} /></label>
          <div className="job-view-toggle"><button className={mode === "table" ? "active" : ""} onClick={() => setMode("table")} aria-label="Table view"><Icon name="menu" size={16} /></button><button className={mode === "board" ? "active" : ""} onClick={() => setMode("board")} aria-label="Board view"><Icon name="dashboard" size={16} /></button></div>
          <label className="customer-state"><span>View</span><select value={preview} onChange={(event) => setPreview(event.target.value as JobsPreviewState)}><option value="populated">Populated</option><option value="loading">Loading</option><option value="empty">Empty</option><option value="error">Error</option></select></label>
        </div>
        <div className="job-filter-tabs">{(["All", ...jobStatuses] as const).map((status) => <button key={status} className={filter === status ? "active" : ""} onClick={() => setFilter(status)}>{status}<span>{status === "All" ? items.length : items.filter((job) => job.status === status).length}</span></button>)}</div>
        {preview === "loading" ? <CustomerTableSkeleton /> : preview === "error" ? <div className="customer-error"><span><Icon name="warning" size={24} /></span><h3>We couldn’t load your jobs</h3><p>Check your connection and try again.</p><button className="settings-button secondary" onClick={() => setPreview("populated")}>Try again</button></div> : (preview === "empty" || !filtered.length) ? <div className="customer-empty"><span><Icon name={query ? "search" : "briefcase"} size={27} /></span><h3>{query ? "No matching jobs" : "No jobs here yet"}</h3><p>{query ? "Try a different search term or status filter." : "Create a job to start planning the work."}</p><button className="settings-button primary" onClick={() => query ? setQuery("") : setDrawer("new")}>{query ? "Clear search" : "Create job"}</button></div> : mode === "board" ? (
          <div className="kanban-board">{jobStatuses.map((status) => <section className={`kanban-column ${status.toLowerCase().replaceAll(" ", "-")}`} key={status} onDragOver={(event) => event.preventDefault()} onDrop={(event) => { const id = Number(event.dataTransfer.getData("jobId")); const job = items.find((item) => item.id === id); if (job) updateStatus(job, status); }}><header><JobStatusPill status={status} /><span>{items.filter((job) => job.status === status).length}</span></header><div>{items.filter((job) => job.status === status).map((job) => <article className="kanban-card" draggable onDragStart={(event) => event.dataTransfer.setData("jobId", String(job.id))} key={job.id} onClick={() => setDetail(job)}><div><span>{job.code}</span><button onClick={(event) => { event.stopPropagation(); setMenu(menu === job.id ? null : job.id); }}><Icon name="more" size={17} /></button></div><h3>{job.title}</h3><p><span className="customer-avatar blue">{job.initials}</span>{job.customer}</p><dl><div><Icon name="calendar" size={13} /><span>{job.date}</span></div><div><Icon name="customers" size={13} /><span>{job.suburb}</span></div></dl><strong>{job.cost}</strong>{menu === job.id && <div className="row-menu mobile"><button onClick={() => setDetail(job)}><Icon name="eye" size={15} /> View</button><button onClick={() => setDrawer(job)}><Icon name="settings" size={15} /> Edit</button><button onClick={() => setStatusJob(job)}><Icon name="activity" size={15} /> Change status</button></div>}</article>)}</div><button className="kanban-add" onClick={() => setDrawer("new")}><Icon name="plus" size={14} /> Add job</button></section>)}</div>
        ) : (
          <>
            <div className="jobs-table-wrap"><table className="jobs-data-table"><thead><tr>{["Job title", "Customer", "Suburb", "Scheduled date", "Estimated cost", "Status"].map((heading, index) => <th key={heading}><button>{heading}{index < 2 && <Icon name="chevron" size={12} />}</button></th>)}<th><span className="sr-only">Actions</span></th></tr></thead><tbody>{filtered.map((job) => <tr key={job.id} onClick={() => setDetail(job)}><td><strong>{job.title}</strong><small>{job.code}</small></td><td><span className="job-customer-cell"><span className="customer-avatar blue">{job.initials}</span>{job.customer}</span></td><td>{job.suburb}</td><td><strong>{job.date}</strong><small>{job.time}</small></td><td>{job.cost}</td><td><JobStatusPill status={job.status} /></td><td className="row-action" onClick={(event) => event.stopPropagation()}><button className="icon-button" onClick={() => setMenu(menu === job.id ? null : job.id)}><Icon name="more" size={18} /></button>{menu === job.id && <div className="row-menu"><button onClick={() => setDetail(job)}><Icon name="eye" size={15} /> View</button><button onClick={() => setDrawer(job)}><Icon name="settings" size={15} /> Edit</button><button onClick={() => setStatusJob(job)}><Icon name="activity" size={15} /> Change status</button></div>}</td></tr>)}</tbody></table></div>
            <div className="jobs-card-list">{filtered.map((job) => <article key={job.id} onClick={() => setDetail(job)}><header><div><span>{job.code}</span><h3>{job.title}</h3></div><button className="icon-button" onClick={(event) => { event.stopPropagation(); setMenu(menu === job.id ? null : job.id); }}><Icon name="more" size={18} /></button></header><div className="job-mobile-customer"><span className="customer-avatar blue">{job.initials}</span><p><strong>{job.customer}</strong><span>{job.suburb}, NSW</span></p></div><dl><div><dt>Scheduled</dt><dd>{job.date} · {job.time}</dd></div><div><dt>Estimate</dt><dd>{job.cost}</dd></div></dl><footer><JobStatusPill status={job.status} /><span>View job <Icon name="chevron" size={13} /></span></footer>{menu === job.id && <div className="row-menu mobile"><button onClick={() => setDetail(job)}><Icon name="eye" size={15} /> View</button><button onClick={() => setDrawer(job)}><Icon name="settings" size={15} /> Edit</button><button onClick={() => setStatusJob(job)}><Icon name="activity" size={15} /> Change status</button></div>}</article>)}</div>
            <div className="customer-pagination"><span>Showing 1–{filtered.length} of {filtered.length} jobs</span><div><button disabled><Icon name="chevron" size={14} /></button><button className="active">1</button><button>2</button><button><Icon name="chevron" size={14} /></button></div></div>
          </>
        )}
      </section>
      {drawer && <JobDrawer job={drawer === "new" ? undefined : drawer} close={() => setDrawer(null)} saved={() => { setDrawer(null); showToast(drawer === "new" ? "Job created successfully" : "Job details updated"); }} />}
      {statusJob && <ChangeJobStatusModal job={statusJob} close={() => setStatusJob(null)} confirm={(status) => updateStatus(statusJob, status)} />}
      {toast && <div className="customer-toast" role="status"><span><Icon name="check" size={16} /></span><strong>{toast}</strong><button className="toast-close" onClick={() => setToast("")}><Icon name="x" size={15} /></button></div>}
    </main>
  );
}

type Customer = {
  id: number;
  initials: string;
  name: string;
  first: string;
  last: string;
  phone: string;
  email: string;
  suburb: string;
  address: string;
  jobs: number;
  activity: string;
  archived?: boolean;
  colour: string;
};

const customerData: Customer[] = [
  { id: 1, initials: "SM", name: "Sarah Mitchell", first: "Sarah", last: "Mitchell", phone: "0412 345 678", email: "sarah.mitchell@email.com", suburb: "Port Macquarie", address: "14 Ocean Drive, Port Macquarie NSW 2444", jobs: 2, activity: "Today, 9:42 am", colour: "blue" },
  { id: 2, initials: "RB", name: "Robert Bennett", first: "Robert", last: "Bennett", phone: "0427 819 340", email: "rob.bennett@email.com", suburb: "Lake Cathie", address: "8 Tallong Drive, Lake Cathie NSW 2445", jobs: 1, activity: "Yesterday", colour: "orange" },
  { id: 3, initials: "EC", name: "Emma Chen", first: "Emma", last: "Chen", phone: "0403 662 195", email: "emma.chen@email.com", suburb: "Wauchope", address: "22 High Street, Wauchope NSW 2446", jobs: 0, activity: "24/05/2025", colour: "green" },
  { id: 4, initials: "TW", name: "Tom Williams", first: "Tom", last: "Williams", phone: "0438 210 774", email: "tom.williams@email.com", suburb: "Bonny Hills", address: "5 Seaview Parade, Bonny Hills NSW 2445", jobs: 3, activity: "21/05/2025", colour: "violet" },
  { id: 5, initials: "AH", name: "Amanda Hughes", first: "Amanda", last: "Hughes", phone: "0491 305 882", email: "amanda.h@email.com", suburb: "Port Macquarie", address: "31 Hill Street, Port Macquarie NSW 2444", jobs: 1, activity: "18/05/2025", colour: "pink" },
  { id: 6, initials: "DL", name: "David Lee", first: "David", last: "Lee", phone: "0408 551 296", email: "david.lee@email.com", suburb: "Kendall", address: "17 Comboyne Street, Kendall NSW 2439", jobs: 0, activity: "12/05/2025", colour: "teal" },
  { id: 7, initials: "KP", name: "Karen Patel", first: "Karen", last: "Patel", phone: "0416 912 440", email: "karen.patel@email.com", suburb: "Port Macquarie", address: "92 Pacific Drive, Port Macquarie NSW 2444", jobs: 0, activity: "03/04/2025", archived: true, colour: "grey" },
];

type CustomerListState = "populated" | "loading" | "empty" | "error";

function CustomerAvatar({ customer, large = false }: { customer: Customer; large?: boolean }) {
  return <span className={`customer-avatar ${customer.colour} ${large ? "large" : ""}`}>{customer.initials}</span>;
}

function CustomerDrawer({
  customer,
  close,
  onSaved,
}: {
  customer?: Customer;
  close: () => void;
  onSaved: () => void;
}) {
  const [form, setForm] = useState({
    first: customer?.first ?? "",
    last: customer?.last ?? "",
    phone: customer?.phone ?? "",
    email: customer?.email ?? "",
    street: customer?.address.split(",")[0] ?? "",
    suburb: customer?.suburb ?? "",
    state: "NSW",
    postcode: customer?.address.match(/\d{4}$/)?.[0] ?? "",
    notes: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [duplicateDismissed, setDuplicateDismissed] = useState(false);
  const [saving, setSaving] = useState(false);
  const duplicate = !customer && form.phone.replace(/\s/g, "") === "0412345678" && !duplicateDismissed;
  const update = (key: keyof typeof form, value: string) => {
    setForm({ ...form, [key]: value });
    setErrors({ ...errors, [key]: "" });
  };
  const save = () => {
    const next: Record<string, string> = {};
    if (!form.first.trim()) next.first = "First name is required";
    if (!form.last.trim()) next.last = "Last name is required";
    if (!/^04\d{8}$/.test(form.phone.replace(/\s/g, ""))) next.phone = "Enter a valid Australian mobile number";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address";
    if (form.postcode && !/^\d{4}$/.test(form.postcode)) next.postcode = "Enter a 4-digit postcode";
    setErrors(next);
    if (!Object.keys(next).length && !duplicate) {
      setSaving(true);
      window.setTimeout(onSaved, 650);
    }
  };
  return (
    <div className="drawer-backdrop" role="presentation" onMouseDown={close}>
      <aside className="customer-drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="drawer-head">
          <div>
            <span>{customer ? "Customer record" : "New customer"}</span>
            <h2 id="drawer-title">{customer ? "Edit customer" : "Add customer"}</h2>
            <p>{customer ? "Update contact and address details." : "Add their details to your customer list."}</p>
          </div>
          <button className="icon-button" onClick={close} aria-label="Close drawer"><Icon name="x" size={19} /></button>
        </div>
        <div className="drawer-body">
          {duplicate && (
            <div className="duplicate-alert">
              <span className="duplicate-alert-icon"><Icon name="warning" size={19} /></span>
              <div>
                <strong>Possible duplicate customer</strong>
                <p>A customer with this mobile number already exists.</p>
                <div className="duplicate-match"><CustomerAvatar customer={customerData[0]} /><span><b>Sarah Mitchell</b><small>0412 345 678 · Port Macquarie</small></span></div>
                <div className="duplicate-actions">
                  <button onClick={close}>Use existing customer</button>
                  <button onClick={() => setDuplicateDismissed(true)}>Save anyway</button>
                </div>
              </div>
            </div>
          )}
          <div className="drawer-section">
            <h3>Contact information</h3>
            <div className="drawer-form-grid">
              <SettingsField label="First name" value={form.first} onChange={(value) => update("first", value)} error={errors.first} placeholder="e.g. Sarah" />
              <SettingsField label="Last name" value={form.last} onChange={(value) => update("last", value)} error={errors.last} placeholder="e.g. Mitchell" />
              <SettingsField label="Mobile" type="tel" value={form.phone} onChange={(value) => update("phone", value)} error={errors.phone} placeholder="04XX XXX XXX" />
              <SettingsField label="Email" type="email" value={form.email} onChange={(value) => update("email", value)} error={errors.email} placeholder="name@email.com" />
            </div>
          </div>
          <div className="drawer-section">
            <h3>Address</h3>
            <div className="drawer-form-grid">
              <div className="drawer-full"><SettingsField label="Street address" value={form.street} onChange={(value) => update("street", value)} placeholder="Street number and name" /></div>
              <SettingsField label="Suburb" value={form.suburb} onChange={(value) => update("suburb", value)} placeholder="Suburb" />
              <SettingsField label="State">
                <span className="select-wrap"><select id="field-state" value={form.state} onChange={(event) => update("state", event.target.value)}>{["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"].map((state) => <option key={state}>{state}</option>)}</select><Icon name="chevron" size={15} /></span>
              </SettingsField>
              <SettingsField label="Postcode" value={form.postcode} onChange={(value) => update("postcode", value.replace(/\D/g, "").slice(0, 4))} error={errors.postcode} placeholder="2444" />
            </div>
          </div>
          <div className="drawer-section">
            <h3>Notes</h3>
            <label className="settings-field"><span>Customer notes</span><textarea value={form.notes} onChange={(event) => update("notes", event.target.value)} placeholder="Access details, preferences or useful context…" /><small>Only visible to your team</small></label>
          </div>
        </div>
        <div className="drawer-footer">
          <button className="settings-button secondary" onClick={close}>Cancel</button>
          <button className="settings-button primary" onClick={save} disabled={saving}>{saving ? <span className="button-spinner" /> : <Icon name="check" size={16} />}{saving ? "Saving…" : customer ? "Save changes" : "Add customer"}</button>
        </div>
      </aside>
    </div>
  );
}

function CustomerTableSkeleton() {
  return (
    <div className="customer-skeleton">
      {[1, 2, 3, 4, 5].map((row) => <div key={row}><i /><span /><span /><span /><span /></div>)}
    </div>
  );
}

function CustomerEmpty({ search, archived, onAdd }: { search: boolean; archived: boolean; onAdd: () => void }) {
  return (
    <div className="customer-empty">
      <span><Icon name={search ? "search" : archived ? "archive" as IconName : "customers"} size={27} /></span>
      <h3>{search ? "No customers found" : archived ? "No archived customers" : "Add your first customer"}</h3>
      <p>{search ? "Try adjusting your search or clearing the filter." : archived ? "Customers you archive will appear here." : "Keep customer details, jobs and quotes together in one place."}</p>
      {search ? <button className="settings-button secondary" onClick={onAdd}>Clear search</button> : !archived && <button className="settings-button primary" onClick={onAdd}><Icon name="plus" size={16} /> Add customer</button>}
    </div>
  );
}

function CustomerProfile({ customer, back, edit }: { customer: Customer; back: () => void; edit: () => void }) {
  const [tab, setTab] = useState("Overview");
  return (
    <div className="customer-profile">
      <button className="customer-back" onClick={back}><Icon name="chevron" size={15} /> Back to customers</button>
      <div className="profile-hero card">
        <div className="profile-identity"><CustomerAvatar customer={customer} large /><div><span>Customer since 12/08/2022</span><h1>{customer.name}</h1><p>{customer.suburb}, NSW · Active customer</p></div></div>
        <div className="profile-actions">
          <a className="settings-button secondary" href={`tel:${customer.phone}`}><Icon name="customers" size={16} /> Call</a>
          <a className="settings-button secondary" href={`mailto:${customer.email}`}><Icon name="mail" size={16} /> Email</a>
          <button className="settings-button secondary"><Icon name="quote" size={16} /> New quote</button>
          <button className="settings-button primary"><Icon name="briefcase" size={16} /> New job</button>
        </div>
      </div>
      <div className="profile-layout">
        <aside className="profile-sidebar">
          <section className="card contact-card">
            <div className="profile-card-head"><h2>Contact details</h2><button onClick={edit}>Edit</button></div>
            <dl><div><dt>Mobile</dt><dd>{customer.phone}</dd></div><div><dt>Email</dt><dd>{customer.email}</dd></div><div><dt>Preferred contact</dt><dd>Mobile phone</dd></div></dl>
          </section>
          <section className="card address-card">
            <div className="profile-card-head"><h2>Address</h2></div>
            <div className="map-preview"><div className="map-road one" /><div className="map-road two" /><div className="map-water" /><span><Icon name="customers" size={15} /></span></div>
            <p>{customer.address}</p>
            <button>View in Google Maps <Icon name="chevron" size={13} /></button>
          </section>
        </aside>
        <section className="card profile-content">
          <nav className="profile-tabs" aria-label="Customer information">
            {["Overview", "Jobs", "Quotes", "Invoices", "Timeline"].map((item) => <button key={item} className={tab === item ? "active" : ""} onClick={() => setTab(item)}>{item}{item !== "Overview" && item !== "Timeline" && <span>{item === "Jobs" ? customer.jobs : item === "Quotes" ? 3 : 5}</span>}</button>)}
          </nav>
          {tab === "Overview" ? (
            <div className="overview-content">
              <div className="customer-metrics">
                <article><span className="metric-icon blue"><Icon name="briefcase" size={18} /></span><small>Open jobs</small><strong>{customer.jobs}</strong><p>1 scheduled this week</p></article>
                <article><span className="metric-icon orange"><Icon name="quote" size={18} /></span><small>Quotes awaiting</small><strong>1</strong><p>$1,485.00 total</p></article>
                <article><span className="metric-icon green"><Icon name="dollar" size={18} /></span><small>Total invoiced</small><strong>$8,740</strong><p>Across 5 invoices</p></article>
              </div>
              <div className="overview-section-head"><div><h2>Recent activity</h2><p>The latest updates for {customer.first}.</p></div><button>View timeline</button></div>
              <div className="profile-timeline">
                <div><span className="activity-icon blue"><Icon name="briefcase" size={16} /></span><p><strong>Job scheduled</strong><small>Switchboard upgrade · 31/05/2025 at 8:00 am</small></p><time>Today</time></div>
                <div><span className="activity-icon orange"><Icon name="quote" size={16} /></span><p><strong>Quote viewed by customer</strong><small>QT-2025-0142 · $1,485.00</small></p><time>Yesterday</time></div>
                <div><span className="activity-icon green"><Icon name="check" size={16} /></span><p><strong>Invoice paid</strong><small>INV-2025-0089 · $680.00</small></p><time>22/05/2025</time></div>
              </div>
            </div>
          ) : (
            <div className="profile-placeholder"><span><Icon name={tab === "Jobs" ? "briefcase" : tab === "Quotes" ? "quote" : tab === "Invoices" ? "invoice" : "activity"} size={25} /></span><h2>{tab}</h2><p>Detailed {tab.toLowerCase()} will be available in a later feature.</p></div>
          )}
        </section>
      </div>
    </div>
  );
}

function ArchiveModal({ customer, close, confirm }: { customer: Customer; close: () => void; confirm: () => void }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={close}>
      <div className="settings-modal archive-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button modal-close" onClick={close} aria-label="Close"><Icon name="x" size={18} /></button>
        <span className="modal-icon warning"><Icon name="archive" size={24} /></span>
        <h2>Archive {customer.name}?</h2>
        <p>They’ll be moved to Archived customers. Their jobs, quotes and invoices won’t be deleted.</p>
        <div><button className="settings-button secondary" onClick={close}>Cancel</button><button className="settings-button danger" onClick={confirm}>Archive customer</button></div>
      </div>
    </div>
  );
}

function CustomersPage() {
  const [filter, setFilter] = useState<"active" | "archived">("active");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Recently active");
  const [preview, setPreview] = useState<CustomerListState>("populated");
  const [selected, setSelected] = useState<number[]>([]);
  const [menu, setMenu] = useState<number | null>(null);
  const [drawer, setDrawer] = useState<Customer | "new" | null>(null);
  const [profile, setProfile] = useState<Customer | null>(null);
  const [archive, setArchive] = useState<Customer | null>(null);
  const [archivedIds, setArchivedIds] = useState<number[]>(customerData.filter((item) => item.archived).map((item) => item.id));
  const [toast, setToast] = useState<{ message: string; undo?: () => void } | null>(null);
  const visible = customerData.filter((customer) => archivedIds.includes(customer.id) === (filter === "archived")).filter((customer) => `${customer.name} ${customer.email} ${customer.phone} ${customer.suburb}`.toLowerCase().includes(query.toLowerCase()));
  const showToast = (message: string, undo?: () => void) => {
    setToast({ message, undo });
    window.setTimeout(() => setToast(null), 4000);
  };
  const doArchive = (customer: Customer) => {
    setArchivedIds([...archivedIds, customer.id]);
    setArchive(null);
    showToast(`${customer.name} archived`, () => setArchivedIds((ids) => ids.filter((id) => id !== customer.id)));
  };
  if (profile) return <CustomerProfile customer={profile} back={() => setProfile(null)} edit={() => setDrawer(profile)} />;
  const displayRows = preview === "empty" ? [] : visible;
  return (
    <main className="customers-main">
      <div className="customers-page-head">
        <div><span>Workspace</span><Icon name="chevron" size={12} /><b>Customers</b><h1>Customers <em>{customerData.length - archivedIds.length}</em></h1><p>Manage customer details, activity and work history.</p></div>
        <button className="settings-button primary add-customer" onClick={() => setDrawer("new")}><Icon name="plus" size={17} /> Add customer</button>
      </div>
      <section className="customer-list-card card">
        <div className="customer-toolbar">
          <label className="customer-search"><Icon name="search" size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name, phone, email or suburb…" />{query && <button onClick={() => setQuery("")} aria-label="Clear search"><Icon name="x" size={15} /></button>}</label>
          <div className="customer-filter-tabs">{(["active", "archived"] as const).map((item) => <button key={item} className={filter === item ? "active" : ""} onClick={() => { setFilter(item); setSelected([]); }}>{item === "active" ? "Active" : "Archived"}<span>{item === "active" ? customerData.length - archivedIds.length : archivedIds.length}</span></button>)}</div>
          <label className="customer-sort"><span>Sort:</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option>Recently active</option><option>Name A–Z</option><option>Name Z–A</option><option>Most open jobs</option></select><Icon name="chevron" size={14} /></label>
          <label className="customer-state"><span>View</span><select value={preview} onChange={(event) => setPreview(event.target.value as CustomerListState)}><option value="populated">Populated</option><option value="loading">Loading</option><option value="empty">Empty</option><option value="error">Error</option></select></label>
        </div>
        {selected.length > 0 && <div className="bulk-bar"><span><b>{selected.length}</b> customer{selected.length > 1 ? "s" : ""} selected</span><button onClick={() => setArchive(customerData.find((item) => item.id === selected[0])!)}><Icon name="archive" size={15} /> Archive</button><button onClick={() => setSelected([])}>Clear selection</button></div>}
        {preview === "loading" ? <CustomerTableSkeleton /> : preview === "error" ? (
          <div className="customer-error"><span><Icon name="warning" size={24} /></span><h3>We couldn’t load your customers</h3><p>Check your connection and try again.</p><button className="settings-button secondary" onClick={() => setPreview("populated")}>Try again</button></div>
        ) : displayRows.length === 0 ? <CustomerEmpty search={Boolean(query)} archived={filter === "archived"} onAdd={() => query ? setQuery("") : setDrawer("new")} /> : (
          <>
            <div className="customer-table-wrap">
              <table className="customer-table">
                <thead><tr><th className="check-cell"><input type="checkbox" aria-label="Select all customers" checked={selected.length === displayRows.length} onChange={(event) => setSelected(event.target.checked ? displayRows.map((item) => item.id) : [])} /></th>{["Name", "Phone", "Email", "Suburb", "Open jobs", "Last activity"].map((heading, index) => <th key={heading}><button>{heading}{index === 0 && <Icon name="chevron" size={12} />}</button></th>)}<th><span className="sr-only">Actions</span></th></tr></thead>
                <tbody>{displayRows.map((customer) => <tr key={customer.id} onClick={() => setProfile(customer)}>
                  <td className="check-cell" onClick={(event) => event.stopPropagation()}><input type="checkbox" aria-label={`Select ${customer.name}`} checked={selected.includes(customer.id)} onChange={(event) => setSelected(event.target.checked ? [...selected, customer.id] : selected.filter((id) => id !== customer.id))} /></td>
                  <td><div className="customer-name-cell"><CustomerAvatar customer={customer} /><strong>{customer.name}</strong></div></td><td>{customer.phone}</td><td><a href={`mailto:${customer.email}`} onClick={(event) => event.stopPropagation()}>{customer.email}</a></td><td>{customer.suburb}</td><td><span className={customer.jobs ? "job-count active" : "job-count"}>{customer.jobs}</span></td><td>{customer.activity}</td>
                  <td className="row-action" onClick={(event) => event.stopPropagation()}><button className="icon-button" onClick={() => setMenu(menu === customer.id ? null : customer.id)} aria-label={`Actions for ${customer.name}`}><Icon name="more" size={18} /></button>{menu === customer.id && <div className="row-menu"><button onClick={() => setProfile(customer)}><Icon name="eye" size={15} /> View</button><button onClick={() => setDrawer(customer)}><Icon name="settings" size={15} /> Edit</button>{filter === "archived" ? <button onClick={() => { setArchivedIds(archivedIds.filter((id) => id !== customer.id)); setMenu(null); showToast(`${customer.name} restored`); }}><Icon name="check" size={15} /> Restore</button> : <button className="danger" onClick={() => { setArchive(customer); setMenu(null); }}><Icon name="archive" size={15} /> Archive</button>}</div>}</td>
                </tr>)}</tbody>
              </table>
            </div>
            <div className="customer-card-list">{displayRows.map((customer) => <article key={customer.id} onClick={() => setProfile(customer)}>
              <div className="customer-card-top"><CustomerAvatar customer={customer} /><div><strong>{customer.name}</strong><span>{customer.suburb}, NSW</span></div><button className="icon-button" onClick={(event) => { event.stopPropagation(); setMenu(menu === customer.id ? null : customer.id); }}><Icon name="more" size={18} /></button></div>
              <div className="customer-card-contact"><span><Icon name="customers" size={14} />{customer.phone}</span><span><Icon name="mail" size={14} />{customer.email}</span></div>
              <div className="customer-card-meta"><span><b>{customer.jobs}</b> open jobs</span><span>Active {customer.activity.toLowerCase()}</span></div>
              {menu === customer.id && <div className="row-menu mobile"><button onClick={() => setProfile(customer)}><Icon name="eye" size={15} /> View</button><button onClick={() => setDrawer(customer)}><Icon name="settings" size={15} /> Edit</button>{filter === "archived" ? <button onClick={() => { setArchivedIds(archivedIds.filter((id) => id !== customer.id)); showToast(`${customer.name} restored`); }}><Icon name="check" size={15} /> Restore</button> : <button className="danger" onClick={() => setArchive(customer)}><Icon name="archive" size={15} /> Archive</button>}</div>}
            </article>)}</div>
            <div className="customer-pagination"><span>Showing 1–{displayRows.length} of {displayRows.length} customers</span><div><button disabled><Icon name="chevron" size={14} /></button><button className="active">1</button><button>2</button><button><Icon name="chevron" size={14} /></button></div></div>
          </>
        )}
      </section>
      {drawer && <CustomerDrawer customer={drawer === "new" ? undefined : drawer} close={() => setDrawer(null)} onSaved={() => { setDrawer(null); showToast(drawer === "new" ? "Customer added successfully" : "Customer details updated"); }} />}
      {archive && <ArchiveModal customer={archive} close={() => setArchive(null)} confirm={() => doArchive(archive)} />}
      {toast && <div className="customer-toast" role="status"><span><Icon name="check" size={16} /></span><strong>{toast.message}</strong>{toast.undo && <button onClick={() => { toast.undo?.(); setToast(null); }}>Undo</button>}<button className="toast-close" onClick={() => setToast(null)} aria-label="Dismiss"><Icon name="x" size={15} /></button></div>}
    </main>
  );
}

type SettingsTab = "business" | "branding" | "documents" | "notifications";

const settingsTabs: { id: SettingsTab; label: string; description: string }[] = [
  { id: "business", label: "Business details", description: "Company and contact information" },
  { id: "branding", label: "Logo and branding", description: "Logo used on your documents" },
  { id: "documents", label: "Quote and invoice defaults", description: "Tax and payment settings" },
  {
    id: "notifications",
    label: "Notification preferences",
    description: "Email and alert preferences",
  },
];

function SettingsField({
  label,
  value,
  onChange,
  type = "text",
  helper,
  error,
  placeholder,
  children,
}: {
  label: string;
  value?: string;
  onChange?: (value: string) => void;
  type?: string;
  helper?: string;
  error?: string;
  placeholder?: string;
  children?: ReactNode;
}) {
  const id = `field-${label.toLowerCase().replaceAll(" ", "-")}`;
  return (
    <label className={`settings-field ${error ? "has-error" : ""}`} htmlFor={id}>
      <span>{label}</span>
      {children ?? (
        <input
          id={id}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(event) => onChange?.(event.target.value)}
          aria-invalid={Boolean(error)}
        />
      )}
      {(error || helper) && <small>{error || helper}</small>}
    </label>
  );
}

function SettingsTabs({
  active,
  onChange,
}: {
  active: SettingsTab;
  onChange: (tab: SettingsTab) => void;
}) {
  return (
    <>
      <nav className="settings-tabs" aria-label="Settings sections">
        <p>Business settings</p>
        {settingsTabs.map((tab) => (
          <button
            key={tab.id}
            className={active === tab.id ? "active" : ""}
            onClick={() => onChange(tab.id)}
          >
            <span>{tab.label}</span>
            <small>{tab.description}</small>
            <Icon name="chevron" size={15} />
          </button>
        ))}
      </nav>
      <label className="settings-select">
        <span>Settings section</span>
        <select value={active} onChange={(event) => onChange(event.target.value as SettingsTab)}>
          {settingsTabs.map((tab) => (
            <option value={tab.id} key={tab.id}>
              {tab.label}
            </option>
          ))}
        </select>
        <Icon name="chevron" size={16} />
      </label>
    </>
  );
}

function FormActions({
  onSave,
  onCancel,
  saving,
}: {
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
}) {
  return (
    <div className="settings-actions">
      <button className="settings-button secondary" onClick={onCancel}>
        Cancel
      </button>
      <button className="settings-button primary" onClick={onSave} disabled={saving}>
        {saving ? <span className="button-spinner" /> : <Icon name="check" size={17} />}
        {saving ? "Saving…" : "Save changes"}
      </button>
    </div>
  );
}

function BusinessDetails({
  onDirty,
  onSave,
  onCancel,
  saving,
}: {
  onDirty: () => void;
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [data, setData] = useState({
    name: "John’s Electrical",
    trade: "Electrician",
    contact: "John Davidson",
    email: "john@johnselectrical.com.au",
    phone: "0412 345 678",
    street: "18 Hastings River Drive",
    suburb: "Port Macquarie",
    state: "NSW",
    postcode: "2444",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const update = (key: keyof typeof data, value: string) => {
    setData({ ...data, [key]: value });
    setErrors({ ...errors, [key]: "" });
    onDirty();
  };
  const save = () => {
    const next: Record<string, string> = {};
    if (!data.name.trim()) next.name = "Enter your registered business name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
      next.email = "Enter a valid business email";
    if (!/^\d{4}$/.test(data.postcode)) next.postcode = "Enter a 4-digit postcode";
    setErrors(next);
    if (!Object.keys(next).length) onSave();
  };
  return (
    <section className="settings-panel">
      <div className="settings-panel-head">
        <span className="section-kicker">Business profile</span>
        <h2>Business details</h2>
        <p>This information appears on quotes, invoices and customer communications.</p>
      </div>
      <div className="settings-form-grid">
        <SettingsField
          label="Business name"
          value={data.name}
          onChange={(value) => update("name", value)}
          error={errors.name}
        />
        <SettingsField label="Trade type">
          <span className="select-wrap">
            <select
              id="field-trade-type"
              value={data.trade}
              onChange={(event) => update("trade", event.target.value)}
            >
              <option>Electrician</option>
              <option>Plumber</option>
              <option>Carpenter</option>
              <option>Painter</option>
              <option>General trades</option>
            </select>
            <Icon name="chevron" size={15} />
          </span>
        </SettingsField>
        <SettingsField
          label="Contact person"
          value={data.contact}
          onChange={(value) => update("contact", value)}
        />
        <SettingsField
          label="Business email"
          type="email"
          value={data.email}
          onChange={(value) => update("email", value)}
          error={errors.email}
        />
        <SettingsField
          label="Business phone"
          type="tel"
          value={data.phone}
          onChange={(value) => update("phone", value)}
          helper="Australian mobile or landline"
        />
        <SettingsField
          label="Street address"
          value={data.street}
          onChange={(value) => update("street", value)}
        />
        <SettingsField
          label="Suburb"
          value={data.suburb}
          onChange={(value) => update("suburb", value)}
        />
        <SettingsField label="State">
          <span className="select-wrap">
            <select
              id="field-state"
              value={data.state}
              onChange={(event) => update("state", event.target.value)}
            >
              {["NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"].map((state) => (
                <option key={state}>{state}</option>
              ))}
            </select>
            <Icon name="chevron" size={15} />
          </span>
        </SettingsField>
        <SettingsField
          label="Postcode"
          value={data.postcode}
          onChange={(value) => update("postcode", value.replace(/\D/g, "").slice(0, 4))}
          error={errors.postcode}
        />
      </div>
      <FormActions onSave={save} onCancel={onCancel} saving={saving} />
    </section>
  );
}

function QuoteLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`quote-logo ${compact ? "compact" : ""}`}>
      <span>
        <Icon name="spark" size={compact ? 16 : 20} />
      </span>
      <strong>
        JOHN’S <b>ELECTRICAL</b>
      </strong>
    </div>
  );
}

function BrandingSettings({
  hasLogo,
  onSetLogo,
  onRemove,
  onDirty,
  onSave,
  onCancel,
  saving,
}: {
  hasLogo: boolean;
  onSetLogo: () => void;
  onRemove: () => void;
  onDirty: () => void;
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const choose = () => inputRef.current?.click();
  const selected = () => {
    onSetLogo();
    onDirty();
  };
  return (
    <section className="settings-panel">
      <div className="settings-panel-head">
        <span className="section-kicker">Visual identity</span>
        <h2>Logo and branding</h2>
        <p>Add your business logo to make every customer document feel professional.</p>
      </div>
      <div className="branding-layout">
        <div>
          <h3>Business logo</h3>
          <p className="field-intro">Used on quotations, invoices and email receipts.</p>
          {hasLogo && (
            <div className="current-logo">
              <QuoteLogo />
              <div>
                <strong>Current logo</strong>
                <span>business-logo.png · 184 KB</span>
              </div>
              <span className="logo-status">
                <Icon name="check" size={12} /> Active
              </span>
            </div>
          )}
          <button
            className={`upload-area ${hasLogo ? "with-logo" : ""}`}
            onClick={choose}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              if (event.dataTransfer.files.length) selected();
            }}
          >
            <span className="upload-icon">
              <Icon name="upload" size={22} />
            </span>
            <strong>{hasLogo ? "Drop a replacement logo here" : "Drop your logo here"}</strong>
            <span>or <u>browse files</u></span>
            <small>PNG or JPG · Maximum 2 MB</small>
          </button>
          <input
            ref={inputRef}
            className="sr-only"
            type="file"
            accept=".png,.jpg,.jpeg"
            onChange={selected}
          />
          <div className="logo-actions">
            <button className="settings-button secondary" onClick={choose}>
              <Icon name="upload" size={16} /> Replace
            </button>
            <button className="settings-button danger-quiet" onClick={onRemove} disabled={!hasLogo}>
              <Icon name="trash" size={16} /> Remove
            </button>
          </div>
        </div>
        <DocumentPreview title="Quotation preview">
          <div className="preview-document logo-preview">
            <div className="preview-topline" />
            <div className="preview-brand-row">
              {hasLogo ? <QuoteLogo compact /> : <span className="preview-logo-empty">Your logo</span>}
              <div>
                <b>QUOTATION</b>
                <span>QT-2025-0142</span>
              </div>
            </div>
            <div className="preview-divider" />
            <strong>John’s Electrical</strong>
            <p>18 Hastings River Drive<br />Port Macquarie NSW 2444</p>
            <div className="preview-lines"><i /><i /><i /></div>
          </div>
        </DocumentPreview>
      </div>
      <FormActions onSave={onSave} onCancel={onCancel} saving={saving} />
    </section>
  );
}

function DocumentPreview({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="document-preview">
      <div className="document-preview-head">
        <span><Icon name="eye" size={15} /> Live preview</span>
        <small>{title}</small>
      </div>
      {children}
      <p>Preview only · Final layout may vary slightly</p>
    </aside>
  );
}

function DocumentDefaults({
  onDirty,
  onSave,
  onCancel,
  saving,
}: {
  onDirty: () => void;
  onSave: () => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [gst, setGst] = useState(true);
  const [rate, setRate] = useState("10");
  const [terms, setTerms] = useState("14 days");
  const [validity, setValidity] = useState("30");
  const [accountName, setAccountName] = useState("John’s Electrical");
  const [bsb, setBsb] = useState("062-000");
  const [account, setAccount] = useState("1234 5678");
  const [footer, setFooter] = useState("Thank you for choosing John’s Electrical.");
  const change = (setter: (value: string) => void) => (value: string) => {
    setter(value);
    onDirty();
  };
  return (
    <section className="settings-panel documents-panel">
      <div className="settings-panel-head">
        <span className="section-kicker">Document setup</span>
        <h2>Quote and invoice defaults</h2>
        <p>Set defaults for new quotes and invoices. You can still edit them individually.</p>
      </div>
      <div className="document-settings-layout">
        <div className="document-form">
          <div className="toggle-row">
            <div><strong>Include GST</strong><span>Add GST to new quotes and invoices</span></div>
            <button
              role="switch"
              aria-checked={gst}
              className={`toggle ${gst ? "on" : ""}`}
              onClick={() => { setGst(!gst); onDirty(); }}
            ><span /></button>
          </div>
          <div className="mini-grid">
            <SettingsField label="GST rate" value={rate} onChange={change(setRate)}>
              <span className="suffix-input">
                <input id="field-gst-rate" value={rate} onChange={(event) => change(setRate)(event.target.value)} disabled={!gst} />
                <b>%</b>
              </span>
            </SettingsField>
            <SettingsField label="Payment terms">
              <span className="select-wrap">
                <select id="field-payment-terms" value={terms} onChange={(event) => change(setTerms)(event.target.value)}>
                  <option>Due on receipt</option><option>7 days</option><option>14 days</option><option>30 days</option>
                </select><Icon name="chevron" size={15} />
              </span>
            </SettingsField>
            <SettingsField label="Quote validity" value={validity} onChange={change(setValidity)}>
              <span className="suffix-input">
                <input id="field-quote-validity" value={validity} onChange={(event) => change(setValidity)(event.target.value)} />
                <b>days</b>
              </span>
            </SettingsField>
          </div>
          <div className="form-section-title"><h3>Payment details</h3><p>Shown on invoice payment instructions.</p></div>
          <SettingsField label="Bank account name" value={accountName} onChange={change(setAccountName)} />
          <div className="mini-grid">
            <SettingsField label="BSB" value={bsb} onChange={change(setBsb)} />
            <SettingsField label="Account number" value={account} onChange={change(setAccount)} />
          </div>
          <label className="settings-field">
            <span>Default footer note</span>
            <textarea value={footer} maxLength={180} onChange={(event) => change(setFooter)(event.target.value)} />
            <small className="character-count">{footer.length}/180 characters</small>
          </label>
        </div>
        <DocumentPreview title="Quote header and footer">
          <div className="preview-document full-preview">
            <div className="preview-topline" />
            <div className="preview-brand-row">
              <QuoteLogo compact />
              <div><b>QUOTATION</b><span>QT-2025-0142</span></div>
            </div>
            <div className="preview-summary">
              <span><small>Issued</small>28/05/2025</span>
              <span><small>Valid for</small>{validity || "—"} days</span>
            </div>
            <div className="preview-lines"><i /><i /><i /><i /></div>
            <div className="preview-total"><span>{gst ? `Includes ${rate || "0"}% GST` : "GST not included"}</span><strong>$1,485.00</strong></div>
            <div className="preview-payment">
              <b>Payment details</b>
              <span>{accountName || "Account name"} · BSB {bsb || "—"}</span>
              <span>Account {account || "—"} · Due in {terms.toLowerCase()}</span>
            </div>
            <p className="preview-footer-note">{footer || "Your footer note will appear here."}</p>
          </div>
        </DocumentPreview>
      </div>
      <FormActions onSave={onSave} onCancel={onCancel} saving={saving} />
    </section>
  );
}

function SettingsModal({
  kind,
  close,
  confirm,
}: {
  kind: "unsaved" | "remove";
  close: () => void;
  confirm: () => void;
}) {
  const remove = kind === "remove";
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={close}>
      <div className="settings-modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <button className="icon-button modal-close" onClick={close} aria-label="Close"><Icon name="x" size={18} /></button>
        <span className={`modal-icon ${remove ? "danger" : "warning"}`}><Icon name={remove ? "trash" : "warning"} size={24} /></span>
        <h2>{remove ? "Remove business logo?" : "Discard unsaved changes?"}</h2>
        <p>{remove ? "Your logo will no longer appear on new quotes, invoices or receipts." : "You have changes that haven’t been saved. If you leave now, those changes will be lost."}</p>
        <div>
          <button className="settings-button secondary" onClick={close}>Keep editing</button>
          <button className="settings-button danger" onClick={confirm}>{remove ? "Remove logo" : "Discard changes"}</button>
        </div>
      </div>
    </div>
  );
}

function SettingsPage() {
  const [tab, setTab] = useState<SettingsTab>("business");
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(false);
  const [modal, setModal] = useState<"unsaved" | "remove" | null>(null);
  const [pendingTab, setPendingTab] = useState<SettingsTab | null>(null);
  const [hasLogo, setHasLogo] = useState(true);
  const changeTab = (next: SettingsTab) => {
    if (next === tab) return;
    if (dirty) { setPendingTab(next); setModal("unsaved"); }
    else setTab(next);
  };
  const save = () => {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false); setDirty(false); setToast(true);
      window.setTimeout(() => setToast(false), 3200);
    }, 750);
  };
  const cancel = () => { if (dirty) setModal("unsaved"); };
  return (
    <main className="settings-main">
      <div className="settings-title">
        <div><span>Workspace</span><Icon name="chevron" size={12} /><b>Settings</b></div>
        <h1>Business settings</h1>
        <p>Manage your business profile, branding and document preferences.</p>
      </div>
      <div className="settings-layout">
        <SettingsTabs active={tab} onChange={changeTab} />
        {tab === "business" && <BusinessDetails onDirty={() => setDirty(true)} onSave={save} onCancel={cancel} saving={saving} />}
        {tab === "branding" && <BrandingSettings hasLogo={hasLogo} onSetLogo={() => setHasLogo(true)} onRemove={() => setModal("remove")} onDirty={() => setDirty(true)} onSave={save} onCancel={cancel} saving={saving} />}
        {tab === "documents" && <DocumentDefaults onDirty={() => setDirty(true)} onSave={save} onCancel={cancel} saving={saving} />}
        {tab === "notifications" && (
          <section className="settings-panel placeholder-panel">
            <span className="placeholder-icon"><Icon name="bell" size={26} /></span>
            <span className="section-kicker">Coming soon</span>
            <h2>Notification preferences</h2>
            <p>Choose how TradieFlow keeps you updated about jobs, quotes and overdue invoices.</p>
          </section>
        )}
      </div>
      {toast && <div className="success-toast" role="status"><span><Icon name="check" size={16} /></span><div><strong>Changes saved</strong><small>Your business settings are up to date.</small></div><button onClick={() => setToast(false)} aria-label="Dismiss"><Icon name="x" size={16} /></button></div>}
      {modal && <SettingsModal kind={modal} close={() => setModal(null)} confirm={() => {
        if (modal === "remove") { setHasLogo(false); setDirty(true); }
        else { setDirty(false); if (pendingTab) setTab(pendingTab); }
        setPendingTab(null); setModal(null);
      }} />}
    </main>
  );
}

function LogoutModal({ close, confirm }: { close: () => void; confirm: () => void }) {
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={close}>
      <div
        className="logout-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="logout-title"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <button className="icon-button modal-close" onClick={close} aria-label="Close">
          <Icon name="x" size={18} />
        </button>
        <span className="modal-icon">
          <Icon name="logout" size={25} />
        </span>
        <h2 id="logout-title">Log out of TradieFlow?</h2>
        <p>You’ll need to enter your email and password to access your account again.</p>
        <div>
          <AuthButton kind="secondary" onClick={close}>
            Cancel
          </AuthButton>
          <AuthButton kind="danger" onClick={confirm}>
            Log out
          </AuthButton>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [mobileNav, setMobileNav] = useState(false);
  const [view, setView] = useState<"dashboard" | "auth" | "settings" | "customers" | "jobs" | "quotations" | "invoices" | "calendar">("dashboard");
  const [invoiceCreateTrigger, setInvoiceCreateTrigger] = useState(false);
  const [logoutOpen, setLogoutOpen] = useState(false);
  if (view === "auth") return <AuthFlow onDashboard={() => setView("dashboard")} />;
  return (
    <div className="app-shell">
      <Sidebar
        open={mobileNav}
        close={() => setMobileNav(false)}
        active={view}
        onNavigate={setView}
        onLogout={() => setLogoutOpen(true)}
      />
      <div className="main-shell">
        <Header
          onMenu={() => setMobileNav(true)}
          onQuickCreate={(label) => {
            if (label === "New Invoice") {
              setView("invoices");
              setInvoiceCreateTrigger(true);
            } else if (label === "New Quote") {
              setView("quotations");
            } else if (label === "New Job") {
              setView("jobs");
            } else if (label === "New Customer") {
              setView("customers");
            }
          }}
          title={
            view === "settings"
              ? "Settings"
              : view === "customers"
                ? "Customers"
                : view === "jobs"
                  ? "Jobs"
                  : view === "quotations"
                    ? "Quotations"
                    : view === "invoices"
                      ? "Invoices"
                      : view === "calendar"
                        ? "Calendar"
                        : "Dashboard"
          }
          subtitle={
            view === "settings"
              ? "Manage your business profile and preferences."
              : view === "customers"
                ? "Manage your customer relationships and work history."
                : view === "jobs"
                  ? "Plan, schedule and track work from start to finish."
                  : view === "quotations"
                    ? "Create, send and track professional quotations."
                    : view === "invoices"
                      ? "Create, track payments and follow up overdue invoices."
                      : view === "calendar"
                        ? "Plan jobs and spot scheduling conflicts."
                        : "Good morning, John — here’s what’s happening today."
          }
        />
        {view === "settings" ? (
          <SettingsPage />
        ) : view === "customers" ? (
          <CustomersPage />
        ) : view === "jobs" ? (
          <JobsPage />
        ) : view === "quotations" ? (
          <QuotationsPage />
        ) : view === "invoices" ? (
          <InvoicesPage
            renderIcon={(name, size) => <Icon name={name} size={size} />}
            renderDocumentPaper={(props) => <QuotePaper {...props} />}
            renderLineItemsEditor={(props) => <LineItemRowsEditor {...props} />}
            startCreateOpen={invoiceCreateTrigger}
            onConsumeStartCreate={() => setInvoiceCreateTrigger(false)}
            onNavigateToJobs={() => setView("jobs")}
          />
        ) : view === "calendar" ? (
          <CalendarPage
            renderIcon={(name, size) => <Icon name={name} size={size} />}
            renderStatus={(status) => <JobStatusPill status={status} />}
            onAddJob={() => setView("jobs")}
          />
        ) : (
          <main>
          <div className="mobile-greeting">
            <p>Good morning, John</p>
            <span>Here’s what’s happening today.</span>
          </div>
          <section className="kpi-grid" aria-label="Business overview">
            {kpis.map((item) => (
              <KpiCard item={item} key={item.label} />
            ))}
          </section>
          <section className="money-grid" aria-label="Money overview">
            {money.map((item) => (
              <MoneyCard
                item={item}
                key={item.label}
                onOpenInvoices={() => setView("invoices")}
              />
            ))}
          </section>
          <div className="dashboard-grid primary-grid">
            <UpcomingJobs />
            <CalendarCard onOpenCalendar={() => setView("calendar")} />
          </div>
          <div className="dashboard-grid lower-grid">
            <QuotesCard />
            <ActivityCard />
          </div>
          <footer>
            Showing business data updated just now <span>·</span> All amounts in AUD
          </footer>
        </main>
        )}
      </div>
      {logoutOpen && (
        <LogoutModal
          close={() => setLogoutOpen(false)}
          confirm={() => {
            setLogoutOpen(false);
            setView("auth");
          }}
        />
      )}
    </div>
  );
}

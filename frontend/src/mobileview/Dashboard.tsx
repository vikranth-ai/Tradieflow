import "./Dashboard.css";
import { useEffect, useState, type ReactNode } from "react";
import { useNavigate, type MobilePage } from "./navigation";

type DashboardState = "populated" | "empty" | "loading";
type IconName =
    | "bell"
    | "calendar"
    | "check"
    | "chevron"
    | "clock"
    | "customer"
    | "customers"
    | "dashboard"
    | "document"
    | "invoice"
    | "jobs"
    | "more"
    | "moon"
    | "plus"
    | "quote"
    | "refresh"
    | "sun"
    | "tool"
    | "warning";

const jobs = [
    {
        time: "8:30 am",
        title: "Electrical connection repair",
        customer: "David Smith",
        suburb: "Port Macquarie",
        status: "In progress",
        tone: "amber",
    },
    {
        time: "1:00 pm",
        title: "Switchboard inspection",
        customer: "Coastal Café",
        suburb: "Wauchope",
        status: "Scheduled",
        tone: "blue",
    },
] as const;

const quotes = [
    { customer: "Sarah Thompson", reference: "QT-1042", amount: "$1,840.00", age: "2 days ago" },
    { customer: "Harbour Dental", reference: "QT-1039", amount: "$3,250.00", age: "5 days ago" },
];

const activities = [
    {
        icon: "tool" as IconName,
        title: "Kitchen power upgrade",
        detail: "Job marked as completed",
        time: "2 hours ago",
        tone: "green",
    },
    {
        icon: "customer" as IconName,
        title: "David Smith",
        detail: "Phone number updated",
        time: "Yesterday",
        tone: "blue",
    },
    {
        icon: "invoice" as IconName,
        title: "Invoice INV-0831",
        detail: "Payment reminder sent",
        time: "Yesterday",
        tone: "orange",
    },
];

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
    const common = {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 1.9,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        "aria-hidden": true,
    };

    const paths: Record<IconName, ReactNode> = {
        bell: (
            <>
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                <path d="M10 21h4" />
            </>
        ),
        calendar: (
            <>
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M16 3v4M8 3v4M3 10h18" />
                <path d="M8 14h.01M12 14h.01M16 14h.01M8 17.5h.01M12 17.5h.01" />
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
        customer: (
            <>
                <circle cx="12" cy="8" r="3.5" />
                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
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
        document: (
            <>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M8 13h8M8 17h5" />
            </>
        ),
        invoice: (
            <>
                <path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" />
                <path d="M9 7h6M9 11h6M9 15h3" />
            </>
        ),
        jobs: (
            <>
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
            </>
        ),
        more: (
            <>
                <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
                <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
                <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
            </>
        ),
        moon: <path d="M20.5 14.4A8.5 8.5 0 0 1 9.6 3.5 8.5 8.5 0 1 0 20.5 14.4z" />,
        plus: <path d="M12 5v14M5 12h14" />,
        quote: (
            <>
                <path d="M4 5h16v12H8l-4 4z" />
                <path d="M8 9h8M8 13h5" />
            </>
        ),
        refresh: (
            <>
                <path d="M20 6v5h-5" />
                <path d="M4 18v-5h5" />
                <path d="M6.1 9A7 7 0 0 1 18.7 7.5L20 11M4 13l1.3 3.5A7 7 0 0 0 17.9 15" />
            </>
        ),
        sun: (
            <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
            </>
        ),
        tool: (
            <>
                <path d="m14.7 6.3 3-3a5 5 0 0 1-6.6 6.6l-6.7 6.7a2.1 2.1 0 0 0 3 3l6.7-6.7a5 5 0 0 1 6.6-6.6l-3 3z" />
            </>
        ),
        warning: (
            <>
                <path d="M10.3 3.7 2.5 18a2 2 0 0 0 1.8 3h15.4a2 2 0 0 0 1.8-3L13.7 3.7a2 2 0 0 0-3.4 0z" />
                <path d="M12 9v4M12 17h.01" />
            </>
        ),
    };

    return <svg {...common}>{paths[name]}</svg>;
}

function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
    return <section className={`card ${className}`}>{children}</section>;
}

function StatusChip({ children, tone }: { children: ReactNode; tone: string }) {
    return (
        <span className={`status-chip status-${tone}`}>
            <span className="status-dot" />
            {children}
        </span>
    );
}

function SectionHeader({
    title,
    action,
    onAction,
}: {
    title: string;
    action?: string;
    onAction?: () => void;
}) {
    return (
        <div className="section-header">
            <h2>{title}</h2>
            {action && (
                <button className="text-button" onClick={onAction}>
                    {action}
                    <Icon name="chevron" size={16} />
                </button>
            )}
        </div>
    );
}

function QuickAction({
    icon,
    label,
    onClick,
}: {
    icon: IconName;
    label: string;
    onClick: () => void;
}) {
    return (
        <button className="quick-action" onClick={onClick}>
            <span className="quick-action-icon">
                <Icon name={icon} size={24} />
                <span className="plus-mark">
                    <Icon name="plus" size={11} />
                </span>
            </span>
            <span>{label}</span>
        </button>
    );
}

function StatCard({
    icon,
    value,
    label,
    tone,
    onClick,
}: {
    icon: IconName;
    value: string;
    label: string;
    tone: string;
    onClick?: () => void;
}) {
    const content = (
        <>
            <span className={`stat-icon tone-${tone}`}>
                <Icon name={icon} size={20} />
            </span>
            <strong>{value}</strong>
            <span>{label}</span>
        </>
    );
    if (onClick) {
        return (
            <button type="button" className="card stat-card" onClick={onClick} style={{ textAlign: "left", width: "100%", cursor: "pointer" }}>
                {content}
            </button>
        );
    }
    return <Card className="stat-card">{content}</Card>;
}

function SkeletonDashboard() {
    return (
        <div className="skeleton-stack" aria-label="Loading dashboard">
            <Card>
                <div className="skeleton w-40" />
                <div className="skeleton-row">
                    <div className="skeleton skeleton-square" />
                    <div className="skeleton-group">
                        <div className="skeleton w-75" />
                        <div className="skeleton w-55" />
                        <div className="skeleton w-65" />
                    </div>
                </div>
                <div className="skeleton-row">
                    <div className="skeleton skeleton-square" />
                    <div className="skeleton-group">
                        <div className="skeleton w-65" />
                        <div className="skeleton w-50" />
                    </div>
                </div>
            </Card>
            <div className="stats-grid">
                {[1, 2, 3, 4].map((item) => (
                    <Card className="stat-card skeleton-card" key={item}>
                        <div className="skeleton skeleton-circle" />
                        <div className="skeleton w-40" />
                        <div className="skeleton w-75" />
                    </Card>
                ))}
            </div>
            <Card>
                <div className="skeleton w-55" />
                <div className="skeleton block-line" />
                <div className="skeleton block-line" />
            </Card>
        </div>
    );
}

function EmptyMessage({ icon, title, body }: { icon: IconName; title: string; body: string }) {
    return (
        <div className="empty-message">
            <span>
                <Icon name={icon} size={25} />
            </span>
            <strong>{title}</strong>
            <p>{body}</p>
        </div>
    );
}

function Dashboard() {
    const navigate = useNavigate();
    const [theme, setTheme] = useState<"light" | "dark">("light");
    const [viewState, setViewState] = useState<DashboardState>("populated");
    const [refreshing, setRefreshing] = useState(false);
    const [hasNotification, setHasNotification] = useState(true);
    const [toast, setToast] = useState("");
    const [activeTab, setActiveTab] = useState("Dashboard");

    useEffect(() => {
        if (!toast) return;
        const timer = window.setTimeout(() => setToast(""), 2200);
        return () => window.clearTimeout(timer);
    }, [toast]);

    const refresh = () => {
        if (refreshing) return;
        setRefreshing(true);
        const previousState = viewState;
        setViewState("loading");
        window.setTimeout(() => {
            setViewState(previousState === "loading" ? "populated" : previousState);
            setRefreshing(false);
            setToast("Dashboard is up to date");
        }, 900);
    };

    const notify = (message: string) => setToast(message);
    const populated = viewState === "populated";
    const empty = viewState === "empty";

    return (
        <div className="app-shell" data-theme={theme}>
            <main className="phone-canvas">
                <div className="pull-indicator">
                    <button
                        onClick={refresh}
                        aria-label="Refresh dashboard"
                        className={refreshing ? "is-refreshing" : ""}
                    >
                        <Icon name="refresh" size={16} /> {refreshing ? "Refreshing…" : "Pull to refresh"}
                    </button>
                </div>

                <header className="topbar">
                    <div className="topbar-brand">
                        <span className="topbar-logo-mark">
                            <img src="/favicon.png" alt="TradieFlow logo" className="topbar-logo-img" />
                        </span>
                        <div className="greeting">
                            <p>Good morning, John</p>
                            <span>Hastings Electrical Co.</span>
                        </div>
                    </div>
                    <div className="header-actions">
                        <button
                            className="icon-button"
                            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
                            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                        >
                            <Icon name={theme === "light" ? "moon" : "sun"} size={20} />
                        </button>
                        <button
                            className="icon-button notification-button"
                            aria-label="Notifications"
                            onClick={() => {
                                setHasNotification(false);
                                notify("You’re all caught up");
                            }}
                        >
                            <Icon name="bell" size={22} />
                            {hasNotification && <span className="notification-badge">3</span>}
                        </button>
                        <button
                            className="avatar"
                            aria-label="Open settings"
                            onClick={() => navigate("settings")}
                        >
                            JD
                        </button>
                    </div>
                </header>

                <section className="state-control" aria-label="Dashboard preview state">
                    <span>Preview state</span>
                    <div role="group">
                        {(["populated", "empty", "loading"] as DashboardState[]).map((state) => (
                            <button
                                key={state}
                                className={viewState === state ? "active" : ""}
                                onClick={() => setViewState(state)}
                            >
                                {state === "populated" ? "Live" : state[0].toUpperCase() + state.slice(1)}
                            </button>
                        ))}
                    </div>
                </section>

                <section className="quick-actions" aria-label="Quick actions">
                    <QuickAction
                        icon="quote"
                        label="New Quote"
                        onClick={() => navigate("quotes")}
                    />
                    <QuickAction icon="jobs" label="New Job" onClick={() => navigate("jobs")} />
                    <QuickAction
                        icon="customer"
                        label="Customer"
                        onClick={() => navigate("customers")}
                    />
                    <QuickAction
                        icon="invoice"
                        label="Invoice"
                        onClick={() => notify("New invoice started")}
                    />
                </section>

                {viewState === "loading" ? (
                    <SkeletonDashboard />
                ) : (
                    <div className="content-stack">
                        <Card className="today-card">
                            <SectionHeader
                                title="Today’s jobs"
                                action="View jobs"
                                onAction={() => navigate("jobs")}
                            />
                            <p className="date-label">Tuesday, 14 May</p>
                            {populated ? (
                                <div className="job-list">
                                    {jobs.map((job) => (
                                        <button
                                            className="job-item"
                                            key={job.time}
                                            onClick={() => navigate("jobs")}
                                        >
                                            <span className="job-time">{job.time}</span>
                                            <span className="job-details">
                                                <strong>{job.title}</strong>
                                                <span>
                                                    {job.customer} · {job.suburb}
                                                </span>
                                                <StatusChip tone={job.tone}>{job.status}</StatusChip>
                                            </span>
                                            <Icon name="chevron" size={18} />
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <EmptyMessage
                                    icon="calendar"
                                    title="No jobs scheduled today"
                                    body="Enjoy the clear run, or add a new job."
                                />
                            )}
                        </Card>

                        <section aria-labelledby="overview-title">
                            <h2 className="standalone-title" id="overview-title">
                                At a glance
                            </h2>
                            <div className="stats-grid">
                                <StatCard
                                    icon="customers"
                                    value={empty ? "0" : "48"}
                                    label="Total customers"
                                    tone="blue"
                                />
                                <StatCard
                                    icon="clock"
                                    value={empty ? "0" : "6"}
                                    label="Jobs in progress"
                                    tone="amber"
                                />
                                <StatCard
                                    icon="check"
                                    value={empty ? "0" : "24"}
                                    label="Jobs completed"
                                    tone="green"
                                />
                                <StatCard
                                    icon="calendar"
                                    value={empty ? "0" : "9"}
                                    label="Upcoming jobs"
                                    tone="orange"
                                    onClick={() => navigate("calendar")}
                                />
                            </div>
                        </section>

                        <Card>
                            <SectionHeader
                                title="Awaiting response"
                                action={populated ? "View all" : undefined}
                                onAction={() => navigate("quotes")}
                            />
                            <div className="section-summary">
                                <span className="count-badge">{populated ? "2" : "0"}</span>
                                <span>{populated ? "quotes totalling $5,090.00" : "quotes awaiting response"}</span>
                            </div>
                            {populated ? (
                                <div className="quote-list">
                                    {quotes.map((quote) => (
                                        <button
                                            className="quote-item"
                                            key={quote.reference}
                                            onClick={() => navigate("quotes")}
                                        >
                                            <span className="list-icon tone-blue">
                                                <Icon name="document" size={20} />
                                            </span>
                                            <span>
                                                <strong>{quote.customer}</strong>
                                                <small>
                                                    {quote.reference} · Sent {quote.age}
                                                </small>
                                            </span>
                                            <b>{quote.amount}</b>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <EmptyMessage
                                    icon="quote"
                                    title="No quotes waiting"
                                    body="Sent quotes will appear here."
                                />
                            )}
                        </Card>

                        <section aria-labelledby="invoices-title">
                            <div className="section-header standalone-header">
                                <h2 id="invoices-title">Invoices</h2>
                                <button className="text-button" onClick={() => notify("All invoices opened")}>
                                    View all
                                    <Icon name="chevron" size={16} />
                                </button>
                            </div>
                            <div className="invoice-grid">
                                <button className="invoice-card" onClick={() => notify("Sent invoices opened")}>
                                    <span className="invoice-icon tone-blue">
                                        <Icon name="invoice" size={18} />
                                    </span>
                                    <span>Sent</span>
                                    <strong>{populated ? "7" : "0"}</strong>
                                    <small>{populated ? "$8,460" : "$0"}</small>
                                </button>
                                <button className="invoice-card" onClick={() => notify("Unpaid invoices opened")}>
                                    <span className="invoice-icon tone-amber">
                                        <Icon name="clock" size={18} />
                                    </span>
                                    <span>Unpaid</span>
                                    <strong>{populated ? "4" : "0"}</strong>
                                    <small>{populated ? "$4,820" : "$0"}</small>
                                </button>
                                <button
                                    className="invoice-card overdue"
                                    onClick={() => notify("Overdue invoices opened")}
                                >
                                    <span className="invoice-icon tone-red">
                                        <Icon name="warning" size={18} />
                                    </span>
                                    <span>Overdue</span>
                                    <strong>{populated ? "2" : "0"}</strong>
                                    <small>{populated ? "$1,360" : "$0"}</small>
                                </button>
                            </div>
                        </section>

                        <Card className="activity-card">
                            <SectionHeader
                                title="Recently updated"
                                action={populated ? "View all" : undefined}
                                onAction={() => notify("Recent activity opened")}
                            />
                            {populated ? (
                                <div className="activity-list">
                                    {activities.map((activity) => (
                                        <button
                                            className="activity-item"
                                            key={activity.title}
                                            onClick={() => notify(`${activity.title} opened`)}
                                        >
                                            <span className={`list-icon tone-${activity.tone}`}>
                                                <Icon name={activity.icon} size={20} />
                                            </span>
                                            <span>
                                                <strong>{activity.title}</strong>
                                                <small>{activity.detail}</small>
                                            </span>
                                            <time>{activity.time}</time>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <EmptyMessage
                                    icon="clock"
                                    title="No recent activity"
                                    body="Updates to jobs and customers will appear here."
                                />
                            )}
                        </Card>
                    </div>
                )}

                <div className="bottom-spacer" />
                {toast && (
                    <div className="toast" role="status">
                        <Icon name="check" size={18} />
                        {toast}
                    </div>
                )}
            </main>

            <nav className="bottom-nav" aria-label="Main navigation">
                {(
                    [
                        ["Dashboard", "dashboard", "dashboard"],
                        ["Jobs", "jobs", "jobs"],
                        ["Quotes", "quote", "quotes"],
                        ["Customers", "customers", "customers"],
                        ["Calendar", "calendar", "calendar"],
                        ["Settings", "more", "settings"],
                    ] as [string, IconName, MobilePage][]
                ).map(([label, icon, target]) => (
                    <button
                        key={label}
                        className={activeTab === label ? "active" : ""}
                        onClick={() => {
                            setActiveTab(label);
                            navigate(target);
                        }}
                    >
                        <Icon name={icon} size={22} />
                        <span>{label}</span>
                    </button>
                ))}
            </nav>
        </div>
    );
}

export default Dashboard;

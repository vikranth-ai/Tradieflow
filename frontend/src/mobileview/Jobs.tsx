import { useEffect, useMemo, useState, type ReactNode } from "react";
import "./Jobs.css";
import { useNavigate, type MobilePage } from "./navigation";

type JobStatus = "New" | "Scheduled" | "In Progress" | "Completed" | "Cancelled";
type Screen = "list" | "create" | "details" | "edit";
type IconName =
    | "arrow"
    | "calendar"
    | "call"
    | "check"
    | "chevron"
    | "close"
    | "customer"
    | "customers"
    | "dashboard"
    | "document"
    | "invoice"
    | "jobs"
    | "location"
    | "more"
    | "plus"
    | "quote"
    | "search"
    | "settings";

type Customer = {
    id: number;
    name: string;
    mobile: string;
    address: string;
    suburb: string;
};

type Job = {
    id: number;
    title: string;
    customerId: number;
    description: string;
    address: string;
    suburb: string;
    cost: string;
    startDate: string;
    completionDate: string;
    status: JobStatus;
    history: { status: JobStatus; date: string; detail: string }[];
};

const customers: Customer[] = [
    {
        id: 1,
        name: "David Smith",
        mobile: "+61 412 563 890",
        address: "24 Ocean Drive, Port Macquarie NSW 2444",
        suburb: "Port Macquarie",
    },
    {
        id: 2,
        name: "Sarah Nguyen",
        mobile: "+61 423 118 742",
        address: "7 Lighthouse Road, Port Macquarie NSW 2444",
        suburb: "Port Macquarie",
    },
    {
        id: 3,
        name: "Mark Thompson",
        mobile: "+61 418 906 331",
        address: "112 High Street, Wauchope NSW 2446",
        suburb: "Wauchope",
    },
];

const seedJobs: Job[] = [
    {
        id: 1,
        title: "Electrical connection repair",
        customerId: 1,
        description:
            "Inspect and repair the loose electrical connection in the kitchen. Test the circuit and replace damaged fittings if required.",
        address: "24 Ocean Drive, Port Macquarie NSW 2444",
        suburb: "Port Macquarie",
        cost: "840.00",
        startDate: "20/05/2025",
        completionDate: "20/05/2025",
        status: "Scheduled",
        history: [
            { status: "Scheduled", date: "18/05/2025 · 3:42 pm", detail: "Scheduled for 20/05/2025" },
            { status: "New", date: "17/05/2025 · 9:16 am", detail: "Job created by John Davidson" },
        ],
    },
    {
        id: 2,
        title: "Bathroom tap replacement",
        customerId: 2,
        description: "Replace leaking mixer tap and inspect supply hoses.",
        address: "7 Lighthouse Road, Port Macquarie NSW 2444",
        suburb: "Port Macquarie",
        cost: "460.00",
        startDate: "20/05/2025",
        completionDate: "21/05/2025",
        status: "In Progress",
        history: [
            { status: "In Progress", date: "20/05/2025 · 8:18 am", detail: "Work started" },
            { status: "Scheduled", date: "17/05/2025 · 1:30 pm", detail: "Scheduled for 20/05/2025" },
        ],
    },
    {
        id: 3,
        title: "Deck board repairs",
        customerId: 3,
        description: "Replace six damaged boards and reseal repaired section.",
        address: "112 High Street, Wauchope NSW 2446",
        suburb: "Wauchope",
        cost: "1,650.00",
        startDate: "24/05/2025",
        completionDate: "26/05/2025",
        status: "New",
        history: [{ status: "New", date: "19/05/2025 · 10:02 am", detail: "Job created" }],
    },
    {
        id: 4,
        title: "Switchboard safety upgrade",
        customerId: 1,
        description: "Install safety switches and label all circuits.",
        address: "24 Ocean Drive, Port Macquarie NSW 2444",
        suburb: "Port Macquarie",
        cost: "2,380.00",
        startDate: "14/05/2025",
        completionDate: "15/05/2025",
        status: "Completed",
        history: [{ status: "Completed", date: "15/05/2025 · 4:45 pm", detail: "Job completed" }],
    },
    {
        id: 5,
        title: "Garden lighting installation",
        customerId: 2,
        description: "Install four low-voltage garden lights.",
        address: "7 Lighthouse Road, Port Macquarie NSW 2444",
        suburb: "Port Macquarie",
        cost: "720.00",
        startDate: "10/05/2025",
        completionDate: "10/05/2025",
        status: "Cancelled",
        history: [
            { status: "Cancelled", date: "09/05/2025 · 2:10 pm", detail: "Cancelled by customer" },
        ],
    },
];

const statuses: JobStatus[] = ["New", "Scheduled", "In Progress", "Completed", "Cancelled"];
const emptyForm = {
    customerId: 0,
    title: "",
    description: "",
    address: "",
    cost: "",
    startDate: "",
    completionDate: "",
    status: "New" as JobStatus,
};

function Icon({ name, size = 21 }: { name: IconName; size?: number }) {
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
        arrow: <path d="m15 18-6-6 6-6" />,
        calendar: (
            <>
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M16 3v4M8 3v4M3 10h18" />
            </>
        ),
        call: (
            <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7A2 2 0 0 1 22 16.9z" />
        ),
        check: <path d="m5 12 4 4L19 6" />,
        chevron: <path d="m9 18 6-6-6-6" />,
        close: <path d="m6 6 12 12M18 6 6 18" />,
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
                <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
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
                <path d="M9 7h6M9 11h6" />
            </>
        ),
        jobs: (
            <>
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
            </>
        ),
        location: (
            <>
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" />
                <circle cx="12" cy="10" r="2.5" />
            </>
        ),
        more: (
            <>
                <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
                <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
                <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
            </>
        ),
        plus: <path d="M12 5v14M5 12h14" />,
        quote: (
            <>
                <path d="M4 5h16v12H8l-4 4z" />
                <path d="M8 9h8M8 13h5" />
            </>
        ),
        search: <path d="m21 21-4.4-4.4M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z" />,
        settings: (
            <>
                <circle cx="12" cy="12" r="3" />
                <path d="M19 15a2 2 0 0 0 .4 2l-2.5 2.5a2 2 0 0 0-2-.4 2 2 0 0 0-1.2 1.8h-3.5A2 2 0 0 0 9 19.1a2 2 0 0 0-2 .4L4.5 17a2 2 0 0 0 .4-2A2 2 0 0 0 3 13.8v-3.5A2 2 0 0 0 4.9 9a2 2 0 0 0-.4-2L7 4.5a2 2 0 0 0 2 .4A2 2 0 0 0 10.2 3h3.5A2 2 0 0 0 15 4.9a2 2 0 0 0 2-.4L19.5 7a2 2 0 0 0-.4 2 2 2 0 0 0 1.9 1.2v3.5A2 2 0 0 0 19 15z" />
            </>
        ),
    };
    return <svg {...common}>{paths[name]}</svg>;
}

function StatusChip({ status }: { status: JobStatus }) {
    return (
        <span className={`job-status status-${status.toLowerCase().replace(" ", "-")}`}>
            <i />
            {status}
        </span>
    );
}

function Button({
    children,
    variant = "primary",
    loading,
    onClick,
}: {
    children: ReactNode;
    variant?: "primary" | "secondary" | "danger" | "text";
    loading?: boolean;
    onClick?: () => void;
}) {
    return (
        <button className={`job-button job-button-${variant}`} onClick={onClick} disabled={loading}>
            {loading ? <span className="job-spinner" /> : children}
        </button>
    );
}

function Search({ value, onChange }: { value: string; onChange: (value: string) => void }) {
    return (
        <label className="job-search">
            <Icon name="search" />
            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder="Job title, customer or suburb"
            />
            {value && (
                <button onClick={() => onChange("")} aria-label="Clear search">
                    <Icon name="close" size={17} />
                </button>
            )}
        </label>
    );
}

function BottomNav() {
    const navigate = useNavigate();
    return (
        <nav className="jobs-bottom-nav" aria-label="Main navigation">
            {(
                [
                    ["Dashboard", "dashboard", "dashboard"],
                    ["Jobs", "jobs", "jobs"],
                    ["Quotes", "quote", "quotes"],
                    ["Invoices", "invoice", "invoices"],
                    ["Customers", "customers", "customers"],
                    ["Settings", "more", "settings"],
                ] as [string, IconName, MobilePage][]
            ).map(([label, icon, target]) => (
                <button
                    className={label === "Jobs" ? "active" : ""}
                    key={label}
                    onClick={() => navigate(target)}
                >
                    <Icon name={icon} />
                    <span>{label}</span>
                </button>
            ))}
        </nav>
    );
}

function JobCard({ job, customer, onOpen }: { job: Job; customer: Customer; onOpen: () => void }) {
    return (
        <button className="job-card" onClick={onOpen}>
            <div className="job-card-top">
                <span className="job-card-icon">
                    <Icon name="jobs" />
                </span>
                <span>
                    <strong>{job.title}</strong>
                    <small>
                        {customer.name} · {job.suburb}
                    </small>
                </span>
                <Icon name="chevron" size={18} />
            </div>
            <div className="job-card-bottom">
                <span>
                    <Icon name="calendar" size={15} />
                    {job.startDate}
                </span>
                <strong>${job.cost}</strong>
                <StatusChip status={job.status} />
            </div>
        </button>
    );
}

function ListSkeleton() {
    return (
        <div className="jobs-skeleton">
            {[1, 2, 3, 4].map((item) => (
                <div key={item}>
                    <i />
                    <span>
                        <b />
                        <b />
                    </span>
                    <i />
                </div>
            ))}
        </div>
    );
}

function JobList({
    jobs,
    loading,
    onCreate,
    onOpen,
}: {
    jobs: Job[];
    loading: boolean;
    onCreate: () => void;
    onOpen: (job: Job) => void;
}) {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<"All" | JobStatus>("All");
    const [dateFilter, setDateFilter] = useState("All dates");
    const [dateSheet, setDateSheet] = useState(false);
    const filtered = jobs.filter((job) => {
        const customer = customers.find((item) => item.id === job.customerId)!;
        const matchesSearch = `${job.title} ${customer.name} ${job.suburb}`
            .toLowerCase()
            .includes(search.toLowerCase());
        const day = Number(job.startDate.slice(0, 2));
        const matchesDate =
            dateFilter === "All dates" ||
            (dateFilter === "Today" && job.startDate === "20/05/2025") ||
            (dateFilter === "This week" && day >= 20 && day <= 26) ||
            (dateFilter === "This month" && job.startDate.endsWith("/05/2025")) ||
            dateFilter === "Custom range";
        return matchesSearch && matchesDate && (status === "All" || job.status === status);
    });
    const count = (item: "All" | JobStatus) =>
        item === "All" ? jobs.length : jobs.filter((job) => job.status === item).length;

    return (
        <div className="jobs-list-screen">
            <header className="jobs-header">
                <div>
                    <h1>Jobs</h1>
                    <span>
                        {jobs.filter((job) => job.status !== "Completed" && job.status !== "Cancelled").length}{" "}
                        open jobs
                    </span>
                </div>
                <div className="jobs-header-actions">
                    <button onClick={() => navigate("calendar")} aria-label="Open calendar">
                        <Icon name="calendar" size={22} />
                    </button>
                    <button onClick={onCreate} aria-label="Create job">
                        <Icon name="plus" size={24} />
                    </button>
                </div>
            </header>
            <section className="jobs-list-toolbar">
                <Search value={search} onChange={setSearch} />
                <div className="job-filter-row">
                    {(["All", ...statuses] as ("All" | JobStatus)[]).map((item) => (
                        <button
                            className={status === item ? "active" : ""}
                            onClick={() => setStatus(item)}
                            key={item}
                        >
                            {item} <span>{count(item)}</span>
                        </button>
                    ))}
                </div>
                <button className="date-filter" onClick={() => setDateSheet(true)}>
                    <Icon name="calendar" size={18} />
                    {dateFilter}
                    <Icon name="chevron" size={16} />
                </button>
            </section>
            <main className="jobs-list-content">
                {loading ? (
                    <ListSkeleton />
                ) : filtered.length ? (
                    filtered.map((job) => (
                        <JobCard
                            key={job.id}
                            job={job}
                            customer={customers.find((item) => item.id === job.customerId)!}
                            onOpen={() => onOpen(job)}
                        />
                    ))
                ) : (
                    <div className="jobs-empty">
                        <span>
                            <Icon name={search || status !== "All" ? "search" : "jobs"} size={30} />
                        </span>
                        <h2>{search || status !== "All" ? "No jobs found" : "No jobs yet"}</h2>
                        <p>
                            {search || status !== "All"
                                ? "Try changing your search or filters."
                                : "Create your first job and keep every detail in one place."}
                        </p>
                        {!search && status === "All" && (
                            <Button onClick={onCreate}>
                                <Icon name="plus" size={18} /> Create your first job
                            </Button>
                        )}
                    </div>
                )}
            </main>
            <button className="job-fab" onClick={onCreate}>
                <Icon name="plus" size={20} />
                New job
            </button>
            <BottomNav />
            {dateSheet && (
                <div className="job-overlay" onMouseDown={() => setDateSheet(false)}>
                    <section
                        className="job-sheet date-sheet"
                        onMouseDown={(event) => event.stopPropagation()}
                    >
                        <i className="sheet-handle" />
                        <h2>Filter jobs by date</h2>
                        <p>Show jobs scheduled within a date range.</p>
                        {["Today", "This week", "This month", "Custom range", "All dates"].map((item) => (
                            <button
                                className={dateFilter === item ? "selected" : ""}
                                onClick={() => {
                                    setDateFilter(item);
                                    setDateSheet(false);
                                }}
                                key={item}
                            >
                                <span>{item}</span>
                                <i>{dateFilter === item && <Icon name="check" size={16} />}</i>
                            </button>
                        ))}
                    </section>
                </div>
            )}
        </div>
    );
}

function Field({
    label,
    value,
    onChange,
    placeholder,
    error,
    multiline,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    error?: string;
    multiline?: boolean;
}) {
    return (
        <label className={`job-field ${error ? "has-error" : ""}`}>
            <span>{label}</span>
            {multiline ? (
                <textarea
                    rows={4}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={placeholder}
                />
            ) : (
                <input
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={placeholder}
                />
            )}
            {error && <small>{error}</small>}
        </label>
    );
}

function JobForm({
    mode,
    initial,
    onBack,
    onSave,
}: {
    mode: "create" | "edit";
    initial: typeof emptyForm;
    onBack: () => void;
    onSave: (data: typeof emptyForm) => void;
}) {
    const [data, setData] = useState(initial);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const [picker, setPicker] = useState(false);
    const selectedCustomer = customers.find((customer) => customer.id === data.customerId);
    const update = (key: keyof typeof data) => (value: string) => setData({ ...data, [key]: value });
    const errors = {
        customer: submitted && !data.customerId ? "Select a customer" : "",
        title: submitted && !data.title.trim() ? "Job title is required" : "",
        address: submitted && !data.address.trim() ? "Job address is required" : "",
        cost: submitted && !/^\d[\d,]*(\.\d{1,2})?$/.test(data.cost) ? "Enter a valid amount" : "",
        startDate: submitted && !/^\d{2}\/\d{2}\/\d{4}$/.test(data.startDate) ? "Use DD/MM/YYYY" : "",
        completionDate:
            submitted && !/^\d{2}\/\d{2}\/\d{4}$/.test(data.completionDate) ? "Use DD/MM/YYYY" : "",
    };
    const submit = () => {
        setSubmitted(true);
        const valid =
            data.customerId &&
            data.title.trim() &&
            data.address.trim() &&
            /^\d[\d,]*(\.\d{1,2})?$/.test(data.cost) &&
            /^\d{2}\/\d{2}\/\d{4}$/.test(data.startDate) &&
            /^\d{2}\/\d{2}\/\d{4}$/.test(data.completionDate);
        if (!valid) return;
        setLoading(true);
        window.setTimeout(() => {
            setLoading(false);
            onSave(data);
        }, 800);
    };
    return (
        <div className="job-form-screen">
            <header className="job-subheader">
                <button onClick={onBack} aria-label="Go back">
                    <Icon name="arrow" />
                </button>
                <div>
                    <h1>{mode === "create" ? "Create job" : "Edit job"}</h1>
                    <span>{mode === "create" ? "Add the work details" : "Update job details"}</span>
                </div>
            </header>
            <main className="job-form-content">
                <section>
                    <h2>Customer</h2>
                    <label className={`job-field ${errors.customer ? "has-error" : ""}`}>
                        <span>Customer</span>
                        <button className="customer-selector" onClick={() => setPicker(true)}>
                            {selectedCustomer ? (
                                <>
                                    <span className="picker-avatar">
                                        {selectedCustomer.name
                                            .split(" ")
                                            .map((part) => part[0])
                                            .join("")}
                                    </span>
                                    <span>
                                        <strong>{selectedCustomer.name}</strong>
                                        <small>{selectedCustomer.suburb}</small>
                                    </span>
                                </>
                            ) : (
                                <>
                                    <Icon name="customer" />
                                    <span>Select a customer</span>
                                </>
                            )}
                            <Icon name="chevron" size={18} />
                        </button>
                        {errors.customer && <small>{errors.customer}</small>}
                    </label>
                </section>
                <section>
                    <h2>Job details</h2>
                    <Field
                        label="Job title"
                        value={data.title}
                        onChange={update("title")}
                        placeholder="e.g. Electrical connection repair"
                        error={errors.title || undefined}
                    />
                    <Field
                        label="Description"
                        value={data.description}
                        onChange={update("description")}
                        placeholder="Describe the work to be completed…"
                        multiline
                    />
                    <div className="job-address-heading">
                        <span>Job address</span>
                        <button
                            onClick={() => {
                                if (selectedCustomer) setData({ ...data, address: selectedCustomer.address });
                            }}
                        >
                            Use customer’s address
                        </button>
                    </div>
                    <Field
                        label=""
                        value={data.address}
                        onChange={update("address")}
                        placeholder="Street, suburb, state and postcode"
                        error={errors.address || undefined}
                    />
                    <label className={`job-field cost-field ${errors.cost ? "has-error" : ""}`}>
                        <span>Estimated cost</span>
                        <span className="cost-input">
                            <b>AUD $</b>
                            <input
                                value={data.cost}
                                onChange={(event) => update("cost")(event.target.value)}
                                inputMode="decimal"
                                placeholder="0.00"
                            />
                        </span>
                        {errors.cost && <small>{errors.cost}</small>}
                    </label>
                </section>
                <section>
                    <h2>Schedule</h2>
                    <div className="job-date-grid">
                        <label className={`job-field ${errors.startDate ? "has-error" : ""}`}>
                            <span>Start date</span>
                            <span className="date-input">
                                <input
                                    value={data.startDate}
                                    onChange={(event) => update("startDate")(event.target.value)}
                                    placeholder="DD/MM/YYYY"
                                />
                                <Icon name="calendar" size={18} />
                            </span>
                            {errors.startDate && <small>{errors.startDate}</small>}
                        </label>
                        <label className={`job-field ${errors.completionDate ? "has-error" : ""}`}>
                            <span>Expected completion</span>
                            <span className="date-input">
                                <input
                                    value={data.completionDate}
                                    onChange={(event) => update("completionDate")(event.target.value)}
                                    placeholder="DD/MM/YYYY"
                                />
                                <Icon name="calendar" size={18} />
                            </span>
                            {errors.completionDate && <small>{errors.completionDate}</small>}
                        </label>
                    </div>
                    <label className="job-field">
                        <span>Status</span>
                        <span className="job-select">
                            <select
                                value={data.status}
                                onChange={(event) => setData({ ...data, status: event.target.value as JobStatus })}
                            >
                                {statuses.map((status) => (
                                    <option value={status} key={status}>
                                        {status}
                                    </option>
                                ))}
                            </select>
                            <Icon name="chevron" size={17} />
                        </span>
                    </label>
                </section>
                <div className="job-form-actions">
                    <Button loading={loading} onClick={submit}>
                        {mode === "create" ? "Save job" : "Save changes"}
                    </Button>
                    <Button variant="text" onClick={onBack}>
                        Cancel
                    </Button>
                </div>
            </main>
            {picker && (
                <CustomerPicker
                    selectedId={data.customerId}
                    onClose={() => setPicker(false)}
                    onSelect={(customer) => {
                        setData({
                            ...data,
                            customerId: customer.id,
                            address: data.address || customer.address,
                        });
                        setPicker(false);
                    }}
                />
            )}
        </div>
    );
}

function CustomerPicker({
    selectedId,
    onClose,
    onSelect,
}: {
    selectedId: number;
    onClose: () => void;
    onSelect: (customer: Customer) => void;
}) {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const filtered = customers.filter((customer) =>
        `${customer.name} ${customer.mobile} ${customer.suburb}`
            .toLowerCase()
            .includes(search.toLowerCase()),
    );
    return (
        <div className="job-overlay" onMouseDown={onClose}>
            <section
                className="job-sheet customer-picker-sheet"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <i className="sheet-handle" />
                <div className="sheet-heading">
                    <div>
                        <h2>Select customer</h2>
                        <p>Choose who this job is for</p>
                    </div>
                    <button onClick={onClose} aria-label="Close">
                        <Icon name="close" />
                    </button>
                </div>
                <Search value={search} onChange={setSearch} />
                <div className="job-customer-list">
                    {!search && <h3>Recent customers</h3>}
                    {filtered.map((customer) => (
                        <button onClick={() => onSelect(customer)} key={customer.id}>
                            <span className="picker-avatar">
                                {customer.name
                                    .split(" ")
                                    .map((part) => part[0])
                                    .join("")}
                            </span>
                            <span>
                                <strong>{customer.name}</strong>
                                <small>
                                    {customer.suburb} · {customer.mobile}
                                </small>
                            </span>
                            <i>{selectedId === customer.id && <Icon name="check" size={16} />}</i>
                        </button>
                    ))}
                    <button className="add-customer-row" onClick={() => navigate("customers")}>
                        <span>
                            <Icon name="plus" />
                        </span>
                        <strong>Add new customer</strong>
                        <Icon name="chevron" size={18} />
                    </button>
                </div>
            </section>
        </div>
    );
}

function DetailSkeleton() {
    return (
        <div className="job-detail-skeleton">
            <i />
            <i />
            <div>
                <i />
                <i />
            </div>
            <i className="large" />
            <i className="large" />
        </div>
    );
}

function JobDetails({
    job,
    loading,
    onBack,
    onEdit,
    onStatus,
}: {
    job: Job;
    loading: boolean;
    onBack: () => void;
    onEdit: () => void;
    onStatus: (preset?: JobStatus) => void;
}) {
    const navigate = useNavigate();
    const [menu, setMenu] = useState(false);
    const customer = customers.find((item) => item.id === job.customerId)!;
    return (
        <div className="job-details-screen">
            <header className="job-detail-topbar">
                <button onClick={onBack} aria-label="Go back">
                    <Icon name="arrow" />
                </button>
                <span>Job details</span>
                <button onClick={() => setMenu(!menu)} aria-label="More actions">
                    <Icon name="more" />
                </button>
                {menu && (
                    <div className="job-menu">
                        <button onClick={onEdit}>Edit job</button>
                        <button onClick={() => onStatus("Cancelled")}>Cancel job</button>
                    </div>
                )}
            </header>
            {loading ? (
                <DetailSkeleton />
            ) : (
                <main className="job-detail-content">
                    <section className="job-detail-hero">
                        <StatusChip status={job.status} />
                        <h1>{job.title}</h1>
                        <span>Job #{String(job.id).padStart(4, "0")}</span>
                        <Button variant="secondary" onClick={() => onStatus()}>
                            Change status <Icon name="chevron" size={17} />
                        </Button>
                    </section>
                    <section className="job-detail-card customer-detail-card">
                        <div className="detail-card-heading">
                            <h2>Customer</h2>
                            <button onClick={() => navigate("customers")}>View profile</button>
                        </div>
                        <div className="detail-customer">
                            <span className="picker-avatar">
                                {customer.name
                                    .split(" ")
                                    .map((part) => part[0])
                                    .join("")}
                            </span>
                            <span>
                                <strong>{customer.name}</strong>
                                <small>{customer.mobile}</small>
                            </span>
                        </div>
                        <div className="detail-contact-actions">
                            <button onClick={() => window.location.assign(`tel:${customer.mobile}`)}>
                                <Icon name="call" /> Call
                            </button>
                            <button onClick={() => navigate("quotes")}>
                                <Icon name="location" /> Navigate
                            </button>
                        </div>
                    </section>
                    <section className="job-detail-card">
                        <div className="detail-card-heading">
                            <h2>Job information</h2>
                            <button onClick={onEdit}>Edit</button>
                        </div>
                        <p className="job-description">{job.description}</p>
                        <div className="job-info-row">
                            <Icon name="location" />
                            <span>
                                <small>Job address</small>
                                <strong>{job.address}</strong>
                            </span>
                        </div>
                        <div className="job-info-grid">
                            <span>
                                <small>Estimated cost</small>
                                <strong>${job.cost} AUD</strong>
                            </span>
                            <span>
                                <small>Start date</small>
                                <strong>{job.startDate}</strong>
                            </span>
                            <span>
                                <small>Expected completion</small>
                                <strong>{job.completionDate}</strong>
                            </span>
                        </div>
                    </section>
                    <section className="linked-section">
                        <h2>Linked items</h2>
                        <div className="linked-grid">
                            <button>
                                <span>
                                    <Icon name="quote" />
                                </span>
                                <strong>Quotation</strong>
                                <small>Not created</small>
                                <b>Create quote</b>
                            </button>
                            <button>
                                <span>
                                    <Icon name="calendar" />
                                </span>
                                <strong>Schedule</strong>
                                <small>{job.status === "Scheduled" ? job.startDate : "Not scheduled"}</small>
                                <b>Schedule job</b>
                            </button>
                            <button onClick={() => navigate("invoices")}>
                                <span>
                                    <Icon name="invoice" />
                                </span>
                                <strong>Invoice</strong>
                                <small>Not created</small>
                                <b>Create invoice</b>
                            </button>
                        </div>
                    </section>
                    <section className="job-detail-card timeline-card">
                        <h2>Status history</h2>
                        <div className="status-timeline">
                            {job.history.map((item, index) => (
                                <div key={`${item.date}-${item.status}`}>
                                    <span
                                        className={`timeline-dot status-${item.status.toLowerCase().replace(" ", "-")}`}
                                    />
                                    <span>
                                        <strong>{item.status}</strong>
                                        <small>{item.detail}</small>
                                        <time>{item.date}</time>
                                    </span>
                                    {index < job.history.length - 1 && <i />}
                                </div>
                            ))}
                        </div>
                    </section>
                </main>
            )}
        </div>
    );
}

function StatusSheet({
    current,
    preset,
    onClose,
    onConfirm,
}: {
    current: JobStatus;
    preset?: JobStatus;
    onClose: () => void;
    onConfirm: (status: JobStatus, reason?: string) => void;
}) {
    const [selected, setSelected] = useState<JobStatus>(preset || current);
    const [reason, setReason] = useState("");
    return (
        <div className="job-overlay" onMouseDown={onClose}>
            <section className="job-sheet status-sheet" onMouseDown={(event) => event.stopPropagation()}>
                <i className="sheet-handle" />
                <div className="sheet-heading">
                    <div>
                        <h2>Change job status</h2>
                        <p>Current status: {current}</p>
                    </div>
                    <button onClick={onClose} aria-label="Close">
                        <Icon name="close" />
                    </button>
                </div>
                <div className="status-options">
                    {statuses.map((status) => (
                        <button
                            className={selected === status ? "selected" : ""}
                            onClick={() => setSelected(status)}
                            key={status}
                        >
                            <StatusChip status={status} />
                            {status === current && <small>Current</small>}
                            <i>{selected === status && <Icon name="check" size={16} />}</i>
                        </button>
                    ))}
                </div>
                {selected === "Completed" && (
                    <div className="status-hint">
                        <Icon name="invoice" />
                        <span>
                            <strong>Mark as Completed</strong>
                            <small>Next: generate an invoice</small>
                        </span>
                    </div>
                )}
                {selected === "Cancelled" && (
                    <label className="cancel-reason">
                        <span>
                            Cancellation reason <small>Optional</small>
                        </span>
                        <textarea
                            rows={3}
                            value={reason}
                            onChange={(event) => setReason(event.target.value)}
                            placeholder="Why was this job cancelled?"
                        />
                    </label>
                )}
                <Button
                    variant={selected === "Cancelled" ? "danger" : "primary"}
                    onClick={() => onConfirm(selected, reason)}
                >
                    {selected === "Completed"
                        ? "Mark as Completed"
                        : selected === "Cancelled"
                            ? "Cancel job"
                            : `Mark as ${selected}`}
                </Button>
            </section>
        </div>
    );
}

function Jobs() {
    const [jobs, setJobs] = useState(seedJobs);
    const [screen, setScreen] = useState<Screen>("list");
    const [selectedId, setSelectedId] = useState(1);
    const [loading, setLoading] = useState(true);
    const [statusSheet, setStatusSheet] = useState<{ open: boolean; preset?: JobStatus }>({
        open: false,
    });
    const [toast, setToast] = useState("");
    const selected = useMemo(
        () => jobs.find((job) => job.id === selectedId) || jobs[0],
        [jobs, selectedId],
    );

    useEffect(() => {
        const timer = window.setTimeout(() => setLoading(false), 750);
        return () => window.clearTimeout(timer);
    }, []);
    useEffect(() => {
        if (!toast) return;
        const timer = window.setTimeout(() => setToast(""), 3200);
        return () => window.clearTimeout(timer);
    }, [toast]);

    const open = (job: Job) => {
        setSelectedId(job.id);
        setScreen("details");
        setLoading(true);
        window.setTimeout(() => setLoading(false), 650);
    };
    const saveNew = (data: typeof emptyForm) => {
        const customer = customers.find((item) => item.id === data.customerId)!;
        const job: Job = {
            ...data,
            id: Math.max(...jobs.map((item) => item.id)) + 1,
            suburb: customer.suburb,
            history: [
                {
                    status: data.status,
                    date: "20/05/2025 · 11:40 am",
                    detail: "Job created by John Davidson",
                },
            ],
        };
        setJobs([job, ...jobs]);
        setSelectedId(job.id);
        setScreen("details");
        setToast("Job created");
    };
    const saveEdit = (data: typeof emptyForm) => {
        const customer = customers.find((item) => item.id === data.customerId)!;
        setJobs(
            jobs.map((job) =>
                job.id === selected.id ? { ...job, ...data, suburb: customer.suburb } : job,
            ),
        );
        setScreen("details");
        setToast("Job changes saved");
    };
    const updateStatus = (status: JobStatus, reason?: string) => {
        setJobs(
            jobs.map((job) =>
                job.id === selected.id
                    ? {
                        ...job,
                        status,
                        history: [
                            {
                                status,
                                date: "20/05/2025 · 11:48 am",
                                detail: reason || `Job marked as ${status}`,
                            },
                            ...job.history,
                        ],
                    }
                    : job,
            ),
        );
        setStatusSheet({ open: false });
        setToast(`Job marked as ${status}`);
    };

    return (
        <div className="jobs-app">
            {screen === "list" ? (
                <JobList jobs={jobs} loading={loading} onCreate={() => setScreen("create")} onOpen={open} />
            ) : screen === "create" ? (
                <JobForm
                    mode="create"
                    initial={emptyForm}
                    onBack={() => setScreen("list")}
                    onSave={saveNew}
                />
            ) : screen === "edit" ? (
                <JobForm
                    mode="edit"
                    initial={{
                        customerId: selected.customerId,
                        title: selected.title,
                        description: selected.description,
                        address: selected.address,
                        cost: selected.cost,
                        startDate: selected.startDate,
                        completionDate: selected.completionDate,
                        status: selected.status,
                    }}
                    onBack={() => setScreen("details")}
                    onSave={saveEdit}
                />
            ) : (
                <JobDetails
                    job={selected}
                    loading={loading}
                    onBack={() => setScreen("list")}
                    onEdit={() => setScreen("edit")}
                    onStatus={(preset) => setStatusSheet({ open: true, preset })}
                />
            )}
            {statusSheet.open && (
                <StatusSheet
                    current={selected.status}
                    preset={statusSheet.preset}
                    onClose={() => setStatusSheet({ open: false })}
                    onConfirm={updateStatus}
                />
            )}
            {toast && (
                <div className="job-toast" role="status">
                    <span>
                        <Icon name="check" size={17} />
                    </span>
                    <strong>{toast}</strong>
                    <button onClick={() => setToast("")} aria-label="Dismiss">
                        <Icon name="close" size={17} />
                    </button>
                </div>
            )}
        </div>
    );
}

export default Jobs;

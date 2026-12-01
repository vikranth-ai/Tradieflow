import { useEffect, useMemo, useState, type ReactNode } from "react";
import "./Customers.css";
import { useNavigate, type MobilePage } from "./navigation";

type Screen = "list" | "add" | "profile" | "edit" | "archived";
type IconName =
    | "archive"
    | "arrow"
    | "calendar"
    | "call"
    | "check"
    | "chevron"
    | "close"
    | "customer"
    | "customers"
    | "dashboard"
    | "email"
    | "invoice"
    | "jobs"
    | "location"
    | "more"
    | "plus"
    | "quote"
    | "search"
    | "sms";

type Customer = {
    id: number;
    firstName: string;
    lastName: string;
    mobile: string;
    email: string;
    street: string;
    suburb: string;
    state: string;
    postcode: string;
    notes: string;
    openJobs: number;
    archived: boolean;
};

const seedCustomers: Customer[] = [
    {
        id: 1,
        firstName: "David",
        lastName: "Smith",
        mobile: "+61 412 563 890",
        email: "david.smith@example.com.au",
        street: "24 Ocean Drive",
        suburb: "Port Macquarie",
        state: "NSW",
        postcode: "2444",
        notes: "Prefers afternoon appointments. Gate access via side driveway.",
        openJobs: 2,
        archived: false,
    },
    {
        id: 2,
        firstName: "Sarah",
        lastName: "Nguyen",
        mobile: "+61 423 118 742",
        email: "sarah.nguyen@example.com.au",
        street: "7 Lighthouse Road",
        suburb: "Port Macquarie",
        state: "NSW",
        postcode: "2444",
        notes: "",
        openJobs: 1,
        archived: false,
    },
    {
        id: 3,
        firstName: "Mark",
        lastName: "Thompson",
        mobile: "+61 418 906 331",
        email: "mark@thompsonbuilding.com.au",
        street: "112 High Street",
        suburb: "Wauchope",
        state: "NSW",
        postcode: "2446",
        notes: "Builder. Send all quotes by email.",
        openJobs: 0,
        archived: false,
    },
    {
        id: 4,
        firstName: "Emily",
        lastName: "Wilson",
        mobile: "+61 407 226 518",
        email: "emily.wilson@example.com.au",
        street: "9 Camden Haven Road",
        suburb: "Laurieton",
        state: "NSW",
        postcode: "2443",
        notes: "",
        openJobs: 0,
        archived: false,
    },
    {
        id: 5,
        firstName: "Ben",
        lastName: "Carter",
        mobile: "+61 491 044 182",
        email: "ben.carter@example.com.au",
        street: "31 Kennedy Drive",
        suburb: "Port Macquarie",
        state: "NSW",
        postcode: "2444",
        notes: "",
        openJobs: 0,
        archived: true,
    },
];

const emptyCustomer = {
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    street: "",
    suburb: "",
    state: "",
    postcode: "",
    notes: "",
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
        archive: (
            <>
                <path d="M4 7h16v14H4zM3 3h18v4H3zM9 11h6" />
            </>
        ),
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
        email: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m4 7 8 6 8-6" />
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
        sms: (
            <>
                <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                <path d="M8 10h.01M12 10h.01M16 10h.01" />
            </>
        ),
    };
    return <svg {...common}>{paths[name]}</svg>;
}

function Avatar({ customer, large = false }: { customer: Customer; large?: boolean }) {
    return (
        <span className={`customer-avatar avatar-${customer.id % 4} ${large ? "large" : ""}`}>
            {customer.firstName[0]}
            {customer.lastName[0]}
        </span>
    );
}

function Button({
    children,
    variant = "primary",
    loading,
    onClick,
    type = "button",
}: {
    children: ReactNode;
    variant?: "primary" | "secondary" | "danger" | "text";
    loading?: boolean;
    onClick?: () => void;
    type?: "button" | "submit";
}) {
    return (
        <button
            className={`customer-button customer-button-${variant}`}
            onClick={onClick}
            type={type}
            disabled={loading}
        >
            {loading ? <span className="customer-spinner" aria-label="Saving" /> : children}
        </button>
    );
}

function SearchBar({
    value,
    onChange,
    placeholder = "Search customers",
}: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}) {
    return (
        <label className="customer-search">
            <Icon name="search" />
            <input
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                type="search"
            />
            {value && (
                <button onClick={() => onChange("")} type="button" aria-label="Clear search">
                    <Icon name="close" size={17} />
                </button>
            )}
        </label>
    );
}

function Segmented({
    active,
    onChange,
    activeCount,
    archivedCount,
}: {
    active: "active" | "archived";
    onChange: (value: "active" | "archived") => void;
    activeCount: number;
    archivedCount: number;
}) {
    return (
        <div className="customer-segmented" role="tablist">
            <button className={active === "active" ? "active" : ""} onClick={() => onChange("active")}>
                Active <span>{activeCount}</span>
            </button>
            <button
                className={active === "archived" ? "active" : ""}
                onClick={() => onChange("archived")}
            >
                Archived <span>{archivedCount}</span>
            </button>
        </div>
    );
}

function Field({
    label,
    value,
    onChange,
    error,
    placeholder,
    type = "text",
    optional,
    options,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    error?: string;
    placeholder?: string;
    type?: "text" | "email" | "tel";
    optional?: boolean;
    options?: string[];
}) {
    return (
        <label className={`customer-field ${error ? "has-error" : ""}`}>
            <span>
                {label} {optional && <small>Optional</small>}
            </span>
            {options ? (
                <span className="customer-select">
                    <select value={value} onChange={(event) => onChange(event.target.value)}>
                        <option value="">Select</option>
                        {options.map((option) => (
                            <option value={option} key={option}>
                                {option}
                            </option>
                        ))}
                    </select>
                    <Icon name="chevron" size={17} />
                </span>
            ) : (
                <input
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    placeholder={placeholder}
                    type={type}
                />
            )}
            {error && <small className="field-error">{error}</small>}
        </label>
    );
}

function SkeletonList() {
    return (
        <div className="customer-skeleton-list" aria-label="Loading customers">
            {[1, 2, 3, 4, 5].map((item) => (
                <div className="customer-skeleton-row" key={item}>
                    <i />
                    <span>
                        <b />
                        <b />
                    </span>
                </div>
            ))}
        </div>
    );
}

function CustomerRow({
    customer,
    archived,
    revealed,
    onReveal,
    onOpen,
    onArchive,
    onRestore,
}: {
    customer: Customer;
    archived?: boolean;
    revealed?: boolean;
    onReveal?: () => void;
    onOpen: () => void;
    onArchive?: () => void;
    onRestore?: () => void;
}) {
    return (
        <div
            className={`customer-row-wrap ${revealed ? "revealed" : ""} ${archived ? "archived" : ""}`}
        >
            {!archived && (
                <div className="swipe-actions">
                    <button onClick={() => window.location.assign(`tel:${customer.mobile}`)}>
                        <Icon name="call" />
                        Call
                    </button>
                    <button onClick={onArchive}>
                        <Icon name="archive" />
                        Archive
                    </button>
                </div>
            )}
            <div
                className="customer-row"
                onClick={onOpen}
                onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") onOpen();
                }}
                role="button"
                tabIndex={0}
            >
                <Avatar customer={customer} />
                <span className="customer-row-copy">
                    <strong>
                        {customer.firstName} {customer.lastName}
                    </strong>
                    <small>{customer.suburb}</small>
                    <small>{customer.mobile}</small>
                </span>
                {archived ? (
                    <button
                        className="restore-button"
                        onClick={(event) => {
                            event.stopPropagation();
                            onRestore?.();
                        }}
                    >
                        Restore
                    </button>
                ) : (
                    <span className="customer-row-end">
                        {customer.openJobs > 0 && (
                            <small>
                                {customer.openJobs} open {customer.openJobs === 1 ? "job" : "jobs"}
                            </small>
                        )}
                        <button
                            onClick={(event) => {
                                event.stopPropagation();
                                onReveal?.();
                            }}
                            aria-label={`Show actions for ${customer.firstName} ${customer.lastName}`}
                        >
                            <Icon name="chevron" size={18} />
                        </button>
                    </span>
                )}
            </div>
        </div>
    );
}

function BottomNav() {
    const navigate = useNavigate();
    return (
        <nav className="customers-bottom-nav" aria-label="Main navigation">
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
                    className={label === "Customers" ? "active" : ""}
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

function CustomerList({
    customers,
    mode,
    setMode,
    loading,
    onAdd,
    onOpen,
    onArchive,
    onRestore,
}: {
    customers: Customer[];
    mode: "active" | "archived";
    setMode: (mode: "active" | "archived") => void;
    loading: boolean;
    onAdd: () => void;
    onOpen: (customer: Customer) => void;
    onArchive: (customer: Customer) => void;
    onRestore: (customer: Customer) => void;
}) {
    const [search, setSearch] = useState("");
    const [revealed, setRevealed] = useState<number | null>(null);
    const available = customers.filter((customer) => customer.archived === (mode === "archived"));
    const filtered = available.filter((customer) =>
        [customer.firstName, customer.lastName, customer.mobile, customer.email, customer.suburb]
            .join(" ")
            .toLowerCase()
            .includes(search.toLowerCase()),
    );
    const grouped = filtered.reduce<Record<string, Customer[]>>((groups, customer) => {
        const letter = customer.lastName[0].toUpperCase();
        groups[letter] = [...(groups[letter] || []), customer];
        return groups;
    }, {});

    return (
        <div className="customers-screen">
            <header className="customers-list-header">
                <div>
                    <h1>Customers</h1>
                    <span>{customers.filter((customer) => !customer.archived).length} active customers</span>
                </div>
                <button onClick={onAdd} aria-label="Add customer">
                    <Icon name="plus" size={24} />
                </button>
            </header>
            <div className="customers-toolbar">
                <SearchBar value={search} onChange={setSearch} placeholder="Name, phone, email or suburb" />
                <Segmented
                    active={mode}
                    onChange={setMode}
                    activeCount={customers.filter((customer) => !customer.archived).length}
                    archivedCount={customers.filter((customer) => customer.archived).length}
                />
            </div>
            <main className="customers-list-content">
                {loading ? (
                    <SkeletonList />
                ) : filtered.length === 0 ? (
                    <div className="customer-empty">
                        <span>
                            <Icon name={search ? "search" : "customers"} size={30} />
                        </span>
                        <h2>{search ? "No customers found" : "No customers yet"}</h2>
                        <p>
                            {search
                                ? `Try a different name, phone, email or suburb.`
                                : "Add your first customer to start creating jobs and quotes."}
                        </p>
                        {!search && (
                            <Button onClick={onAdd}>
                                <Icon name="plus" size={18} /> Add your first customer
                            </Button>
                        )}
                    </div>
                ) : (
                    Object.keys(grouped)
                        .sort()
                        .map((letter) => (
                            <section className="customer-letter-group" key={letter}>
                                <h2>{letter}</h2>
                                <div>
                                    {grouped[letter].map((customer) => (
                                        <CustomerRow
                                            key={customer.id}
                                            customer={customer}
                                            archived={mode === "archived"}
                                            revealed={revealed === customer.id}
                                            onReveal={() => setRevealed(revealed === customer.id ? null : customer.id)}
                                            onOpen={() => onOpen(customer)}
                                            onArchive={() => onArchive(customer)}
                                            onRestore={() => onRestore(customer)}
                                        />
                                    ))}
                                </div>
                            </section>
                        ))
                )}
            </main>
            {mode === "active" && (
                <button className="customer-fab" onClick={onAdd}>
                    <Icon name="plus" size={20} />
                    New customer
                </button>
            )}
            <BottomNav />
        </div>
    );
}

function CustomerForm({
    mode,
    initial,
    onBack,
    onSave,
}: {
    mode: "add" | "edit";
    initial: typeof emptyCustomer;
    onBack: () => void;
    onSave: (data: typeof emptyCustomer) => void;
}) {
    const [data, setData] = useState(initial);
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);
    const update = (key: keyof typeof data) => (value: string) => setData({ ...data, [key]: value });
    const errors = {
        firstName: submitted && !data.firstName.trim() ? "Name is required" : "",
        lastName: submitted && !data.lastName.trim() ? "Name is required" : "",
        mobile:
            submitted && !/^\+61\s?4\d{2}\s?\d{3}\s?\d{3}$/.test(data.mobile)
                ? "Enter a valid mobile number"
                : "",
        email:
            submitted && data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)
                ? "Enter a valid email address"
                : "",
        street: submitted && !data.street.trim() ? "Street address is required" : "",
        suburb: submitted && !data.suburb.trim() ? "Suburb is required" : "",
        state: submitted && !data.state ? "Select a state" : "",
        postcode: submitted && !/^\d{4}$/.test(data.postcode) ? "Enter a 4-digit postcode" : "",
    };
    const submit = () => {
        setSubmitted(true);
        if (Object.values(errors).some(Boolean)) return;
        const valid =
            data.firstName &&
            data.lastName &&
            /^\+61\s?4\d{2}\s?\d{3}\s?\d{3}$/.test(data.mobile) &&
            (!data.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) &&
            data.street &&
            data.suburb &&
            data.state &&
            /^\d{4}$/.test(data.postcode);
        if (!valid) return;
        setLoading(true);
        window.setTimeout(() => {
            setLoading(false);
            onSave(data);
        }, 800);
    };
    return (
        <div className="customer-form-screen">
            <header className="customer-subheader">
                <button onClick={onBack} aria-label="Go back">
                    <Icon name="arrow" />
                </button>
                <div>
                    <h1>{mode === "add" ? "Add customer" : "Edit customer"}</h1>
                    <span>
                        {mode === "add" ? "Create a reusable customer record" : "Update customer details"}
                    </span>
                </div>
            </header>
            <main className="customer-form-content">
                <section>
                    <h2>Personal details</h2>
                    <div className="customer-form-grid">
                        <Field
                            label="First name"
                            value={data.firstName}
                            onChange={update("firstName")}
                            placeholder="e.g. David"
                            error={errors.firstName || undefined}
                        />
                        <Field
                            label="Last name"
                            value={data.lastName}
                            onChange={update("lastName")}
                            placeholder="e.g. Smith"
                            error={errors.lastName || undefined}
                        />
                    </div>
                    <Field
                        label="Mobile number"
                        value={data.mobile}
                        onChange={update("mobile")}
                        placeholder="+61 412 345 678"
                        type="tel"
                        error={errors.mobile || undefined}
                    />
                    <Field
                        label="Email"
                        value={data.email}
                        onChange={update("email")}
                        placeholder="david@example.com.au"
                        type="email"
                        optional
                        error={errors.email || undefined}
                    />
                </section>
                <section>
                    <h2>Job address</h2>
                    <Field
                        label="Street"
                        value={data.street}
                        onChange={update("street")}
                        placeholder="24 Ocean Drive"
                        error={errors.street || undefined}
                    />
                    <Field
                        label="Suburb"
                        value={data.suburb}
                        onChange={update("suburb")}
                        placeholder="Port Macquarie"
                        error={errors.suburb || undefined}
                    />
                    <div className="customer-form-grid address-grid">
                        <Field
                            label="State"
                            value={data.state}
                            onChange={update("state")}
                            options={["ACT", "NSW", "NT", "QLD", "SA", "TAS", "VIC", "WA"]}
                            error={errors.state || undefined}
                        />
                        <Field
                            label="Postcode"
                            value={data.postcode}
                            onChange={update("postcode")}
                            placeholder="2444"
                            error={errors.postcode || undefined}
                        />
                    </div>
                </section>
                <section>
                    <h2>
                        Notes <small>Optional</small>
                    </h2>
                    <label className="customer-field">
                        <textarea
                            rows={4}
                            value={data.notes}
                            onChange={(event) => update("notes")(event.target.value)}
                            placeholder="Access details, preferences or anything useful on site…"
                        />
                        <small className="notes-count">{data.notes.length}/500</small>
                    </label>
                </section>
                <div className="customer-form-actions">
                    <Button loading={loading} onClick={submit}>
                        {mode === "add" ? "Save customer" : "Save changes"}
                    </Button>
                    <Button variant="text" onClick={onBack}>
                        Cancel
                    </Button>
                </div>
            </main>
        </div>
    );
}

function DuplicateSheet({
    customer,
    onUse,
    onSaveAnyway,
    onClose,
}: {
    customer: Customer;
    onUse: () => void;
    onSaveAnyway: () => void;
    onClose: () => void;
}) {
    return (
        <div className="customer-overlay" onMouseDown={onClose}>
            <section
                className="customer-sheet duplicate-sheet"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <i className="sheet-handle" />
                <span className="sheet-icon">
                    <Icon name="customers" size={26} />
                </span>
                <h2>A similar customer already exists</h2>
                <p>Check this record before creating a duplicate.</p>
                <div className="duplicate-record">
                    <Avatar customer={customer} />
                    <span>
                        <strong>
                            {customer.firstName} {customer.lastName}
                        </strong>
                        <small>{customer.mobile}</small>
                        <small>
                            {customer.street}, {customer.suburb}
                        </small>
                    </span>
                </div>
                <Button onClick={onUse}>Use existing customer</Button>
                <Button variant="secondary" onClick={onSaveAnyway}>
                    Save anyway
                </Button>
            </section>
        </div>
    );
}

function ProfileSkeleton() {
    return (
        <div className="profile-skeleton" aria-label="Loading customer profile">
            <i className="profile-skeleton-avatar" />
            <i />
            <i />
            <div>
                <i />
                <i />
                <i />
            </div>
            <i className="profile-skeleton-card" />
            <i className="profile-skeleton-card" />
        </div>
    );
}

function CustomerProfile({
    customer,
    loading,
    onBack,
    onEdit,
    onArchive,
    onPicker,
}: {
    customer: Customer;
    loading: boolean;
    onBack: () => void;
    onEdit: () => void;
    onArchive: () => void;
    onPicker: (context: "job" | "quote") => void;
}) {
    const [menu, setMenu] = useState(false);
    const [history, setHistory] = useState("Jobs");
    return (
        <div className="customer-profile-screen">
            <header className="customer-subheader profile-topbar">
                <button onClick={onBack} aria-label="Go back">
                    <Icon name="arrow" />
                </button>
                <span>Customer profile</span>
                <button onClick={() => setMenu(!menu)} aria-label="More actions">
                    <Icon name="more" />
                </button>
                {menu && (
                    <div className="profile-menu">
                        <button onClick={onEdit}>Edit customer</button>
                        <button onClick={onArchive}>Archive customer</button>
                    </div>
                )}
            </header>
            {loading ? (
                <ProfileSkeleton />
            ) : (
                <main className="profile-content">
                    <section className="profile-hero">
                        <Avatar customer={customer} large />
                        <h1>
                            {customer.firstName} {customer.lastName}
                        </h1>
                        <span>Customer since 14/02/2024</span>
                        <div className="profile-contact-actions">
                            {[
                                ["Call", "call"],
                                ["SMS", "sms"],
                                ["Email", "email"],
                                ["Navigate", "location"],
                            ].map(([label, icon]) => (
                                <button key={label}>
                                    <span>
                                        <Icon name={icon as IconName} />
                                    </span>
                                    {label}
                                </button>
                            ))}
                        </div>
                    </section>
                    <section className="profile-card">
                        <div className="profile-card-heading">
                            <h2>Contact & address</h2>
                            <button onClick={onEdit}>Edit</button>
                        </div>
                        <div className="profile-detail">
                            <Icon name="call" />
                            <span>
                                <small>Mobile</small>
                                <strong>{customer.mobile}</strong>
                            </span>
                        </div>
                        <div className="profile-detail">
                            <Icon name="email" />
                            <span>
                                <small>Email</small>
                                <strong>{customer.email}</strong>
                            </span>
                        </div>
                        <div className="profile-detail">
                            <Icon name="location" />
                            <span>
                                <small>Job address</small>
                                <strong>
                                    {customer.street}, {customer.suburb} {customer.state} {customer.postcode}
                                </strong>
                            </span>
                        </div>
                    </section>
                    <section className="profile-quick-actions">
                        <button onClick={() => onPicker("job")}>
                            <span>
                                <Icon name="jobs" />
                            </span>
                            <strong>New job</strong>
                            <small>Schedule work</small>
                            <Icon name="chevron" size={18} />
                        </button>
                        <button onClick={() => onPicker("quote")}>
                            <span>
                                <Icon name="quote" />
                            </span>
                            <strong>New quote</strong>
                            <small>Price a job</small>
                            <Icon name="chevron" size={18} />
                        </button>
                    </section>
                    {customer.notes && (
                        <section className="profile-card notes-card">
                            <h2>Notes</h2>
                            <p>{customer.notes}</p>
                        </section>
                    )}
                    <section className="history-card">
                        <div className="history-tabs">
                            {["Jobs", "Quotes", "Invoices", "Timeline"].map((tab) => (
                                <button
                                    className={history === tab ? "active" : ""}
                                    onClick={() => setHistory(tab)}
                                    key={tab}
                                >
                                    {tab}
                                </button>
                            ))}
                        </div>
                        <div className="history-placeholder">
                            <span>
                                <Icon
                                    name={history === "Jobs" ? "jobs" : history === "Quotes" ? "quote" : "invoice"}
                                />
                            </span>
                            <strong>{history} history</strong>
                            <p>Detailed {history.toLowerCase()} history will appear here.</p>
                        </div>
                    </section>
                </main>
            )}
        </div>
    );
}

function ArchiveDialog({
    customer,
    onCancel,
    onConfirm,
}: {
    customer: Customer;
    onCancel: () => void;
    onConfirm: () => void;
}) {
    return (
        <div className="customer-dialog-backdrop">
            <section className="customer-dialog" role="dialog" aria-modal="true">
                <span>
                    <Icon name="archive" size={25} />
                </span>
                <h2>
                    Archive {customer.firstName} {customer.lastName}?
                </h2>
                <p>You can restore archived customers at any time.</p>
                <div>
                    <Button variant="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={onConfirm}>
                        Archive
                    </Button>
                </div>
            </section>
        </div>
    );
}

function CustomerPicker({
    customers,
    context,
    onClose,
    onAdd,
    onSelect,
}: {
    customers: Customer[];
    context: "job" | "quote";
    onClose: () => void;
    onAdd: () => void;
    onSelect: (customer: Customer) => void;
}) {
    const [search, setSearch] = useState("");
    const [selected, setSelected] = useState<number | null>(null);
    const active = customers.filter((customer) => !customer.archived);
    const filtered = active.filter((customer) =>
        `${customer.firstName} ${customer.lastName} ${customer.suburb}`
            .toLowerCase()
            .includes(search.toLowerCase()),
    );
    const row = (customer: Customer) => (
        <button
            className={`picker-row ${selected === customer.id ? "selected" : ""}`}
            onClick={() => setSelected(customer.id)}
            key={customer.id}
        >
            <Avatar customer={customer} />
            <span>
                <strong>
                    {customer.firstName} {customer.lastName}
                </strong>
                <small>
                    {customer.suburb} · {customer.mobile}
                </small>
            </span>
            <i>{selected === customer.id && <Icon name="check" size={16} />}</i>
        </button>
    );
    return (
        <div className="customer-overlay picker-overlay" onMouseDown={onClose}>
            <section
                className="customer-sheet picker-sheet"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <i className="sheet-handle" />
                <div className="picker-heading">
                    <div>
                        <h2>Select a customer</h2>
                        <p>For this new {context}</p>
                    </div>
                    <button onClick={onClose} aria-label="Close">
                        <Icon name="close" />
                    </button>
                </div>
                <SearchBar value={search} onChange={setSearch} placeholder="Search customers" />
                <div className="picker-list">
                    {!search && (
                        <section>
                            <h3>Recent customers</h3>
                            {active.slice(0, 2).map(row)}
                        </section>
                    )}
                    <section>
                        <h3>{search ? "Search results" : "All customers"}</h3>
                        {filtered.map(row)}
                    </section>
                    <button className="picker-add-row" onClick={onAdd}>
                        <span>
                            <Icon name="plus" />
                        </span>
                        <strong>Add new customer</strong>
                        <Icon name="chevron" size={18} />
                    </button>
                </div>
                <div className="picker-footer">
                    <Button
                        onClick={() => {
                            const customer = active.find((item) => item.id === selected);
                            if (customer) onSelect(customer);
                        }}
                    >
                        Select customer
                    </Button>
                </div>
            </section>
        </div>
    );
}

function Customers() {
    const [customers, setCustomers] = useState(seedCustomers);
    const [screen, setScreen] = useState<Screen>("list");
    const [listMode, setListMode] = useState<"active" | "archived">("active");
    const [selectedId, setSelectedId] = useState(1);
    const [loading, setLoading] = useState(true);
    const [duplicateData, setDuplicateData] = useState<typeof emptyCustomer | null>(null);
    const [archiveTarget, setArchiveTarget] = useState<Customer | null>(null);
    const [picker, setPicker] = useState<"job" | "quote" | null>(null);
    const [toast, setToast] = useState<{ message: string; undo?: number } | null>(null);

    const selected = useMemo(
        () => customers.find((customer) => customer.id === selectedId) || customers[0],
        [customers, selectedId],
    );

    useEffect(() => {
        const timer = window.setTimeout(() => setLoading(false), 750);
        return () => window.clearTimeout(timer);
    }, []);

    useEffect(() => {
        if (!toast) return;
        const timer = window.setTimeout(() => setToast(null), 3500);
        return () => window.clearTimeout(timer);
    }, [toast]);

    const openProfile = (customer: Customer) => {
        setSelectedId(customer.id);
        setScreen("profile");
        setLoading(true);
        window.setTimeout(() => setLoading(false), 650);
    };
    const saveNew = (data: typeof emptyCustomer, bypassDuplicate = false) => {
        const duplicate = customers.find(
            (customer) =>
                customer.mobile.replace(/\s/g, "") === data.mobile.replace(/\s/g, "") ||
                `${customer.firstName} ${customer.lastName}`.toLowerCase() ===
                `${data.firstName} ${data.lastName}`.toLowerCase(),
        );
        if (duplicate && !bypassDuplicate) {
            setDuplicateData(data);
            return;
        }
        const next: Customer = {
            ...data,
            id: Math.max(...customers.map((customer) => customer.id)) + 1,
            openJobs: 0,
            archived: false,
        };
        setCustomers([...customers, next]);
        setDuplicateData(null);
        setSelectedId(next.id);
        setScreen("profile");
        setToast({ message: "Customer saved" });
    };
    const saveEdit = (data: typeof emptyCustomer) => {
        setCustomers(
            customers.map((customer) =>
                customer.id === selected.id ? { ...customer, ...data } : customer,
            ),
        );
        setScreen("profile");
        setToast({ message: "Customer updated" });
    };
    const archive = (customer: Customer) => {
        setCustomers(
            customers.map((item) => (item.id === customer.id ? { ...item, archived: true } : item)),
        );
        setArchiveTarget(null);
        setScreen("list");
        setListMode("active");
        setToast({ message: `${customer.firstName} archived`, undo: customer.id });
    };
    const restore = (customer: Customer) => {
        setCustomers(
            customers.map((item) => (item.id === customer.id ? { ...item, archived: false } : item)),
        );
        setToast({ message: `${customer.firstName} restored` });
    };

    return (
        <div className="customers-app">
            {screen === "list" || screen === "archived" ? (
                <CustomerList
                    customers={customers}
                    mode={listMode}
                    setMode={(mode) => {
                        setListMode(mode);
                        setLoading(true);
                        window.setTimeout(() => setLoading(false), 500);
                    }}
                    loading={loading}
                    onAdd={() => setScreen("add")}
                    onOpen={openProfile}
                    onArchive={setArchiveTarget}
                    onRestore={restore}
                />
            ) : screen === "add" ? (
                <CustomerForm
                    mode="add"
                    initial={emptyCustomer}
                    onBack={() => setScreen("list")}
                    onSave={saveNew}
                />
            ) : screen === "edit" ? (
                <CustomerForm
                    mode="edit"
                    initial={{
                        firstName: selected.firstName,
                        lastName: selected.lastName,
                        mobile: selected.mobile,
                        email: selected.email,
                        street: selected.street,
                        suburb: selected.suburb,
                        state: selected.state,
                        postcode: selected.postcode,
                        notes: selected.notes,
                    }}
                    onBack={() => setScreen("profile")}
                    onSave={saveEdit}
                />
            ) : (
                <CustomerProfile
                    customer={selected}
                    loading={loading}
                    onBack={() => setScreen("list")}
                    onEdit={() => setScreen("edit")}
                    onArchive={() => setArchiveTarget(selected)}
                    onPicker={setPicker}
                />
            )}

            {duplicateData && (
                <DuplicateSheet
                    customer={customers[0]}
                    onClose={() => setDuplicateData(null)}
                    onUse={() => {
                        setDuplicateData(null);
                        openProfile(customers[0]);
                    }}
                    onSaveAnyway={() => saveNew(duplicateData, true)}
                />
            )}
            {archiveTarget && (
                <ArchiveDialog
                    customer={archiveTarget}
                    onCancel={() => setArchiveTarget(null)}
                    onConfirm={() => archive(archiveTarget)}
                />
            )}
            {picker && (
                <CustomerPicker
                    customers={customers}
                    context={picker}
                    onClose={() => setPicker(null)}
                    onAdd={() => {
                        setPicker(null);
                        setScreen("add");
                    }}
                    onSelect={(customer) => {
                        setPicker(null);
                        setToast({ message: `${customer.firstName} selected for new ${picker}` });
                    }}
                />
            )}
            {toast && (
                <div className="customer-toast" role="status">
                    <span>
                        <Icon name="check" size={17} />
                    </span>
                    <strong>{toast.message}</strong>
                    {toast.undo ? (
                        <button
                            onClick={() => {
                                const customer = customers.find((item) => item.id === toast.undo);
                                if (customer) restore(customer);
                            }}
                        >
                            Undo
                        </button>
                    ) : (
                        <button onClick={() => setToast(null)} aria-label="Dismiss">
                            <Icon name="close" size={17} />
                        </button>
                    )}
                </div>
            )}
        </div>
    );
}

export default Customers;

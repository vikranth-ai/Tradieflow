import { useEffect, useMemo, useState, type ReactNode } from "react";
import "./Quotes.css";
import { useNavigate, type MobilePage } from "./navigation";

type QuoteStatus = "Draft" | "Sent" | "Accepted" | "Rejected" | "Expired";
type Screen = "list" | "templates" | "builder" | "preview" | "sent" | "details";
type ItemType = "Labour" | "Material";
type IconName =
    | "arrow"
    | "calendar"
    | "check"
    | "chevron"
    | "close"
    | "customer"
    | "customers"
    | "dashboard"
    | "delete"
    | "document"
    | "drag"
    | "email"
    | "invoice"
    | "jobs"
    | "more"
    | "plus"
    | "quote"
    | "search"
    | "sms";

export type LineItem = {
    id: number;
    description: string;
    type: ItemType;
    quantity: number;
    unitPrice: number;
};

type Quote = {
    id: number;
    number: string;
    customer: string;
    customerId: number;
    jobTitle: string;
    date: string;
    validUntil: string;
    status: QuoteStatus;
    items: LineItem[];
    notes: string;
    terms: string;
    activity: { title: string; detail: string; date: string }[];
};

const customers = [
    {
        id: 1,
        name: "David Smith",
        suburb: "Port Macquarie",
        mobile: "+61 412 563 890",
        email: "david.smith@example.com.au",
        address: "24 Ocean Drive, Port Macquarie NSW 2444",
    },
    {
        id: 2,
        name: "Sarah Nguyen",
        suburb: "Port Macquarie",
        mobile: "+61 423 118 742",
        email: "sarah.nguyen@example.com.au",
        address: "7 Lighthouse Road, Port Macquarie NSW 2444",
    },
    {
        id: 3,
        name: "Mark Thompson",
        suburb: "Wauchope",
        mobile: "+61 418 906 331",
        email: "mark@thompsonbuilding.com.au",
        address: "112 High Street, Wauchope NSW 2446",
    },
];

const templates = [
    {
        category: "Electrical",
        title: "Power point installation",
        summary: "Supply and install standard double power points.",
        range: "$180–$480",
        items: [
            {
                id: 1,
                description: "Licensed electrician labour",
                type: "Labour" as ItemType,
                quantity: 2,
                unitPrice: 120,
            },
            {
                id: 2,
                description: "Double power point and fittings",
                type: "Material" as ItemType,
                quantity: 2,
                unitPrice: 48,
            },
        ],
    },
    {
        category: "Electrical",
        title: "Switchboard safety upgrade",
        summary: "Safety switch installation and circuit testing.",
        range: "$1,200–$2,800",
        items: [
            {
                id: 1,
                description: "Electrical labour",
                type: "Labour" as ItemType,
                quantity: 8,
                unitPrice: 120,
            },
            {
                id: 2,
                description: "Safety switches and enclosure",
                type: "Material" as ItemType,
                quantity: 1,
                unitPrice: 680,
            },
        ],
    },
    {
        category: "Plumbing",
        title: "Tap replacement",
        summary: "Remove and replace a standard mixer tap.",
        range: "$280–$620",
        items: [
            {
                id: 1,
                description: "Plumber labour",
                type: "Labour" as ItemType,
                quantity: 2,
                unitPrice: 110,
            },
            {
                id: 2,
                description: "Mixer tap and connection kit",
                type: "Material" as ItemType,
                quantity: 1,
                unitPrice: 185,
            },
        ],
    },
    {
        category: "Carpentry",
        title: "Deck board repair",
        summary: "Replace damaged boards and reseal repaired area.",
        range: "$850–$2,200",
        items: [
            {
                id: 1,
                description: "Carpentry labour",
                type: "Labour" as ItemType,
                quantity: 8,
                unitPrice: 95,
            },
            {
                id: 2,
                description: "Treated pine decking boards",
                type: "Material" as ItemType,
                quantity: 8,
                unitPrice: 42,
            },
        ],
    },
];

const seedQuotes: Quote[] = [
    {
        id: 1,
        number: "QT-1043",
        customer: "David Smith",
        customerId: 1,
        jobTitle: "Electrical connection repair",
        date: "20/05/2025",
        validUntil: "19/06/2025",
        status: "Sent",
        items: [
            {
                id: 1,
                description: "Licensed electrician labour",
                type: "Labour",
                quantity: 4,
                unitPrice: 120,
            },
            {
                id: 2,
                description: "Connection hardware and fittings",
                type: "Material",
                quantity: 1,
                unitPrice: 240,
            },
        ],
        notes: "Work area must be accessible before arrival.",
        terms: "Payment due within 14 days of invoice. Quote valid for 30 days.",
        activity: [
            { title: "Quote viewed", detail: "Viewed by David Smith", date: "20/05/2025 · 2:18 pm" },
            { title: "Quote sent", detail: "Sent by SMS and email", date: "20/05/2025 · 1:42 pm" },
            { title: "Quote created", detail: "Created by John Davidson", date: "20/05/2025 · 1:34 pm" },
        ],
    },
    {
        id: 2,
        number: "QT-1042",
        customer: "Sarah Nguyen",
        customerId: 2,
        jobTitle: "Bathroom tap replacement",
        date: "18/05/2025",
        validUntil: "17/06/2025",
        status: "Accepted",
        items: [
            { id: 1, description: "Plumber labour", type: "Labour", quantity: 2, unitPrice: 110 },
            {
                id: 2,
                description: "Mixer tap and connection kit",
                type: "Material",
                quantity: 1,
                unitPrice: 185,
            },
        ],
        notes: "",
        terms: "Payment due within 14 days of invoice.",
        activity: [
            { title: "Quote accepted", detail: "Accepted by Sarah Nguyen", date: "19/05/2025 · 9:02 am" },
        ],
    },
    {
        id: 3,
        number: "QT-1041",
        customer: "Mark Thompson",
        customerId: 3,
        jobTitle: "Deck board repairs",
        date: "17/05/2025",
        validUntil: "16/06/2025",
        status: "Draft",
        items: [{ id: 1, description: "Carpentry labour", type: "Labour", quantity: 8, unitPrice: 95 }],
        notes: "",
        terms: "Payment due within 14 days of invoice.",
        activity: [
            { title: "Draft created", detail: "Created by John Davidson", date: "17/05/2025 · 3:22 pm" },
        ],
    },
    {
        id: 4,
        number: "QT-1039",
        customer: "Coastal Café",
        customerId: 1,
        jobTitle: "Kitchen power upgrade",
        date: "02/05/2025",
        validUntil: "16/05/2025",
        status: "Expired",
        items: [
            {
                id: 1,
                description: "Electrical installation",
                type: "Labour",
                quantity: 12,
                unitPrice: 120,
            },
        ],
        notes: "",
        terms: "Quote valid for 14 days.",
        activity: [
            { title: "Quote expired", detail: "No response received", date: "17/05/2025 · 12:00 am" },
        ],
    },
    {
        id: 5,
        number: "QT-1038",
        customer: "Emily Wilson",
        customerId: 2,
        jobTitle: "Outdoor lighting",
        date: "28/04/2025",
        validUntil: "28/05/2025",
        status: "Rejected",
        items: [
            {
                id: 1,
                description: "Garden lighting package",
                type: "Material",
                quantity: 1,
                unitPrice: 720,
            },
        ],
        notes: "",
        terms: "Quote valid for 30 days.",
        activity: [
            { title: "Quote rejected", detail: "Customer declined quote", date: "30/04/2025 · 4:18 pm" },
        ],
    },
];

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
                <path d="M22 21v-2a4 4 0 0 0-3-3.9" />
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
        delete: (
            <>
                <path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v5M14 11v5" />
            </>
        ),
        document: (
            <>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <path d="M14 2v6h6M8 13h8M8 17h5" />
            </>
        ),
        drag: (
            <>
                <circle cx="9" cy="6" r="1" fill="currentColor" stroke="none" />
                <circle cx="15" cy="6" r="1" fill="currentColor" stroke="none" />
                <circle cx="9" cy="12" r="1" fill="currentColor" stroke="none" />
                <circle cx="15" cy="12" r="1" fill="currentColor" stroke="none" />
                <circle cx="9" cy="18" r="1" fill="currentColor" stroke="none" />
                <circle cx="15" cy="18" r="1" fill="currentColor" stroke="none" />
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
                <path d="M9 7h6M9 11h6" />
            </>
        ),
        jobs: (
            <>
                <rect x="3" y="7" width="18" height="13" rx="2" />
                <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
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

const money = (value: number) =>
    value.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const quoteSubtotal = (items: LineItem[]) =>
    items.reduce((total, item) => total + item.quantity * item.unitPrice, 0);

function StatusChip({ status }: { status: QuoteStatus }) {
    return (
        <span className={`quote-status quote-status-${status.toLowerCase()}`}>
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
        <button className={`quote-button quote-button-${variant}`} onClick={onClick} disabled={loading}>
            {loading ? <span className="quote-spinner" /> : children}
        </button>
    );
}

function Search({
    value,
    onChange,
    placeholder = "Search quotes",
}: {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
}) {
    return (
        <label className="quote-search">
            <Icon name="search" />
            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
            />
            {value && (
                <button onClick={() => onChange("")} aria-label="Clear search">
                    <Icon name="close" size={17} />
                </button>
            )}
        </label>
    );
}

function QuoteSkeleton() {
    return (
        <div className="quote-skeleton">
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

function QuoteCard({ quote, onOpen }: { quote: Quote; onOpen: () => void }) {
    const subtotal = quoteSubtotal(quote.items);
    return (
        <button className="quote-card" onClick={onOpen}>
            <div className="quote-card-heading">
                <span>
                    <Icon name="document" />
                </span>
                <div>
                    <small>{quote.number}</small>
                    <strong>{quote.customer}</strong>
                    <p>{quote.jobTitle}</p>
                </div>
                <Icon name="chevron" size={18} />
            </div>
            <div className="quote-card-footer">
                <span>{quote.date}</span>
                <strong>${money(subtotal * 1.1)}</strong>
                <StatusChip status={quote.status} />
            </div>
        </button>
    );
}

function QuoteList({
    quotes,
    loading,
    onNew,
    onOpen,
}: {
    quotes: Quote[];
    loading: boolean;
    onNew: () => void;
    onOpen: (quote: Quote) => void;
}) {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<"All" | QuoteStatus>("All");
    const allStatuses: ("All" | QuoteStatus)[] = [
        "All",
        "Draft",
        "Sent",
        "Accepted",
        "Rejected",
        "Expired",
    ];
    const filtered = quotes.filter(
        (quote) =>
            `${quote.number} ${quote.customer} ${quote.jobTitle}`
                .toLowerCase()
                .includes(search.toLowerCase()) &&
            (status === "All" || quote.status === status),
    );
    return (
        <div className="quote-list-screen">
            <header className="quotes-header">
                <div>
                    <h1>Quotes</h1>
                    <span>
                        {quotes.filter((quote) => quote.status === "Draft" || quote.status === "Sent").length}{" "}
                        awaiting action
                    </span>
                </div>
                <button onClick={onNew} aria-label="Create quote">
                    <Icon name="plus" size={24} />
                </button>
            </header>
            <section className="quote-list-toolbar">
                <Search value={search} onChange={setSearch} placeholder="Quote, customer or job" />
                <div className="quote-filter-row">
                    {allStatuses.map((item) => (
                        <button
                            className={status === item ? "active" : ""}
                            onClick={() => setStatus(item)}
                            key={item}
                        >
                            {item}
                            <span>
                                {item === "All"
                                    ? quotes.length
                                    : quotes.filter((quote) => quote.status === item).length}
                            </span>
                        </button>
                    ))}
                </div>
            </section>
            <main className="quote-list-content">
                {loading ? (
                    <QuoteSkeleton />
                ) : filtered.length ? (
                    filtered.map((quote) => (
                        <QuoteCard key={quote.id} quote={quote} onOpen={() => onOpen(quote)} />
                    ))
                ) : (
                    <div className="quote-empty">
                        <span>
                            <Icon name={search || status !== "All" ? "search" : "quote"} size={30} />
                        </span>
                        <h2>{search || status !== "All" ? "No quotes found" : "No quotes yet"}</h2>
                        <p>
                            {search || status !== "All"
                                ? "Try changing your search or status filter."
                                : "Create your first quote and send it in minutes."}
                        </p>
                        {!search && status === "All" && (
                            <Button onClick={onNew}>
                                <Icon name="plus" size={18} /> Create your first quote
                            </Button>
                        )}
                    </div>
                )}
            </main>
            <button className="quote-fab" onClick={onNew}>
                <Icon name="plus" size={20} /> New quote
            </button>
            <QuoteBottomNav />
        </div>
    );
}

function QuoteBottomNav() {
    const navigate = useNavigate();
    return (
        <nav className="quotes-bottom-nav" aria-label="Main navigation">
            {(
                [
                    ["Dashboard", "dashboard", "dashboard"],
                    ["Jobs", "jobs", "jobs"],
                    ["Quotes", "quote", "quotes"],
                    ["Invoices", "invoice", "invoices"],
                    ["Customers", "customers", "customers"],
                    ["Settings", "more", "settings"],
                ] as [string, IconName, MobilePage][]
            ).map(([label, icon, pageKey]) => (
                <button
                    className={label === "Quotes" ? "active" : ""}
                    onClick={() => navigate(pageKey)}
                    key={label}
                >
                    <Icon name={icon} />
                    <span>{label}</span>
                </button>
            ))}
        </nav>
    );
}

function SubHeader({
    title,
    subtitle,
    onBack,
}: {
    title: string;
    subtitle?: string;
    onBack: () => void;
}) {
    return (
        <header className="quote-subheader">
            <button onClick={onBack} aria-label="Go back">
                <Icon name="arrow" />
            </button>
            <div>
                <h1>{title}</h1>
                {subtitle && <span>{subtitle}</span>}
            </div>
        </header>
    );
}

function TemplatePicker({
    onBack,
    onSelect,
}: {
    onBack: () => void;
    onSelect: (items: LineItem[]) => void;
}) {
    return (
        <div className="template-screen">
            <SubHeader
                title="Start a quote"
                subtitle="Pick a template or start from scratch"
                onBack={onBack}
            />
            <main className="template-content">
                <button className="blank-template" onClick={() => onSelect([])}>
                    <span>
                        <Icon name="plus" size={24} />
                    </span>
                    <div>
                        <strong>Blank quote</strong>
                        <small>Build a custom quote from scratch</small>
                    </div>
                    <Icon name="chevron" size={18} />
                </button>
                {["Electrical", "Plumbing", "Carpentry"].map((category) => (
                    <section className="template-category" key={category}>
                        <h2>{category}</h2>
                        {templates
                            .filter((template) => template.category === category)
                            .map((template) => (
                                <button
                                    className="template-card"
                                    onClick={() => onSelect(template.items)}
                                    key={template.title}
                                >
                                    <span className={`template-icon template-${category.toLowerCase()}`}>
                                        <Icon
                                            name={
                                                category === "Electrical"
                                                    ? "quote"
                                                    : category === "Plumbing"
                                                        ? "document"
                                                        : "jobs"
                                            }
                                        />
                                    </span>
                                    <div>
                                        <strong>{template.title}</strong>
                                        <p>{template.summary}</p>
                                        <small>Typically {template.range}</small>
                                    </div>
                                    <Icon name="chevron" size={18} />
                                </button>
                            ))}
                    </section>
                ))}
                <div className="template-note">
                    <Icon name="check" size={17} />
                    <span>
                        <strong>Fully customisable</strong>You can edit everything before sending.
                    </span>
                </div>
            </main>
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
    onSelect: (id: number) => void;
}) {
    const navigate = useNavigate();
    const [search, setSearch] = useState("");
    const filtered = customers.filter((customer) =>
        `${customer.name} ${customer.mobile} ${customer.suburb}`
            .toLowerCase()
            .includes(search.toLowerCase()),
    );
    return (
        <div className="quote-overlay" onMouseDown={onClose}>
            <section
                className="quote-sheet quote-customer-sheet"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <i className="sheet-handle" />
                <div className="quote-sheet-heading">
                    <div>
                        <h2>Select customer</h2>
                        <p>Who is this quote for?</p>
                    </div>
                    <button onClick={onClose}>
                        <Icon name="close" />
                    </button>
                </div>
                <Search value={search} onChange={setSearch} placeholder="Search customers" />
                <div className="quote-customer-list">
                    {!search && <h3>Recent customers</h3>}
                    {filtered.map((customer) => (
                        <button onClick={() => onSelect(customer.id)} key={customer.id}>
                            <span className="quote-avatar">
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
                    <button
                        className="quote-add-customer"
                        onClick={() => navigate("customers")}
                    >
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

export function LineItemRow({
    item,
    onEdit,
    onDelete,
    onMove,
}: {
    item: LineItem;
    onEdit: () => void;
    onDelete: () => void;
    onMove: () => void;
}) {
    return (
        <div className="line-item-row">
            <button className="line-drag" onClick={onMove} aria-label="Move item down">
                <Icon name="drag" />
            </button>
            <button className="line-main" onClick={onEdit}>
                <span>
                    <strong>{item.description}</strong>
                    <small>
                        <b>{item.type}</b> · {item.quantity} × ${money(item.unitPrice)}
                    </small>
                </span>
                <strong>${money(item.quantity * item.unitPrice)}</strong>
            </button>
            <button className="line-delete" onClick={onDelete} aria-label="Delete line item">
                <Icon name="delete" size={18} />
            </button>
        </div>
    );
}

function LineItemSheet({
    item,
    type,
    onClose,
    onSave,
}: {
    item?: LineItem;
    type: ItemType;
    onClose: () => void;
    onSave: (item: LineItem) => void;
}) {
    const [description, setDescription] = useState(item?.description || "");
    const [itemType, setItemType] = useState<ItemType>(item?.type || type);
    const [quantity, setQuantity] = useState(String(item?.quantity || 1));
    const [price, setPrice] = useState(String(item?.unitPrice || ""));
    const [submitted, setSubmitted] = useState(false);
    const total = (Number(quantity) || 0) * (Number(price) || 0);
    const save = () => {
        setSubmitted(true);
        if (!description.trim() || Number(quantity) <= 0 || Number(price) < 0) return;
        onSave({
            id: item?.id || Date.now(),
            description,
            type: itemType,
            quantity: Number(quantity),
            unitPrice: Number(price),
        });
    };
    return (
        <div className="quote-overlay" onMouseDown={onClose}>
            <section className="quote-sheet line-sheet" onMouseDown={(event) => event.stopPropagation()}>
                <i className="sheet-handle" />
                <div className="quote-sheet-heading">
                    <div>
                        <h2>{item ? "Edit line item" : `Add ${type.toLowerCase()}`}</h2>
                        <p>Set the description, quantity and price.</p>
                    </div>
                    <button onClick={onClose}>
                        <Icon name="close" />
                    </button>
                </div>
                <label className={`quote-field ${submitted && !description.trim() ? "has-error" : ""}`}>
                    <span>Description</span>
                    <input
                        value={description}
                        onChange={(event) => setDescription(event.target.value)}
                        placeholder="e.g. Licensed electrician labour"
                    />
                    {submitted && !description.trim() && <small>Description is required</small>}
                </label>
                <div className="line-type-toggle">
                    <button
                        className={itemType === "Labour" ? "active" : ""}
                        onClick={() => setItemType("Labour")}
                    >
                        Labour
                    </button>
                    <button
                        className={itemType === "Material" ? "active" : ""}
                        onClick={() => setItemType("Material")}
                    >
                        Material
                    </button>
                </div>
                <div className="line-number-grid">
                    <label className="quote-field">
                        <span>Quantity</span>
                        <input
                            value={quantity}
                            onChange={(event) => setQuantity(event.target.value)}
                            inputMode="decimal"
                        />
                    </label>
                    <label className="quote-field">
                        <span>Unit price</span>
                        <span className="price-input">
                            <b>AUD $</b>
                            <input
                                value={price}
                                onChange={(event) => setPrice(event.target.value)}
                                inputMode="decimal"
                                placeholder="0.00"
                            />
                        </span>
                    </label>
                </div>
                <div className="line-total">
                    <span>Line total</span>
                    <strong>${money(total)}</strong>
                </div>
                <Button onClick={save}>{item ? "Save changes" : "Add line item"}</Button>
            </section>
        </div>
    );
}

function Totals({ items, compact = false }: { items: LineItem[]; compact?: boolean }) {
    const subtotal = quoteSubtotal(items);
    return (
        <div className={`quote-totals ${compact ? "compact" : ""}`}>
            <span>Subtotal</span>
            <b>${money(subtotal)}</b>
            <span>GST (10%)</span>
            <b>${money(subtotal * 0.1)}</b>
            <strong>Total</strong>
            <strong>${money(subtotal * 1.1)}</strong>
        </div>
    );
}

type BuilderData = {
    customerId: number;
    linkedJob: string;
    items: LineItem[];
    validUntil: string;
    notes: string;
    terms: string;
};

function QuoteBuilder({
    initial,
    onBack,
    onPreview,
}: {
    initial: BuilderData;
    onBack: () => void;
    onPreview: (data: BuilderData) => void;
}) {
    const [data, setData] = useState(initial);
    const [picker, setPicker] = useState(false);
    const [lineSheet, setLineSheet] = useState<{ type: ItemType; item?: LineItem } | null>(null);
    const [errors, setErrors] = useState<string[]>([]);
    const customer = customers.find((item) => item.id === data.customerId);
    const preview = () => {
        const next: string[] = [];
        if (!data.customerId) next.push("Select a customer");
        if (!data.items.length) next.push("Add at least one line item");
        if (!data.validUntil) next.push("Enter a quote validity date");
        setErrors(next);
        if (!next.length) onPreview(data);
    };
    const saveLine = (item: LineItem) => {
        const exists = data.items.some((line) => line.id === item.id);
        setData({
            ...data,
            items: exists
                ? data.items.map((line) => (line.id === item.id ? item : line))
                : [...data.items, item],
        });
        setLineSheet(null);
    };
    return (
        <div className="quote-builder-screen">
            <SubHeader title="Build quote" subtitle="QT-1044 · Draft" onBack={onBack} />
            <main className="builder-content">
                {errors.length > 0 && (
                    <div className="quote-error-banner">
                        <strong>Check the quote details</strong>
                        {errors.map((error) => (
                            <span key={error}>{error}</span>
                        ))}
                    </div>
                )}
                <section className="builder-card">
                    <h2>Customer & job</h2>
                    <label className="quote-field">
                        <span>Customer</span>
                        <button
                            className={`quote-customer-selector ${errors.includes("Select a customer") ? "has-error" : ""}`}
                            onClick={() => setPicker(true)}
                        >
                            {customer ? (
                                <>
                                    <span className="quote-avatar">
                                        {customer.name
                                            .split(" ")
                                            .map((part) => part[0])
                                            .join("")}
                                    </span>
                                    <span>
                                        <strong>{customer.name}</strong>
                                        <small>{customer.suburb}</small>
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
                    </label>
                    <label className="quote-field">
                        <span>
                            Linked job <small>Optional</small>
                        </span>
                        <span className="quote-select">
                            <select
                                value={data.linkedJob}
                                onChange={(event) => setData({ ...data, linkedJob: event.target.value })}
                            >
                                <option value="">No linked job</option>
                                <option>Electrical connection repair</option>
                                <option>Bathroom tap replacement</option>
                                <option>Deck board repairs</option>
                            </select>
                            <Icon name="chevron" size={17} />
                        </span>
                    </label>
                </section>
                <section className="builder-card line-items-card">
                    <div className="builder-card-heading">
                        <div>
                            <h2>Line items</h2>
                            <span>{data.items.length} items</span>
                        </div>
                    </div>
                    {data.items.length ? (
                        <div className="line-items-list">
                            {data.items.map((item, index) => (
                                <LineItemRow
                                    key={item.id}
                                    item={item}
                                    onEdit={() => setLineSheet({ type: item.type, item })}
                                    onDelete={() =>
                                        setData({ ...data, items: data.items.filter((line) => line.id !== item.id) })
                                    }
                                    onMove={() => {
                                        if (data.items.length < 2) return;
                                        const next = [...data.items];
                                        const target = index === data.items.length - 1 ? 0 : index + 1;
                                        [next[index], next[target]] = [next[target], next[index]];
                                        setData({ ...data, items: next });
                                    }}
                                />
                            ))}
                        </div>
                    ) : (
                        <div className="no-line-items">
                            <Icon name="document" />
                            <strong>No line items yet</strong>
                            <span>Add labour or materials to build your quote.</span>
                        </div>
                    )}
                    <div className="line-add-actions">
                        <button onClick={() => setLineSheet({ type: "Labour" })}>
                            <Icon name="plus" /> Add labour
                        </button>
                        <button onClick={() => setLineSheet({ type: "Material" })}>
                            <Icon name="plus" /> Add material
                        </button>
                    </div>
                </section>
                <section className="builder-card">
                    <h2>Quote details</h2>
                    <label className="quote-field">
                        <span>Valid until</span>
                        <span className="quote-date">
                            <input
                                value={data.validUntil}
                                onChange={(event) => setData({ ...data, validUntil: event.target.value })}
                                placeholder="DD/MM/YYYY"
                            />
                            <Icon name="calendar" size={18} />
                        </span>
                    </label>
                    <label className="quote-field">
                        <span>
                            Notes <small>Optional</small>
                        </span>
                        <textarea
                            rows={3}
                            value={data.notes}
                            onChange={(event) => setData({ ...data, notes: event.target.value })}
                        />
                    </label>
                    <label className="quote-field">
                        <span>Terms</span>
                        <textarea
                            rows={4}
                            value={data.terms}
                            onChange={(event) => setData({ ...data, terms: event.target.value })}
                        />
                    </label>
                </section>
            </main>
            <div className="builder-summary">
                <Totals items={data.items} compact />
                <Button onClick={preview}>Preview</Button>
            </div>
            {picker && (
                <CustomerPicker
                    selectedId={data.customerId}
                    onClose={() => setPicker(false)}
                    onSelect={(customerId) => {
                        setData({ ...data, customerId });
                        setPicker(false);
                    }}
                />
            )}
            {lineSheet && (
                <LineItemSheet
                    type={lineSheet.type}
                    item={lineSheet.item}
                    onClose={() => setLineSheet(null)}
                    onSave={saveLine}
                />
            )}
        </div>
    );
}

function QuotePaper({ data, number = "QT-1044" }: { data: BuilderData; number?: string }) {
    const customer = customers.find((item) => item.id === data.customerId);
    return (
        <article className="quote-paper">
            <header>
                <div className="paper-brand">
                    <span>T</span>
                    <div>
                        <strong>Hastings Electrical Co.</strong>
                        <small>ABN 42 123 456 789</small>
                        <small>Port Macquarie NSW 2444</small>
                    </div>
                </div>
                <div>
                    <b>QUOTATION</b>
                    <span>{number}</span>
                </div>
            </header>
            <div className="paper-rule" />
            <div className="paper-meta">
                <span>
                    <small>PREPARED FOR</small>
                    <strong>{customer?.name || "Customer"}</strong>
                    <p>{customer?.address}</p>
                    <p>{customer?.email}</p>
                </span>
                <span>
                    <small>ISSUE DATE</small>
                    <strong>20/05/2025</strong>
                    <small>VALID UNTIL</small>
                    <strong>{data.validUntil}</strong>
                </span>
            </div>
            <div className="paper-table">
                <div>
                    <strong>Description</strong>
                    <strong>Qty</strong>
                    <strong>Price</strong>
                    <strong>Total</strong>
                </div>
                {data.items.map((item) => (
                    <div key={item.id}>
                        <span>
                            <b>{item.description}</b>
                            <small>{item.type}</small>
                        </span>
                        <span>{item.quantity}</span>
                        <span>${money(item.unitPrice)}</span>
                        <span>${money(item.quantity * item.unitPrice)}</span>
                    </div>
                ))}
            </div>
            <Totals items={data.items} />
            {data.notes && (
                <div className="paper-notes">
                    <strong>Notes</strong>
                    <p>{data.notes}</p>
                </div>
            )}
            <footer>
                <strong>Terms & payment</strong>
                <p>{data.terms}</p>
                <span>BSB 062-000 · Account 1234 5678</span>
            </footer>
        </article>
    );
}

function QuotePreview({
    data,
    onBack,
    onDraft,
    onSend,
}: {
    data: BuilderData;
    onBack: () => void;
    onDraft: () => void;
    onSend: () => void;
}) {
    return (
        <div className="quote-preview-screen">
            <SubHeader title="Quote preview" subtitle="Review before sending" onBack={onBack} />
            <main className="preview-content">
                <span className="preview-page-label">A4 document preview</span>
                <QuotePaper data={data} />
            </main>
            <div className="preview-actions">
                <Button variant="secondary" onClick={onDraft}>
                    Save draft
                </Button>
                <Button onClick={onSend}>Send</Button>
            </div>
        </div>
    );
}

function ShareSheet({
    data,
    onClose,
    onSend,
}: {
    data: BuilderData;
    onClose: () => void;
    onSend: (channel: "SMS" | "Email") => void;
}) {
    const [channel, setChannel] = useState<"SMS" | "Email">("SMS");
    const customer = customers.find((item) => item.id === data.customerId)!;
    const total = quoteSubtotal(data.items) * 1.1;
    const [message, setMessage] = useState(
        `Hi ${customer.name.split(" ")[0]}, here’s quote QT-1044 from Hastings Electrical Co. for $${money(total)}. View and accept it here: tradieflow.com/q/QT1044`,
    );
    return (
        <div className="quote-overlay" onMouseDown={onClose}>
            <section className="quote-sheet share-sheet" onMouseDown={(event) => event.stopPropagation()}>
                <i className="sheet-handle" />
                <div className="quote-sheet-heading">
                    <div>
                        <h2>Send quote</h2>
                        <p>Choose how to share it with {customer.name}.</p>
                    </div>
                    <button onClick={onClose}>
                        <Icon name="close" />
                    </button>
                </div>
                <div className="share-channels">
                    <button className={channel === "SMS" ? "active" : ""} onClick={() => setChannel("SMS")}>
                        <span>
                            <Icon name="sms" />
                        </span>
                        <strong>SMS</strong>
                        <small>{customer.mobile}</small>
                    </button>
                    <button
                        className={channel === "Email" ? "active" : ""}
                        onClick={() => setChannel("Email")}
                    >
                        <span>
                            <Icon name="email" />
                        </span>
                        <strong>Email</strong>
                        <small>{customer.email}</small>
                    </button>
                </div>
                <label className="quote-field">
                    <span>Message</span>
                    <textarea rows={5} value={message} onChange={(event) => setMessage(event.target.value)} />
                </label>
                <div className="share-attachment">
                    <Icon name={channel === "SMS" ? "quote" : "document"} />
                    <span>
                        <strong>{channel === "SMS" ? "Secure quote link" : "QT-1044.pdf"}</strong>
                        <small>
                            {channel === "SMS" ? "Customer can view and accept online" : "PDF attached to email"}
                        </small>
                    </span>
                    <Icon name="check" size={17} />
                </div>
                <Button onClick={() => onSend(channel)}>Send quote by {channel}</Button>
            </section>
        </div>
    );
}

function SentSuccess({
    data,
    onDone,
    onView,
}: {
    data: BuilderData;
    onDone: () => void;
    onView: () => void;
}) {
    const total = quoteSubtotal(data.items) * 1.1;
    return (
        <div className="sent-success-screen">
            <div className="printer-scene">
                <div className="printer">
                    <i />
                    <span>
                        <Icon name="check" size={24} />
                    </span>
                </div>
                <div className="printed-quote">
                    <span className="receipt-teeth" />
                    <small>TRADIEFLOW QUOTE</small>
                    <strong>QT-1044</strong>
                    <i />
                    <b>${money(total)}</b>
                    <p>Sent successfully</p>
                    <span className="receipt-teeth bottom" />
                </div>
            </div>
            <div className="sent-copy">
                <h1>Quote sent</h1>
                <p>David Smith has received quote QT-1044. We’ll let you know when it’s viewed.</p>
            </div>
            <div className="sent-actions">
                <Button onClick={onDone}>Done</Button>
                <Button variant="secondary" onClick={onView}>
                    View quote
                </Button>
            </div>
        </div>
    );
}

function DetailSkeleton() {
    return (
        <div className="quote-detail-skeleton">
            <i />
            <i />
            <i className="wide" />
            <i className="card" />
            <i className="card" />
        </div>
    );
}

function AcceptedPrompt({ customer, onClose }: { customer: string; onClose: () => void }) {
    const navigate = useNavigate();
    return (
        <div className="quote-overlay" onMouseDown={onClose}>
            <section
                className="quote-sheet accepted-sheet"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <i className="sheet-handle" />
                <span>
                    <Icon name="check" size={27} />
                </span>
                <h2>{customer.split(" ")[0]} accepted this quote.</h2>
                <p>Schedule the job now?</p>
                <Button onClick={() => navigate("jobs")}>Schedule job</Button>
                <Button variant="text" onClick={onClose}>
                    Later
                </Button>
            </section>
        </div>
    );
}

function QuoteDetails({
    quote,
    loading,
    onBack,
    onEdit,
    onStatus,
    onDuplicate,
    onDelete,
}: {
    quote: Quote;
    loading: boolean;
    onBack: () => void;
    onEdit: () => void;
    onStatus: (status: QuoteStatus) => void;
    onDuplicate: () => void;
    onDelete: () => void;
}) {
    const [menu, setMenu] = useState(false);
    const [acceptedPrompt, setAcceptedPrompt] = useState(quote.status === "Accepted");
    const total = quoteSubtotal(quote.items) * 1.1;
    return (
        <div className="quote-details-screen">
            <header className="quote-detail-topbar">
                <button onClick={onBack}>
                    <Icon name="arrow" />
                </button>
                <span>Quote details</span>
                <button onClick={() => setMenu(!menu)}>
                    <Icon name="more" />
                </button>
                {menu && (
                    <div className="quote-menu">
                        <button onClick={onEdit}>Edit quote</button>
                        <button onClick={onDuplicate}>Duplicate</button>
                        <button onClick={onDelete}>Delete quote</button>
                    </div>
                )}
            </header>
            {loading ? (
                <DetailSkeleton />
            ) : (
                <main className="quote-detail-content">
                    <section className="quote-detail-hero">
                        <StatusChip status={quote.status} />
                        <span>{quote.number}</span>
                        <h1>{quote.jobTitle}</h1>
                        <p>
                            {quote.customer} · Created {quote.date}
                        </p>
                        <strong>${money(total)}</strong>
                    </section>
                    <section className="quote-detail-card quote-summary-card">
                        <div>
                            <span>
                                <small>Subtotal</small>
                                <strong>${money(quoteSubtotal(quote.items))}</strong>
                            </span>
                            <span>
                                <small>GST</small>
                                <strong>${money(quoteSubtotal(quote.items) * 0.1)}</strong>
                            </span>
                            <span>
                                <small>Valid until</small>
                                <strong>{quote.validUntil}</strong>
                            </span>
                        </div>
                        <button onClick={onEdit}>
                            View & edit quote <Icon name="chevron" size={17} />
                        </button>
                    </section>
                    <section className="quote-detail-actions">
                        <h2>Quote actions</h2>
                        <div>
                            <button
                                onClick={() => {
                                    onStatus("Accepted");
                                    setAcceptedPrompt(true);
                                }}
                            >
                                <span className="action-accept">
                                    <Icon name="check" />
                                </span>
                                <strong>Mark Accepted</strong>
                            </button>
                            <button onClick={() => onStatus("Rejected")}>
                                <span className="action-reject">
                                    <Icon name="close" />
                                </span>
                                <strong>Mark Rejected</strong>
                            </button>
                            <button>
                                <span>
                                    <Icon name="sms" />
                                </span>
                                <strong>Resend</strong>
                            </button>
                            <button onClick={onDuplicate}>
                                <span>
                                    <Icon name="document" />
                                </span>
                                <strong>Duplicate</strong>
                            </button>
                        </div>
                    </section>
                    <section className="quote-detail-card activity-card">
                        <h2>Activity</h2>
                        <div className="quote-activity">
                            {quote.activity.map((item, index) => (
                                <div key={`${item.title}-${item.date}`}>
                                    <span>
                                        <Icon
                                            name={
                                                item.title.includes("view")
                                                    ? "check"
                                                    : item.title.includes("sent")
                                                        ? "sms"
                                                        : "document"
                                            }
                                            size={16}
                                        />
                                    </span>
                                    <div>
                                        <strong>{item.title}</strong>
                                        <small>{item.detail}</small>
                                        <time>{item.date}</time>
                                    </div>
                                    {index < quote.activity.length - 1 && <i />}
                                </div>
                            ))}
                        </div>
                    </section>
                </main>
            )}
            {acceptedPrompt && (
                <AcceptedPrompt customer={quote.customer} onClose={() => setAcceptedPrompt(false)} />
            )}
        </div>
    );
}

function Quotes() {
    const [quotes, setQuotes] = useState(seedQuotes);
    const [screen, setScreen] = useState<Screen>("list");
    const [selectedId, setSelectedId] = useState(1);
    const [loading, setLoading] = useState(true);
    const [builder, setBuilder] = useState<BuilderData>({
        customerId: 0,
        linkedJob: "",
        items: [],
        validUntil: "19/06/2025",
        notes: "",
        terms: "Payment due within 14 days of invoice. Quote valid for 30 days.",
    });
    const [share, setShare] = useState(false);
    const [toast, setToast] = useState("");
    const selected = useMemo(
        () => quotes.find((quote) => quote.id === selectedId) || quotes[0],
        [quotes, selectedId],
    );
    useEffect(() => {
        const timer = window.setTimeout(() => setLoading(false), 750);
        return () => window.clearTimeout(timer);
    }, []);
    useEffect(() => {
        if (!toast) return;
        const timer = window.setTimeout(() => setToast(""), 3000);
        return () => window.clearTimeout(timer);
    }, [toast]);
    const open = (quote: Quote) => {
        setSelectedId(quote.id);
        setScreen("details");
        setLoading(true);
        window.setTimeout(() => setLoading(false), 600);
    };
    const selectTemplate = (items: LineItem[]) => {
        setBuilder({
            customerId: 0,
            linkedJob: "",
            items,
            validUntil: "19/06/2025",
            notes: "",
            terms: "Payment due within 14 days of invoice. Quote valid for 30 days.",
        });
        setScreen("builder");
    };
    const draftQuote = (): Quote => ({
        id: Math.max(...quotes.map((quote) => quote.id)) + 1,
        number: "QT-1044",
        customer: customers.find((customer) => customer.id === builder.customerId)?.name || "Customer",
        customerId: builder.customerId,
        jobTitle: builder.linkedJob || "New quotation",
        date: "20/05/2025",
        validUntil: builder.validUntil,
        status: "Draft",
        items: builder.items,
        notes: builder.notes,
        terms: builder.terms,
        activity: [
            { title: "Quote created", detail: "Created by John Davidson", date: "20/05/2025 · 11:52 am" },
        ],
    });
    const saveDraft = () => {
        const quote = draftQuote();
        setQuotes([quote, ...quotes]);
        setSelectedId(quote.id);
        setScreen("details");
        setToast("Quote saved as draft");
    };
    const sentQuote = () => {
        const quote = {
            ...draftQuote(),
            status: "Sent" as QuoteStatus,
            activity: [
                { title: "Quote sent", detail: "Sent to customer", date: "20/05/2025 · 11:54 am" },
                ...draftQuote().activity,
            ],
        };
        setQuotes([quote, ...quotes]);
        setSelectedId(quote.id);
        setShare(false);
        setScreen("sent");
    };
    const editSelected = () => {
        setBuilder({
            customerId: selected.customerId,
            linkedJob: selected.jobTitle,
            items: selected.items,
            validUntil: selected.validUntil,
            notes: selected.notes,
            terms: selected.terms,
        });
        setScreen("builder");
    };
    return (
        <div className="quotes-app">
            {screen === "list" ? (
                <QuoteList
                    quotes={quotes}
                    loading={loading}
                    onNew={() => setScreen("templates")}
                    onOpen={open}
                />
            ) : screen === "templates" ? (
                <TemplatePicker onBack={() => setScreen("list")} onSelect={selectTemplate} />
            ) : screen === "builder" ? (
                <QuoteBuilder
                    initial={builder}
                    onBack={() => setScreen("templates")}
                    onPreview={(data) => {
                        setBuilder(data);
                        setScreen("preview");
                    }}
                />
            ) : screen === "preview" ? (
                <QuotePreview
                    data={builder}
                    onBack={() => setScreen("builder")}
                    onDraft={saveDraft}
                    onSend={() => setShare(true)}
                />
            ) : screen === "sent" ? (
                <SentSuccess
                    data={builder}
                    onDone={() => setScreen("list")}
                    onView={() => setScreen("details")}
                />
            ) : (
                <QuoteDetails
                    quote={selected}
                    loading={loading}
                    onBack={() => setScreen("list")}
                    onEdit={editSelected}
                    onStatus={(status) => {
                        setQuotes(
                            quotes.map((quote) => (quote.id === selected.id ? { ...quote, status } : quote)),
                        );
                        setToast(`Quote marked as ${status}`);
                    }}
                    onDuplicate={() => {
                        setBuilder({
                            customerId: selected.customerId,
                            linkedJob: selected.jobTitle,
                            items: selected.items.map((item) => ({ ...item, id: item.id + Date.now() })),
                            validUntil: "19/06/2025",
                            notes: selected.notes,
                            terms: selected.terms,
                        });
                        setScreen("builder");
                    }}
                    onDelete={() => {
                        setQuotes(quotes.filter((quote) => quote.id !== selected.id));
                        setScreen("list");
                        setToast("Quote deleted");
                    }}
                />
            )}
            {share && <ShareSheet data={builder} onClose={() => setShare(false)} onSend={sentQuote} />}
            {toast && (
                <div className="quote-toast" role="status">
                    <span>
                        <Icon name="check" size={17} />
                    </span>
                    <strong>{toast}</strong>
                    <button onClick={() => setToast("")}>
                        <Icon name="close" size={17} />
                    </button>
                </div>
            )}
        </div>
    );
}

export default Quotes;

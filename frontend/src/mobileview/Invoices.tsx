import { useEffect, useMemo, useState, type ReactNode } from "react";
import { LineItemRow, type LineItem } from "./Quotes";
import { useBottomNavVisibility } from "./navigation";
import { ReceiptPrinter, useReceiptPrintStage } from "../components/ReceiptPrinter";
import "./Quotes.css";
import "./Invoices.css";

type InvoiceStatus = "Draft" | "Sent" | "Partially Paid" | "Paid" | "Overdue" | "Cancelled";
type Screen = "list" | "source" | "create" | "details" | "receipt";
type Sheet = "share" | "payment" | "reminder" | null;
type IconName =
    | "arrow" | "calendar" | "check" | "chevron" | "close" | "customers" | "dashboard" | "document"
    | "download" | "email" | "invoice" | "jobs" | "more" | "plus" | "quote" | "replay" | "search" | "share" | "sms" | "warning";

type Payment = {
    id: number;
    receipt: string;
    date: string;
    amount: number;
    method: string;
    note?: string;
};

type Invoice = {
    id: number;
    number: string;
    customer: string;
    email: string;
    mobile: string;
    job: string;
    quote: string;
    issued: string;
    due: string;
    paymentTerms?: string;
    notes?: string;
    status: InvoiceStatus;
    items: LineItem[];
    payments: Payment[];
};

const sources = [
    {
        job: "Electrical connection repair",
        customer: "David Smith",
        email: "david.smith@example.com.au",
        mobile: "+61 412 563 890",
        quote: "QT-1043 · Accepted",
        detail: "JOB-2081 · 24 Ocean Drive, Port Macquarie",
        items: [
            { id: 1, description: "Licensed electrician labour", type: "Labour" as const, quantity: 4, unitPrice: 120 },
            { id: 2, description: "Connection hardware and fittings", type: "Material" as const, quantity: 1, unitPrice: 240 },
        ],
    },
    {
        job: "Bathroom tap replacement",
        customer: "Sarah Nguyen",
        email: "sarah.nguyen@example.com.au",
        mobile: "+61 423 118 742",
        quote: "QT-1042 · Accepted",
        detail: "JOB-2078 · 7 Lighthouse Road, Port Macquarie",
        items: [
            { id: 3, description: "Plumber labour", type: "Labour" as const, quantity: 2, unitPrice: 110 },
            { id: 4, description: "Mixer tap and connection kit", type: "Material" as const, quantity: 1, unitPrice: 185 },
        ],
    },
];

const seedInvoices: Invoice[] = [
    {
        id: 1, number: "INV-1048", customer: "David Smith", email: "david.smith@example.com.au",
        mobile: "+61 412 563 890", job: "Electrical connection repair", quote: "QT-1043",
        issued: "20/05/2025", due: "03/06/2025", paymentTerms: "14 days", status: "Overdue",
        items: [
            { id: 1, description: "Licensed electrician labour", type: "Labour", quantity: 4, unitPrice: 120 },
            { id: 2, description: "Connection hardware and fittings", type: "Material", quantity: 1, unitPrice: 240 },
        ],
        payments: [],
    },
    {
        id: 2, number: "INV-1047", customer: "Sarah Nguyen", email: "sarah.nguyen@example.com.au",
        mobile: "+61 423 118 742", job: "Bathroom tap replacement", quote: "QT-1042",
        issued: "18/05/2025", due: "01/06/2025", paymentTerms: "14 days", status: "Partially Paid",
        items: [
            { id: 3, description: "Plumber labour", type: "Labour", quantity: 2, unitPrice: 110 },
            { id: 4, description: "Mixer tap and connection kit", type: "Material", quantity: 1, unitPrice: 185 },
        ],
        payments: [{ id: 1, receipt: "REC-2038", date: "26/05/2025", amount: 200, method: "Bank transfer" }],
    },
    {
        id: 3, number: "INV-1046", customer: "Coastal Café", email: "accounts@coastalcafe.com.au",
        mobile: "+61 438 221 904", job: "Kitchen power upgrade", quote: "QT-1039",
        issued: "15/05/2025", due: "29/05/2025", paymentTerms: "14 days", status: "Paid",
        items: [{ id: 5, description: "Electrical installation", type: "Labour", quantity: 12, unitPrice: 120 }],
        payments: [{ id: 2, receipt: "REC-2037", date: "27/05/2025", amount: 1584, method: "Card" }],
    },
    {
        id: 4, number: "INV-1045", customer: "Mark Thompson", email: "mark@thompsonbuilding.com.au",
        mobile: "+61 418 906 331", job: "Deck board repairs", quote: "QT-1041",
        issued: "17/05/2025", due: "31/05/2025", paymentTerms: "14 days", status: "Sent",
        items: [{ id: 6, description: "Carpentry labour", type: "Labour", quantity: 8, unitPrice: 95 }],
        payments: [],
    },
    {
        id: 5, number: "INV-1044", customer: "Emily Wilson", email: "emily.wilson@example.com.au",
        mobile: "+61 401 225 870", job: "Outdoor lighting", quote: "",
        issued: "12/05/2025", due: "26/05/2025", paymentTerms: "14 days", status: "Draft",
        items: [{ id: 7, description: "Garden lighting package", type: "Material", quantity: 1, unitPrice: 720 }],
        payments: [],
    },
    {
        id: 6, number: "INV-1043", customer: "Pacific Strata", email: "office@pacificstrata.com.au",
        mobile: "+61 402 774 118", job: "Common area inspection", quote: "",
        issued: "08/05/2025", due: "22/05/2025", paymentTerms: "14 days", status: "Cancelled",
        items: [{ id: 8, description: "Electrical inspection", type: "Labour", quantity: 2, unitPrice: 120 }],
        payments: [],
    },
];

const money = (value: number) =>
    value.toLocaleString("en-AU", { style: "currency", currency: "AUD" });
const subtotal = (items: LineItem[]) =>
    items.reduce((sum, item) => sum + item.quantity * item.unitPrice, 0);
const total = (invoice: Invoice) => Math.round(subtotal(invoice.items) * 1.1 * 100) / 100;
const paid = (invoice: Invoice) =>
    Math.round(invoice.payments.reduce((sum, payment) => sum + payment.amount, 0) * 100) / 100;
const balance = (invoice: Invoice) => Math.max(0, Math.round((total(invoice) - paid(invoice)) * 100) / 100);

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
        calendar: <><rect x="3" y="5" width="18" height="16" rx="3" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
        check: <path d="m5 12 4 4L19 6" />,
        chevron: <path d="m9 18 6-6-6-6" />,
        close: <path d="m6 6 12 12M18 6 6 18" />,
        customers: <><circle cx="9" cy="8" r="3.5" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 11a3 3 0 1 0 0-6M21 20a5 5 0 0 0-4-4.9" /></>,
        dashboard: <><rect x="3" y="3" width="7" height="7" rx="2" /><rect x="14" y="3" width="7" height="7" rx="2" /><rect x="3" y="14" width="7" height="7" rx="2" /><rect x="14" y="14" width="7" height="7" rx="2" /></>,
        document: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><path d="M14 2v6h6M8 13h8M8 17h5" /></>,
        download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4" /><path d="M4 19h16" /></>,
        email: <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></>,
        invoice: <><path d="M6 2h12v20l-3-2-3 2-3-2-3 2z" /><path d="M9 7h6M9 11h6" /></>,
        jobs: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" /></>,
        more: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" /><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" /></>,
        plus: <path d="M12 5v14M5 12h14" />,
        quote: <><path d="M4 5h16v12H8l-4 4z" /><path d="M8 9h8M8 13h5" /></>,
        replay: <><path d="M3 12a9 9 0 1 0 3-6.7L3 8" /><path d="M3 3v5h5" /></>,
        search: <path d="m21 21-4.4-4.4M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z" />,
        share: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4" /></>,
        sms: <><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" /><path d="M8 10h.01M12 10h.01M16 10h.01" /></>,
        warning: <><path d="M12 3 2.8 20h18.4z" /><path d="M12 9v4m0 3h.01" /></>,
    };
    return <svg {...common}>{paths[name]}</svg>;
}

function Button({
    children,
    variant = "primary",
    onClick,
}: {
    children: ReactNode;
    variant?: "primary" | "secondary" | "text";
    onClick?: () => void;
}) {
    return (
        <button className={`quote-button quote-button-${variant}`} onClick={onClick}>
            {children}
        </button>
    );
}

function StatusChip({ status }: { status: InvoiceStatus }) {
    return (
        <span className={`invoice-status invoice-status-${status.toLowerCase().replace(/\s+/g, "-")}`}>
            <i />
            {status}
        </span>
    );
}

function Header({
    title,
    subtitle,
    onBack,
    action,
}: {
    title: string;
    subtitle?: string;
    onBack?: () => void;
    action?: ReactNode;
}) {
    return (
        <header className={`invoice-header ${onBack ? "has-back" : ""}`}>
            {onBack && (
                <button onClick={onBack} aria-label="Go back">
                    <Icon name="arrow" />
                </button>
            )}
            <div>
                <h1>{title}</h1>
                {subtitle && <span>{subtitle}</span>}
            </div>
            {action}
        </header>
    );
}

function Skeleton() {
    return (
        <div className="invoice-skeleton">
            {[1, 2, 3, 4].map((item) => (
                <div key={item}>
                    <i />
                    <span />
                    <span />
                    <b />
                </div>
            ))}
        </div>
    );
}

function InvoiceList({
    invoices,
    loading,
    onNew,
    onOpen,
}: {
    invoices: Invoice[];
    loading: boolean;
    onNew: () => void;
    onOpen: (invoice: Invoice) => void;
}) {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<InvoiceStatus | "All">("All");
    const statuses: InvoiceStatus[] = ["Draft", "Sent", "Partially Paid", "Paid", "Overdue", "Cancelled"];
    const filtered = invoices.filter(
        (invoice) =>
            `${invoice.number} ${invoice.customer} ${invoice.job}`.toLowerCase().includes(search.toLowerCase()) &&
            (status === "All" || invoice.status === status)
    );

    return (
        <div className="invoice-list-screen">
            <Header
                title="Invoices"
                subtitle={`${invoices.filter((invoice) => balance(invoice) > 0 && invoice.status !== "Draft" && invoice.status !== "Cancelled").length} awaiting payment`}
                action={
                    <button className="invoice-add" onClick={onNew} aria-label="New invoice">
                        <Icon name="plus" size={24} />
                    </button>
                }
            />
            <section className="invoice-toolbar">
                <label className="quote-search">
                    <Icon name="search" />
                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Invoice, customer or job"
                    />
                    {search && (
                        <button aria-label="Clear search" onClick={() => setSearch("")}>
                            <Icon name="close" size={17} />
                        </button>
                    )}
                </label>
                <div className="quote-filter-row">
                    {statuses.map((item) => (
                        <button
                            key={item}
                            className={status === item ? "active" : ""}
                            onClick={() => setStatus(status === item ? "All" : item)}
                        >
                            {item}
                            <span>{invoices.filter((invoice) => invoice.status === item).length}</span>
                        </button>
                    ))}
                </div>
            </section>
            <main className="invoice-list-content">
                {loading ? (
                    <Skeleton />
                ) : filtered.length ? (
                    filtered.map((invoice) => (
                        <button className="invoice-card" key={invoice.id} onClick={() => onOpen(invoice)}>
                            <div className="invoice-card-top">
                                <span>
                                    <Icon name="invoice" />
                                </span>
                                <div>
                                    <small>{invoice.number}</small>
                                    <strong>{invoice.customer}</strong>
                                    <p>{invoice.job}</p>
                                </div>
                                <StatusChip status={invoice.status} />
                            </div>
                            <div className="invoice-card-money">
                                <span>
                                    <small>Total</small>
                                    <strong>{money(total(invoice))}</strong>
                                </span>
                                <span className={invoice.status === "Overdue" ? "overdue" : ""}>
                                    <small>Balance owing</small>
                                    <strong>{money(balance(invoice))}</strong>
                                </span>
                            </div>
                            <div className="invoice-card-due">
                                <span>Due {invoice.due}</span>
                                <Icon name="chevron" size={17} />
                            </div>
                        </button>
                    ))
                ) : (
                    <div className="quote-empty">
                        <span>
                            <Icon name={search || status !== "All" ? "search" : "invoice"} size={30} />
                        </span>
                        <h2>{search || status !== "All" ? "No invoices found" : "No invoices yet"}</h2>
                        <p>
                            {search || status !== "All"
                                ? "Try changing your search or status filter."
                                : "Create your first invoice and get paid faster."}
                        </p>
                        {!search && status === "All" && (
                            <Button onClick={onNew}>
                                <Icon name="plus" size={18} /> Create invoice
                            </Button>
                        )}
                    </div>
                )}
            </main>
            <button className="quote-fab" onClick={onNew}>
                <Icon name="plus" size={20} /> New invoice
            </button>
        </div>
    );
}

function SourcePicker({
    onBack,
    onSelect,
    onBlank,
}: {
    onBack: () => void;
    onSelect: (index: number) => void;
    onBlank: () => void;
}) {
    return (
        <div className="invoice-source-screen">
            <Header title="Create invoice" subtitle="Start with completed work" onBack={onBack} />
            <main className="invoice-source-content">
                <div className="source-intro">
                    <span>
                        <Icon name="invoice" size={28} />
                    </span>
                    <h2>Create from a job or quote</h2>
                    <p>
                        Bring across the customer, accepted quote and line items. You can review everything
                        before sending.
                    </p>
                </div>
                <h3>Ready to invoice</h3>
                {sources.map((source, index) => (
                    <button className="source-card" onClick={() => onSelect(index)} key={source.job}>
                        <span>
                            <Icon name="document" />
                        </span>
                        <div>
                            <strong>{source.job}</strong>
                            <small>{source.customer}</small>
                            <p>{source.detail}</p>
                            <b>{source.quote}</b>
                        </div>
                        <Icon name="chevron" size={18} />
                    </button>
                ))}
                <button className="blank-invoice" onClick={onBlank}>
                    <Icon name="plus" />
                    <span>
                        <strong>Start a blank invoice</strong>
                        <small>Add the customer and items yourself</small>
                    </span>
                    <Icon name="chevron" size={18} />
                </button>
            </main>
        </div>
    );
}

function ItemSheet({
    initial,
    onClose,
    onSave,
}: {
    initial?: LineItem;
    onClose: () => void;
    onSave: (item: LineItem) => void;
}) {
    const [description, setDescription] = useState(initial?.description ?? "");
    const [type, setType] = useState<"Labour" | "Material">(initial?.type ?? "Labour");
    const [quantity, setQuantity] = useState(initial ? String(initial.quantity) : "1");
    const [price, setPrice] = useState(initial ? String(initial.unitPrice) : "");

    return (
        <SheetShell
            title={initial ? "Edit item" : "Add item"}
            subtitle="Add or update labour and materials."
            onClose={onClose}
        >
            <label className="quote-field">
                <span>Description</span>
                <input
                    autoFocus
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    placeholder="Item description"
                />
            </label>
            <div className="line-type-toggle">
                <button
                    type="button"
                    className={type === "Labour" ? "active" : ""}
                    onClick={() => setType("Labour")}
                >
                    Labour
                </button>
                <button
                    type="button"
                    className={type === "Material" ? "active" : ""}
                    onClick={() => setType("Material")}
                >
                    Material
                </button>
            </div>
            <div className="invoice-number-grid">
                <label className="quote-field">
                    <span>Quantity</span>
                    <input
                        inputMode="decimal"
                        value={quantity}
                        onChange={(event) => setQuantity(event.target.value)}
                    />
                </label>
                <label className="quote-field">
                    <span>Unit price (AUD)</span>
                    <input
                        inputMode="decimal"
                        value={price}
                        onChange={(event) => setPrice(event.target.value)}
                        placeholder="$0.00"
                    />
                </label>
            </div>
            <Button
                onClick={() =>
                    description.trim() &&
                    onSave({
                        id: initial?.id ?? Date.now(),
                        description: description.trim(),
                        type,
                        quantity: Number(quantity) || 1,
                        unitPrice: Number(price) || 0,
                    })
                }
            >
                {initial ? "Save item" : "Add item"}
            </Button>
        </SheetShell>
    );
}

function InvoiceCreate({
    source,
    nextNumber,
    onBack,
    onSave,
}: {
    source: number | null;
    nextNumber: string;
    onBack: () => void;
    onSave: (invoice: Invoice) => void;
}) {
    const linked = source !== null ? sources[source] : null;
    const [items, setItems] = useState<LineItem[]>(linked?.items || []);
    const [customer, setCustomer] = useState(linked?.customer || "");
    const [dueDate, setDueDate] = useState("03/06/2025");
    const [terms, setTerms] = useState("14 days");
    const [notes, setNotes] = useState("");
    const [isLinked, setIsLinked] = useState(Boolean(linked));
    const [sheetOpen, setSheetOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<LineItem | undefined>(undefined);
    const [keyboard, setKeyboard] = useState(false);
    const sub = subtotal(items);

    return (
        <div className={`invoice-create-screen ${keyboard ? "keyboard-open" : ""}`}>
            <Header title="New invoice" subtitle={`${nextNumber} · Draft`} onBack={onBack} />
            <main className="invoice-create-content">
                {isLinked && linked && (
                    <section className="linked-banner">
                        <span>
                            <Icon name="check" />
                        </span>
                        <div>
                            <strong>Created from {linked.detail.split(" · ")[0]}</strong>
                            <small>{linked.quote} · Customer and items pre-filled</small>
                        </div>
                        <button onClick={() => setIsLinked(false)}>Unlink &amp; edit</button>
                    </section>
                )}
                <section className="builder-card">
                    <h2>Customer</h2>
                    <label className="quote-field">
                        <span>Customer</span>
                        <span className="quote-select">
                            <select
                                value={customer}
                                onChange={(event) => setCustomer(event.target.value)}
                                disabled={isLinked}
                            >
                                <option value="">Select customer</option>
                                <option>David Smith</option>
                                <option>Sarah Nguyen</option>
                                <option>Mark Thompson</option>
                            </select>
                            <Icon name="chevron" size={17} />
                        </span>
                    </label>
                    {linked && isLinked && (
                        <span className="linked-badge">
                            <Icon name="document" size={15} /> {linked.detail.split(" · ")[0]} ·{" "}
                            {linked.quote.split(" · ")[0]}
                        </span>
                    )}
                </section>
                <section className="builder-card line-items-card">
                    <div className="builder-card-heading">
                        <div>
                            <h2>Line items</h2>
                            <span>{items.length} items</span>
                        </div>
                    </div>
                    <div className="line-items-list">
                        {items.map((item, index) => (
                            <LineItemRow
                                key={item.id}
                                item={item}
                                onEdit={() => {
                                    setEditingItem(item);
                                    setSheetOpen(true);
                                }}
                                onDelete={() => setItems(items.filter((line) => line.id !== item.id))}
                                onMove={() => {
                                    const next = [...items];
                                    if (next.length > 1) {
                                        const target = index === next.length - 1 ? 0 : index + 1;
                                        [next[index], next[target]] = [next[target], next[index]];
                                        setItems(next);
                                    }
                                }}
                            />
                        ))}
                    </div>
                    <div className="invoice-add-item">
                        <button
                            onClick={() => {
                                setEditingItem(undefined);
                                setSheetOpen(true);
                            }}
                        >
                            <Icon name="plus" /> Add item
                        </button>
                        <small>Tap an item to edit, or reorder with the handle</small>
                    </div>
                </section>
                <section className="builder-card">
                    <h2>Invoice details</h2>
                    <label className="quote-field">
                        <span>Due date</span>
                        <span className="quote-date">
                            <input
                                value={dueDate}
                                onChange={(event) => setDueDate(event.target.value)}
                            />
                            <Icon name="calendar" size={18} />
                        </span>
                    </label>
                    <label className="quote-field">
                        <span>Payment terms</span>
                        <span className="quote-select">
                            <select value={terms} onChange={(event) => setTerms(event.target.value)}>
                                <option>Due on receipt</option>
                                <option>7 days</option>
                                <option>14 days</option>
                                <option>30 days</option>
                            </select>
                            <Icon name="chevron" size={17} />
                        </span>
                    </label>
                    <label className="quote-field">
                        <span>
                            Notes <small>Optional</small>
                        </span>
                        <textarea
                            rows={3}
                            value={notes}
                            onChange={(event) => setNotes(event.target.value)}
                            onFocus={() => setKeyboard(true)}
                            onBlur={() => setKeyboard(false)}
                            placeholder="Add a note for your customer"
                        />
                    </label>
                </section>
            </main>
            <div className="invoice-totals-bar">
                <div>
                    <span>
                        Subtotal <b>{money(sub)}</b>
                    </span>
                    <span>
                        GST <b>{money(sub * 0.1)}</b>
                    </span>
                    <strong>
                        Total <b>{money(sub * 1.1)}</b>
                    </strong>
                    <strong>
                        Balance due <b>{money(sub * 1.1)}</b>
                    </strong>
                </div>
                <Button
                    onClick={() =>
                        onSave({
                            id: Date.now(),
                            number: nextNumber,
                            customer: customer || "David Smith",
                            email: linked?.email || "david.smith@example.com.au",
                            mobile: linked?.mobile || "+61 412 563 890",
                            job: linked?.job || "General trade service",
                            quote: linked?.quote.split(" · ")[0] || "",
                            issued: "20/05/2025",
                            due: dueDate || "03/06/2025",
                            paymentTerms: terms,
                            notes,
                            status: "Draft",
                            items,
                            payments: [],
                        })
                    }
                >
                    Save invoice
                </Button>
            </div>
            {sheetOpen && (
                <ItemSheet
                    initial={editingItem}
                    onClose={() => {
                        setSheetOpen(false);
                        setEditingItem(undefined);
                    }}
                    onSave={(item) => {
                        setItems((prev) => {
                            const exists = prev.some((x) => x.id === item.id);
                            return exists ? prev.map((x) => (x.id === item.id ? item : x)) : [...prev, item];
                        });
                        setSheetOpen(false);
                        setEditingItem(undefined);
                    }}
                />
            )}
        </div>
    );
}

function InvoicePaper({ invoice }: { invoice: Invoice }) {
    return (
        <article className="invoice-paper">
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
                    <b>INVOICE</b>
                    <span>{invoice.number}</span>
                </div>
            </header>
            <div className="paper-rule" />
            <div className="paper-meta">
                <span>
                    <small>BILL TO</small>
                    <strong>{invoice.customer}</strong>
                    <p>Port Macquarie NSW 2444</p>
                    <p>{invoice.email}</p>
                </span>
                <span>
                    <small>ISSUED</small>
                    <strong>{invoice.issued}</strong>
                    <small>DUE</small>
                    <strong>{invoice.due}</strong>
                </span>
            </div>
            <div className="paper-table">
                <div>
                    <strong>Description</strong>
                    <strong>Qty</strong>
                    <strong>Price</strong>
                    <strong>Total</strong>
                </div>
                {invoice.items.map((item) => (
                    <div key={item.id}>
                        <span>
                            <b>{item.description}</b>
                            <small>{item.type}</small>
                        </span>
                        <span>{item.quantity}</span>
                        <span>{money(item.unitPrice)}</span>
                        <span>{money(item.quantity * item.unitPrice)}</span>
                    </div>
                ))}
            </div>
            <div className="paper-invoice-total">
                <span>
                    Subtotal <b>{money(subtotal(invoice.items))}</b>
                </span>
                <span>
                    GST (10%) <b>{money(subtotal(invoice.items) * 0.1)}</b>
                </span>
                <strong>
                    Total <b>{money(total(invoice))}</b>
                </strong>
                {paid(invoice) > 0 && (
                    <span>
                        Paid <b>−{money(paid(invoice))}</b>
                    </span>
                )}
                <strong>
                    Balance due <b>{money(balance(invoice))}</b>
                </strong>
            </div>
            <footer>
                <strong>Payment details</strong>
                <p>BSB 062-000 · Account 1234 5678 · Ref {invoice.number}</p>
                <span>Thank you for your business.</span>
            </footer>
        </article>
    );
}

function SheetShell({
    title,
    subtitle,
    onClose,
    children,
}: {
    title: string;
    subtitle?: string;
    onClose: () => void;
    children: ReactNode;
}) {
    return (
        <div className="quote-overlay" onMouseDown={onClose}>
            <section
                className="quote-sheet invoice-sheet"
                role="dialog"
                aria-modal="true"
                aria-label={title}
                onMouseDown={(event) => event.stopPropagation()}
            >
                <i className="sheet-handle" />
                <div className="quote-sheet-heading">
                    <div>
                        <h2>{title}</h2>
                        {subtitle && <p>{subtitle}</p>}
                    </div>
                    <button onClick={onClose} aria-label="Close sheet">
                        <Icon name="close" />
                    </button>
                </div>
                {children}
            </section>
        </div>
    );
}

function ChannelChoice({
    channel,
    setChannel,
    invoice,
}: {
    channel: "Email" | "SMS";
    setChannel: (channel: "Email" | "SMS") => void;
    invoice: Invoice;
}) {
    return (
        <div className="share-channels">
            <button
                type="button"
                className={channel === "Email" ? "active" : ""}
                onClick={() => setChannel("Email")}
            >
                <span>
                    <Icon name="email" />
                </span>
                <strong>Email</strong>
                <small>{invoice.email}</small>
            </button>
            <button
                type="button"
                className={channel === "SMS" ? "active" : ""}
                onClick={() => setChannel("SMS")}
            >
                <span>
                    <Icon name="sms" />
                </span>
                <strong>SMS</strong>
                <small>{invoice.mobile}</small>
            </button>
        </div>
    );
}

function ShareSheet({
    invoice,
    reminder,
    receipt,
    onClose,
    onSent,
}: {
    invoice: Invoice;
    reminder?: boolean;
    receipt?: Payment;
    onClose: () => void;
    onSent: (channel: "Email" | "SMS") => void;
}) {
    const [channel, setChannel] = useState<"Email" | "SMS">("Email");
    const firstName = invoice.customer.split(" ")[0];
    const defaultMsg = receipt
        ? `Hi ${firstName}, attached is payment receipt ${receipt.receipt} for ${money(receipt.amount)} (${receipt.method}) toward ${invoice.number}. Thank you.`
        : reminder
            ? `Hi ${firstName}, a friendly reminder that ${invoice.number} for ${money(balance(invoice))} is overdue (due ${invoice.due}). EFT: BSB 062-000 Acc 1234 5678.`
            : `Hi ${firstName}, here is invoice ${invoice.number} from Hastings Electrical Co. for ${money(total(invoice))}. Thank you.`;

    const [message, setMessage] = useState(defaultMsg);

    const title = receipt
        ? "Share payment receipt"
        : reminder
            ? "Send payment reminder"
            : "Share invoice";
    const subtitle = receipt
        ? `${receipt.receipt} · ${invoice.number}`
        : reminder
            ? `Follow up on ${invoice.number}`
            : `Send ${invoice.number} to ${invoice.customer}`;

    return (
        <SheetShell title={title} subtitle={subtitle} onClose={onClose}>
            <ChannelChoice channel={channel} setChannel={setChannel} invoice={invoice} />
            <label className="quote-field">
                <span>Recipient</span>
                <input value={channel === "Email" ? invoice.email : invoice.mobile} readOnly />
            </label>
            <label className="quote-field">
                <span>Message</span>
                <textarea
                    rows={4}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                />
            </label>
            {!reminder && (
                <div className="invoice-attachment">
                    <span>
                        <Icon name="document" />
                    </span>
                    <div>
                        <strong>{receipt ? `${receipt.receipt}.pdf` : `${invoice.number}.pdf`}</strong>
                        <small>{receipt ? "Payment receipt · Attached" : "PDF invoice · Attached"}</small>
                    </div>
                    <Icon name="check" size={17} />
                </div>
            )}
            <Button onClick={() => onSent(channel)}>
                {receipt ? "Send receipt" : reminder ? "Send reminder" : "Send invoice"}
            </Button>
        </SheetShell>
    );
}

function PaymentSheet({
    invoice,
    onClose,
    onSave,
}: {
    invoice: Invoice;
    onClose: () => void;
    onSave: (payment: Payment) => void;
}) {
    const [amount, setAmount] = useState(balance(invoice).toFixed(2));
    const [date, setDate] = useState("20/05/2025");
    const [method, setMethod] = useState("Bank transfer");
    const [note, setNote] = useState("");
    const methods = ["Bank transfer", "Cash", "Card", "Other"];
    const numericAmount = Number(amount) || 0;

    return (
        <SheetShell
            title="Record payment"
            subtitle={`Balance owing ${money(balance(invoice))}`}
            onClose={onClose}
        >
            <label className="quote-field">
                <span>Amount</span>
                <span className="payment-amount">
                    <b>AUD $</b>
                    <input
                        inputMode="decimal"
                        value={amount}
                        onChange={(event) => setAmount(event.target.value)}
                    />
                </span>
            </label>
            <label className="quote-field">
                <span>Payment date</span>
                <span className="quote-date">
                    <input value={date} onChange={(event) => setDate(event.target.value)} />
                    <Icon name="calendar" size={18} />
                </span>
            </label>
            <div className="payment-methods">
                <span>Payment method</span>
                <div>
                    {methods.map((item) => (
                        <button
                            type="button"
                            className={method === item ? "active" : ""}
                            onClick={() => setMethod(item)}
                            key={item}
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>
            <label className="quote-field">
                <span>
                    Note <small>Optional</small>
                </span>
                <input
                    value={note}
                    onChange={(event) => setNote(event.target.value)}
                    placeholder="e.g. EFT reference"
                />
            </label>
            <div className="balance-preview">
                <span>Updated balance</span>
                <strong>{money(Math.max(0, balance(invoice) - numericAmount))}</strong>
            </div>
            <Button
                onClick={() =>
                    numericAmount > 0 &&
                    onSave({
                        id: Date.now(),
                        receipt: `REC-${2040 + invoice.payments.length}`,
                        date: date.trim() || "20/05/2025",
                        amount: numericAmount,
                        method,
                        note: note.trim() || undefined,
                    })
                }
            >
                Save payment
            </Button>
        </SheetShell>
    );
}

function InvoiceDetails({
    invoice,
    loading,
    onBack,
    onPayment,
    onReceipt,
    onUpdate,
    onDuplicate,
    onNotify,
}: {
    invoice: Invoice;
    loading: boolean;
    onBack: () => void;
    onPayment: () => void;
    onReceipt: (payment: Payment) => void;
    onUpdate: (invoice: Invoice) => void;
    onDuplicate: (invoice: Invoice) => void;
    onNotify: (msg: string) => void;
}) {
    const [sheet, setSheet] = useState<Sheet>(null);
    const [menu, setMenu] = useState(false);
    const [expanded, setExpanded] = useState(false);

    return (
        <div className="invoice-details-screen">
            <header className="invoice-detail-topbar">
                <button onClick={onBack} aria-label="Back to invoices">
                    <Icon name="arrow" />
                </button>
                <div>
                    <strong>{invoice.number}</strong>
                    <StatusChip status={invoice.status} />
                </div>
                <button onClick={() => setSheet("share")} aria-label="Share invoice">
                    <Icon name="share" size={19} />
                </button>
                <button onClick={() => setMenu(!menu)} aria-label="More options">
                    <Icon name="more" />
                </button>
                {menu && (
                    <div className="invoice-menu">
                        {(invoice.status === "Overdue" ||
                            invoice.status === "Sent" ||
                            invoice.status === "Partially Paid") && (
                            <button
                                onClick={() => {
                                    setSheet("reminder");
                                    setMenu(false);
                                }}
                            >
                                Send reminder
                            </button>
                        )}
                        <button
                            onClick={() => {
                                setMenu(false);
                                onDuplicate(invoice);
                            }}
                        >
                            Duplicate
                        </button>
                        <button
                            onClick={() => {
                                setMenu(false);
                                onUpdate({ ...invoice, status: "Cancelled" });
                                onNotify(`${invoice.number} cancelled`);
                            }}
                        >
                            Cancel invoice
                        </button>
                    </div>
                )}
            </header>
            {loading ? (
                <Skeleton />
            ) : (
                <main className="invoice-detail-content">
                    {invoice.status === "Overdue" && (
                        <div className="overdue-banner">
                            <Icon name="warning" />
                            <span>
                                <strong>Payment overdue</strong>
                                <small>
                                    This invoice was due on {invoice.due}. Send a reminder to your
                                    customer.
                                </small>
                            </span>
                            <button onClick={() => setSheet("reminder")}>Remind</button>
                        </div>
                    )}
                    <div
                        className={`invoice-preview ${expanded ? "expanded" : ""}`}
                        role="button"
                        tabIndex={0}
                        onClick={() => setExpanded(!expanded)}
                        onKeyDown={(event) => event.key === "Enter" && setExpanded(!expanded)}
                    >
                        <span>PDF preview · Tap to {expanded ? "close" : "expand"}</span>
                        <InvoicePaper invoice={invoice} />
                        {expanded && (
                            <button
                                className="preview-close"
                                aria-label="Close preview"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    setExpanded(false);
                                }}
                            >
                                <Icon name="close" />
                            </button>
                        )}
                    </div>
                    <section className={`balance-card ${invoice.status === "Overdue" ? "overdue" : ""}`}>
                        <span>Outstanding balance</span>
                        <strong>{money(balance(invoice))}</strong>
                        <small>
                            Total {money(total(invoice))} · Paid {money(paid(invoice))}
                        </small>
                        {balance(invoice) > 0 && invoice.status !== "Cancelled" && (
                            <Button onClick={onPayment}>Record payment</Button>
                        )}
                    </section>
                    <section className="payment-history">
                        <div>
                            <h2>Payment history</h2>
                            <span>{invoice.payments.length} payments</span>
                        </div>
                        {invoice.payments.length ? (
                            invoice.payments.map((payment) => (
                                <button key={payment.id} onClick={() => onReceipt(payment)}>
                                    <span>
                                        <Icon name="check" />
                                    </span>
                                    <div>
                                        <strong>{money(payment.amount)}</strong>
                                        <small>
                                            {payment.method} · {payment.date}
                                        </small>
                                    </div>
                                    <b>{payment.receipt}</b>
                                    <Icon name="chevron" size={17} />
                                </button>
                            ))
                        ) : (
                            <div className="no-payments">
                                <Icon name="invoice" />
                                <strong>No payments recorded</strong>
                                <span>Payments will appear here once recorded.</span>
                            </div>
                        )}
                    </section>
                </main>
            )}
            {sheet === "share" && (
                <ShareSheet
                    invoice={invoice}
                    onClose={() => setSheet(null)}
                    onSent={(ch) => {
                        if (invoice.status === "Draft") onUpdate({ ...invoice, status: "Sent" });
                        setSheet(null);
                        onNotify(`${invoice.number} shared via ${ch}`);
                    }}
                />
            )}
            {sheet === "reminder" && (
                <ShareSheet
                    invoice={invoice}
                    reminder
                    onClose={() => setSheet(null)}
                    onSent={(ch) => {
                        setSheet(null);
                        onNotify(`Reminder sent via ${ch}`);
                    }}
                />
            )}
        </div>
    );
}

function PaymentReceiptScreen({
    invoice,
    payment,
    animatePrint = false,
    onBack,
    onNotify,
}: {
    invoice: Invoice;
    payment: Payment;
    animatePrint?: boolean;
    onBack: () => void;
    onNotify: (msg: string) => void;
}) {
    const [shareOpen, setShareOpen] = useState(false);
    const [stage, replay] = useReceiptPrintStage(animatePrint);
    const gstIncluded = Math.round((payment.amount / 11) * 100) / 100;
    const remaining = Math.max(
        0,
        total(invoice) -
            invoice.payments
                .filter((item) => item.id <= payment.id)
                .reduce((sum, item) => sum + item.amount, 0)
    );

    return (
        <div className="receipt-screen">
            <Header
                title="Payment receipt"
                subtitle={payment.receipt}
                onBack={onBack}
                action={
                    stage === "complete" ? (
                        <button
                            className="invoice-add"
                            onClick={replay}
                            aria-label="Replay receipt print"
                            title="Replay print"
                        >
                            <Icon name="replay" size={18} />
                        </button>
                    ) : undefined
                }
            />
            <main className="receipt-content">
                <ReceiptPrinter.Root stage={stage}>
                    <ReceiptPrinter.Machine>
                        <ReceiptPrinter.Header title="TradieFlow Pay">
                            <ReceiptPrinter.Status
                                processingLabel="Recording payment…"
                                printingLabel="Printing receipt…"
                                completeLabel="Payment recorded"
                            />
                        </ReceiptPrinter.Header>
                        <ReceiptPrinter.Screen>
                            <div className="rp-screen-row">
                                <span className="rp-screen-label">AMOUNT PAID</span>
                                <span className="rp-screen-label rp-paper-mono">{payment.receipt}</span>
                            </div>
                            <div className="rp-screen-row">
                                <strong className="rp-screen-amount">{money(payment.amount)}</strong>
                            </div>
                            <div className="rp-screen-meta">
                                {invoice.customer} · {payment.method} · {invoice.number}
                            </div>
                        </ReceiptPrinter.Screen>
                    </ReceiptPrinter.Machine>

                    <ReceiptPrinter.Output emptyLabel="Preparing payment receipt…">
                        <ReceiptPrinter.Paper>
                            <div className="rp-paper-header">
                                <div className="rp-paper-brand">
                                    <span className="rp-paper-logo">T</span>
                                    <div className="rp-paper-brand-copy">
                                        <strong>Hastings Electrical Co.</strong>
                                        <small>ABN 42 123 456 789</small>
                                        <small>Port Macquarie NSW 2444</small>
                                    </div>
                                </div>
                            </div>
                            <h2 className="rp-paper-title">PAYMENT RECEIPT</h2>
                            <div className="rp-paper-section rp-paper-mono">
                                <div className="rp-paper-row">
                                    <span>Receipt no.</span>
                                    <b>{payment.receipt}</b>
                                </div>
                                <div className="rp-paper-row">
                                    <span>Date</span>
                                    <b>{payment.date}</b>
                                </div>
                                <div className="rp-paper-row">
                                    <span>Invoice no.</span>
                                    <b>{invoice.number}</b>
                                </div>
                                <div className="rp-paper-row">
                                    <span>Method</span>
                                    <b>{payment.method}</b>
                                </div>
                            </div>
                            <div className="rp-paper-party">
                                <small>RECEIVED FROM</small>
                                <strong>{invoice.customer}</strong>
                                <span>{invoice.job}</span>
                            </div>
                            <div className="rp-paper-section">
                                <div className="rp-paper-row">
                                    <span>GST included (10%)</span>
                                    <b>{money(gstIncluded)}</b>
                                </div>
                                {payment.note && (
                                    <div className="rp-paper-row">
                                        <span>Note</span>
                                        <b>{payment.note}</b>
                                    </div>
                                )}
                            </div>
                            <div className="rp-paper-total">
                                <span>Amount paid</span>
                                <strong>{money(payment.amount)}</strong>
                            </div>
                            <div className={`rp-paper-balance ${remaining > 0 ? "owing" : ""}`}>
                                <span>Remaining balance</span>
                                <strong>{remaining === 0 ? "Paid in full" : money(remaining)}</strong>
                            </div>
                            <p className="rp-paper-thanks">Thank you for your payment.</p>
                        </ReceiptPrinter.Paper>
                    </ReceiptPrinter.Output>
                </ReceiptPrinter.Root>
            </main>
            <div className="receipt-actions">
                <Button onClick={() => setShareOpen(true)}>
                    <Icon name="share" size={18} /> Share receipt
                </Button>
                <div className="receipt-actions-pair">
                    <Button variant="secondary" onClick={onBack}>
                        View invoice
                    </Button>
                    <Button
                        variant="secondary"
                        onClick={() => {
                            window.print();
                            onNotify(`Preparing ${payment.receipt} PDF`);
                        }}
                    >
                        <Icon name="download" size={18} /> PDF
                    </Button>
                </div>
            </div>
            {shareOpen && (
                <ShareSheet
                    invoice={invoice}
                    receipt={payment}
                    onClose={() => setShareOpen(false)}
                    onSent={(ch) => {
                        setShareOpen(false);
                        onNotify(`Receipt ${payment.receipt} shared via ${ch}`);
                    }}
                />
            )}
        </div>
    );
}

export default function Invoices() {
    const [invoices, setInvoices] = useState<Invoice[]>(seedInvoices);
    const [screen, setScreen] = useState<Screen>("list");
    useBottomNavVisibility(screen === "list");
    const [selectedId, setSelectedId] = useState(1);
    const [selectedSource, setSelectedSource] = useState<number | null>(null);
    const [selectedPayment, setSelectedPayment] = useState<Payment | null>(null);
    const [animateReceipt, setAnimateReceipt] = useState(false);
    const [loading, setLoading] = useState(true);
    const [paymentOpen, setPaymentOpen] = useState(false);
    const [toast, setToast] = useState("");

    const selected = useMemo(
        () => invoices.find((invoice) => invoice.id === selectedId) || invoices[0],
        [invoices, selectedId]
    );

    useEffect(() => {
        const timer = window.setTimeout(() => setLoading(false), 350);
        return () => window.clearTimeout(timer);
    }, []);

    const notify = (msg: string) => {
        setToast(msg);
        window.setTimeout(() => setToast(""), 3200);
    };

    const open = (invoice: Invoice) => {
        setSelectedId(invoice.id);
        setLoading(true);
        setScreen("details");
        window.setTimeout(() => setLoading(false), 250);
    };

    const update = (invoice: Invoice) =>
        setInvoices((prev) => prev.map((item) => (item.id === invoice.id ? invoice : item)));

    const handleDuplicate = (invoice: Invoice) => {
        const copy: Invoice = {
            ...invoice,
            id: Date.now(),
            number: `INV-${1049 + invoices.length - seedInvoices.length}`,
            issued: "20/05/2025",
            status: "Draft",
            payments: [],
        };
        setInvoices((prev) => [copy, ...prev]);
        setSelectedId(copy.id);
        notify(`${copy.number} duplicated as Draft`);
    };

    return (
        <div className="invoices-app">
            {screen === "list" ? (
                <InvoiceList
                    invoices={invoices}
                    loading={loading}
                    onNew={() => setScreen("source")}
                    onOpen={open}
                />
            ) : screen === "source" ? (
                <SourcePicker
                    onBack={() => setScreen("list")}
                    onSelect={(index) => {
                        setSelectedSource(index);
                        setScreen("create");
                    }}
                    onBlank={() => {
                        setSelectedSource(null);
                        setScreen("create");
                    }}
                />
            ) : screen === "create" ? (
                <InvoiceCreate
                    source={selectedSource}
                    nextNumber={`INV-${1049 + invoices.length - seedInvoices.length}`}
                    onBack={() => setScreen("source")}
                    onSave={(invoice) => {
                        setInvoices((prev) => [invoice, ...prev]);
                        setSelectedId(invoice.id);
                        setScreen("details");
                        notify(`${invoice.number} saved`);
                    }}
                />
            ) : screen === "receipt" && selectedPayment ? (
                <PaymentReceiptScreen
                    key={`${selected.id}-${selectedPayment.receipt}`}
                    invoice={selected}
                    payment={selectedPayment}
                    animatePrint={animateReceipt}
                    onBack={() => setScreen("details")}
                    onNotify={notify}
                />
            ) : (
                <InvoiceDetails
                    invoice={selected}
                    loading={loading}
                    onBack={() => setScreen("list")}
                    onPayment={() => setPaymentOpen(true)}
                    onReceipt={(payment) => {
                        setSelectedPayment(payment);
                        setAnimateReceipt(false);
                        setScreen("receipt");
                    }}
                    onUpdate={update}
                    onDuplicate={handleDuplicate}
                    onNotify={notify}
                />
            )}
            {paymentOpen && (
                <PaymentSheet
                    invoice={selected}
                    onClose={() => setPaymentOpen(false)}
                    onSave={(payment) => {
                        const next = {
                            ...selected,
                            payments: [...selected.payments, payment],
                            status:
                                payment.amount >= balance(selected)
                                    ? ("Paid" as const)
                                    : ("Partially Paid" as const),
                        };
                        update(next);
                        setSelectedPayment(payment);
                        setAnimateReceipt(true);
                        setPaymentOpen(false);
                        setScreen("receipt");
                        notify("Payment recorded");
                    }}
                />
            )}
            {toast && (
                <div className="toast" role="status">
                    <Icon name="check" size={18} />
                    {toast}
                </div>
            )}
        </div>
    );
}

import { useEffect, useRef, useState, type ChangeEvent, type ReactNode } from "react";
import "./settings.css";
import { useNavigate, type MobilePage } from "./navigation";

type SettingsTab = "details" | "branding" | "defaults" | "notifications";
type IconName =
    | "building"
    | "calendar"
    | "check"
    | "chevron"
    | "customers"
    | "dashboard"
    | "document"
    | "image"
    | "invoice"
    | "jobs"
    | "menu"
    | "more"
    | "notifications"
    | "settings"
    | "upload"
    | "warning"
    | "x";

const tabItems: { id: SettingsTab; label: string; description: string; icon: IconName }[] = [
    {
        id: "details",
        label: "Business details",
        description: "Contact and address",
        icon: "building",
    },
    {
        id: "branding",
        label: "Logo and branding",
        description: "Logo and document preview",
        icon: "image",
    },
    {
        id: "defaults",
        label: "Quote and invoice defaults",
        description: "Tax, payment and notes",
        icon: "document",
    },
    {
        id: "notifications",
        label: "Notification preferences",
        description: "Coming soon",
        icon: "notifications",
    },
];

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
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
        building: (
            <>
                <path d="M3 21h18M6 21V5l6-3 6 3v16M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4" />
            </>
        ),
        calendar: (
            <>
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M16 3v4M8 3v4M3 10h18" />
            </>
        ),
        check: <path d="m5 12 4 4L19 6" />,
        chevron: <path d="m9 18 6-6-6-6" />,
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
        image: (
            <>
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <path d="m21 15-5-5L5 21" />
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
        menu: <path d="M4 7h16M4 12h16M4 17h16" />,
        more: (
            <>
                <circle cx="5" cy="12" r="1" fill="currentColor" stroke="none" />
                <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
                <circle cx="19" cy="12" r="1" fill="currentColor" stroke="none" />
            </>
        ),
        notifications: (
            <>
                <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                <path d="M10 21h4" />
            </>
        ),
        settings: (
            <>
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2h-4V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14H2.8v-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3V2.8h4V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2v4H21a1.7 1.7 0 0 0-1.6 1z" />
            </>
        ),
        upload: (
            <>
                <path d="M12 16V4M7 9l5-5 5 5" />
                <path d="M5 15v4h14v-4" />
            </>
        ),
        warning: (
            <>
                <path d="M10.3 3.7 2.5 18a2 2 0 0 0 1.8 3h15.4a2 2 0 0 0 1.8-3L13.7 3.7a2 2 0 0 0-3.4 0z" />
                <path d="M12 9v4M12 17h.01" />
            </>
        ),
        x: <path d="m6 6 12 12M18 6 6 18" />,
    };
    return <svg {...common}>{paths[name]}</svg>;
}

function Brand() {
    const navigate = useNavigate();
    return (
        <button className="settings-brand" onClick={() => navigate("dashboard")}>
            <span className="settings-brand-mark">
                <img src="/favicon.png" alt="TradieFlow logo" className="settings-brand-img" />
            </span>
            <span>
                Tradie<b>Flow</b>
            </span>
        </button>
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
    variant?: "primary" | "secondary" | "danger" | "ghost";
    loading?: boolean;
    onClick?: () => void;
    type?: "button" | "submit";
}) {
    return (
        <button
            className={`settings-button settings-button-${variant}`}
            type={type}
            onClick={onClick}
            disabled={loading}
        >
            {loading ? <span className="settings-spinner" aria-label="Saving" /> : children}
        </button>
    );
}

function Field({
    label,
    value,
    onChange,
    placeholder,
    helper,
    error,
    type = "text",
    options,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    helper?: string;
    error?: string;
    type?: "text" | "email" | "tel" | "number";
    options?: string[];
}) {
    return (
        <label className={`settings-field ${error ? "has-error" : ""}`}>
            <span>{label}</span>
            {options ? (
                <span className="select-wrap">
                    <select value={value} onChange={(event) => onChange(event.target.value)}>
                        <option value="">Select {label.toLowerCase()}</option>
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
            {(error || helper) && <small>{error || helper}</small>}
        </label>
    );
}

function TextArea({
    label,
    value,
    onChange,
    helper,
}: {
    label: string;
    value: string;
    onChange: (value: string) => void;
    helper?: string;
}) {
    return (
        <label className="settings-field">
            <span>{label}</span>
            <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={4} />
            {helper && <small>{helper}</small>}
        </label>
    );
}

function Toggle({
    checked,
    onChange,
    label,
    description,
}: {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
    description: string;
}) {
    return (
        <label className="toggle-row">
            <span>
                <strong>{label}</strong>
                <small>{description}</small>
            </span>
            <input
                type="checkbox"
                checked={checked}
                onChange={(event) => onChange(event.target.checked)}
            />
            <i aria-hidden="true" />
        </label>
    );
}

function SectionHeading({ title, body, badge }: { title: string; body: string; badge?: string }) {
    return (
        <div className="settings-section-heading">
            <div>
                <h2>{title}</h2>
                <p>{body}</p>
            </div>
            {badge && <span>{badge}</span>}
        </div>
    );
}

function Modal({
    title,
    body,
    destructive,
    confirmLabel,
    onCancel,
    onConfirm,
}: {
    title: string;
    body: string;
    destructive?: boolean;
    confirmLabel: string;
    onCancel: () => void;
    onConfirm: () => void;
}) {
    return (
        <div className="settings-modal-backdrop" onMouseDown={onCancel}>
            <div
                className="settings-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <span className={`modal-icon ${destructive ? "destructive" : ""}`}>
                    <Icon name={destructive ? "warning" : "document"} size={24} />
                </span>
                <h2 id="modal-title">{title}</h2>
                <p>{body}</p>
                <div>
                    <Button variant="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                    <Button variant={destructive ? "danger" : "primary"} onClick={onConfirm}>
                        {confirmLabel}
                    </Button>
                </div>
            </div>
        </div>
    );
}

const initialDetails = {
    businessName: "Hastings Electrical Co.",
    tradeType: "Electrician",
    contactPerson: "John Davidson",
    email: "john@hastingselectrical.com.au",
    phone: "+61 412 345 678",
    street: "18 Clarence Street",
    suburb: "Port Macquarie",
    state: "NSW",
    postcode: "2444",
};

const initialDefaults = {
    gst: true,
    gstRate: "10",
    paymentTerms: "14 days",
    quoteValidity: "30",
    accountName: "Hastings Electrical Co.",
    bsb: "062-000",
    accountNumber: "1234 5678",
    footer: "Thanks for choosing Hastings Electrical Co. We appreciate your business.",
};

function DetailsTab({
    data,
    setData,
    errors,
    loading,
    onSave,
    onCancel,
}: {
    data: typeof initialDetails;
    setData: (data: typeof initialDetails) => void;
    errors: Record<string, string>;
    loading: boolean;
    onSave: () => void;
    onCancel: () => void;
}) {
    const update = (key: keyof typeof data) => (value: string) => setData({ ...data, [key]: value });
    return (
        <>
            <SectionHeading
                title="Business details"
                body="Keep the details shown on your quotes, invoices and customer messages up to date."
            />
            <div className="settings-form-grid">
                <Field
                    label="Business name"
                    value={data.businessName}
                    onChange={update("businessName")}
                    error={errors.businessName}
                />
                <Field
                    label="Trade type"
                    value={data.tradeType}
                    onChange={update("tradeType")}
                    options={["Electrician", "Plumber", "Carpenter", "Painter", "Builder", "Landscaper"]}
                    error={errors.tradeType}
                />
                <Field
                    label="Contact person"
                    value={data.contactPerson}
                    onChange={update("contactPerson")}
                    error={errors.contactPerson}
                />
                <Field
                    label="Business email"
                    value={data.email}
                    onChange={update("email")}
                    type="email"
                    error={errors.email}
                />
                <Field
                    label="Business phone"
                    value={data.phone}
                    onChange={update("phone")}
                    type="tel"
                    helper="Use an Australian mobile or landline number."
                    error={errors.phone}
                />
                <span className="form-grid-spacer" />
                <Field
                    label="Street address"
                    value={data.street}
                    onChange={update("street")}
                    error={errors.street}
                />
                <Field
                    label="Suburb"
                    value={data.suburb}
                    onChange={update("suburb")}
                    error={errors.suburb}
                />
                <Field
                    label="State"
                    value={data.state}
                    onChange={update("state")}
                    options={["ACT", "NSW", "NT", "QLD", "SA", "TAS", "VIC", "WA"]}
                    error={errors.state}
                />
                <Field
                    label="Postcode"
                    value={data.postcode}
                    onChange={update("postcode")}
                    error={errors.postcode}
                />
            </div>
            <div className="settings-form-actions">
                <Button variant="secondary" onClick={onCancel}>
                    Cancel
                </Button>
                <Button loading={loading} onClick={onSave}>
                    Save changes
                </Button>
            </div>
        </>
    );
}

function LogoMark({ compact = false }: { compact?: boolean }) {
    return (
        <span className={`business-logo ${compact ? "compact" : ""}`}>
            <Icon name="building" size={compact ? 18 : 28} />
        </span>
    );
}

function BrandingTab({
    logo,
    businessName,
    onUpload,
    onFile,
    onRemove,
}: {
    logo: string | null;
    businessName: string;
    onUpload: (event: ChangeEvent<HTMLInputElement>) => void;
    onFile: (file: File) => void;
    onRemove: () => void;
}) {
    const fileRef = useRef<HTMLInputElement>(null);
    return (
        <>
            <SectionHeading
                title="Logo and branding"
                body="Add your logo once and we’ll use it across your quotes and invoices."
            />
            <div className="branding-layout">
                <div className="branding-controls">
                    <div className="current-logo-card">
                        <div className="current-logo-preview">
                            {logo ? <img src={logo} alt="Current business logo" /> : <LogoMark />}
                        </div>
                        <div>
                            <strong>Current logo</strong>
                            <span>{logo ? "Custom logo uploaded" : "TradieFlow placeholder"}</span>
                        </div>
                        <div className="logo-actions">
                            <Button variant="secondary" onClick={() => fileRef.current?.click()}>
                                Replace
                            </Button>
                            <Button variant="ghost" onClick={onRemove}>
                                Remove
                            </Button>
                        </div>
                    </div>
                    <label
                        className="upload-area"
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={(event) => {
                            event.preventDefault();
                            const file = event.dataTransfer.files?.[0];
                            if (file) onFile(file);
                        }}
                    >
                        <input ref={fileRef} type="file" accept=".png,.jpg,.jpeg" onChange={onUpload} />
                        <span>
                            <Icon name="upload" size={25} />
                        </span>
                        <strong>Drop your logo here or browse</strong>
                        <small>PNG or JPG · Maximum file size 2MB</small>
                    </label>
                    <div className="upload-tip">
                        <Icon name="check" size={17} />
                        <p>
                            <strong>For the best result</strong>
                            Use a transparent PNG at least 400px wide.
                        </p>
                    </div>
                </div>
                <div className="preview-column">
                    <span className="preview-label">Live quotation preview</span>
                    <div className="quote-paper brand-paper">
                        <div className="quote-paper-header">
                            <div className="quote-brand">
                                {logo ? <img src={logo} alt="" /> : <LogoMark compact />}
                                <strong>{businessName || "Your business name"}</strong>
                            </div>
                            <div>
                                <b>QUOTATION</b>
                                <span>QT-1043</span>
                            </div>
                        </div>
                        <div className="paper-rule" />
                        <div className="paper-meta">
                            <span>
                                <small>PREPARED FOR</small>
                                <b>Coastal Café</b>8 Horton Street
                            </span>
                            <span>
                                <small>ISSUE DATE</small>
                                <b>20/05/2025</b>
                                Valid for 30 days
                            </span>
                        </div>
                        <div className="paper-lines">
                            <i />
                            <i />
                            <i />
                        </div>
                    </div>
                    <p className="preview-caption">
                        Preview only. Your full business details appear on export.
                    </p>
                </div>
            </div>
        </>
    );
}

function DefaultsTab({
    data,
    setData,
    businessName,
    loading,
    onSave,
}: {
    data: typeof initialDefaults;
    setData: (data: typeof initialDefaults) => void;
    businessName: string;
    loading: boolean;
    onSave: () => void;
}) {
    const update = (key: keyof typeof data) => (value: string) => setData({ ...data, [key]: value });
    return (
        <>
            <SectionHeading
                title="Quote and invoice defaults"
                body="Set the defaults applied when you create a new customer document."
            />
            <div className="defaults-layout">
                <div className="defaults-form">
                    <div className="settings-subsection">
                        <h3>Tax and terms</h3>
                        <Toggle
                            checked={data.gst}
                            onChange={(gst) => setData({ ...data, gst })}
                            label="Include GST"
                            description="Add GST to new quotes and invoices."
                        />
                        <div className="settings-form-grid compact-grid">
                            <Field
                                label="GST rate"
                                value={data.gstRate}
                                onChange={update("gstRate")}
                                type="number"
                                helper="Percentage"
                            />
                            <Field
                                label="Payment terms"
                                value={data.paymentTerms}
                                onChange={update("paymentTerms")}
                                options={["Due on receipt", "7 days", "14 days", "30 days"]}
                            />
                            <Field
                                label="Quote validity"
                                value={data.quoteValidity}
                                onChange={update("quoteValidity")}
                                type="number"
                                helper="Number of days"
                            />
                        </div>
                    </div>
                    <div className="settings-subsection">
                        <h3>Payment details</h3>
                        <div className="settings-form-grid compact-grid">
                            <Field
                                label="Bank account name"
                                value={data.accountName}
                                onChange={update("accountName")}
                            />
                            <Field label="BSB" value={data.bsb} onChange={update("bsb")} placeholder="000-000" />
                            <Field
                                label="Account number"
                                value={data.accountNumber}
                                onChange={update("accountNumber")}
                            />
                        </div>
                    </div>
                    <TextArea
                        label="Default footer note"
                        value={data.footer}
                        onChange={update("footer")}
                        helper={`${data.footer.length}/240 characters`}
                    />
                    <div className="settings-form-actions">
                        <Button loading={loading} onClick={onSave}>
                            Save defaults
                        </Button>
                    </div>
                </div>
                <div className="preview-column sticky-preview">
                    <span className="preview-label">Live document preview</span>
                    <div className="quote-paper defaults-paper">
                        <div className="quote-paper-header">
                            <div className="quote-brand">
                                <LogoMark compact />
                                <strong>{businessName || "Your business name"}</strong>
                            </div>
                            <div>
                                <b>QUOTE</b>
                                <span>QT-1043</span>
                            </div>
                        </div>
                        <div className="paper-rule" />
                        <div className="paper-meta">
                            <span>
                                <small>VALID FOR</small>
                                <b>{data.quoteValidity || "0"} days</b>
                            </span>
                            <span>
                                <small>PAYMENT TERMS</small>
                                <b>{data.paymentTerms || "Not set"}</b>
                            </span>
                        </div>
                        <div className="document-table">
                            <span>Description</span>
                            <span>Amount</span>
                            <i />
                            <i />
                            <i />
                            <i />
                        </div>
                        <div className="document-total">
                            <span>Subtotal</span>
                            <b>$1,200.00</b>
                            {data.gst && (
                                <>
                                    <span>GST ({data.gstRate || "0"}%)</span>
                                    <b>$120.00</b>
                                </>
                            )}
                            <strong>Total</strong>
                            <strong>{data.gst ? "$1,320.00" : "$1,200.00"}</strong>
                        </div>
                        <div className="document-footer">
                            <b>Payment details</b>
                            <span>{data.accountName || "Account name"}</span>
                            <span>
                                BSB {data.bsb || "—"} · Acc {data.accountNumber || "—"}
                            </span>
                            <p>{data.footer || "Your footer note will appear here."}</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

function NotificationsTab() {
    return (
        <>
            <SectionHeading
                title="Notification preferences"
                body="Choose when TradieFlow should keep you and your team updated."
                badge="Coming soon"
            />
            <div className="coming-soon-card">
                <span>
                    <Icon name="notifications" size={30} />
                </span>
                <h3>Notification controls are on the way</h3>
                <p>
                    Soon you’ll be able to manage job reminders, quote responses, overdue invoices and team
                    updates from here.
                </p>
                <Button variant="secondary">Notify me when it’s ready</Button>
            </div>
        </>
    );
}

function Settings() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<SettingsTab>("details");
    const [details, setDetails] = useState(initialDetails);
    const [defaults, setDefaults] = useState(initialDefaults);
    const [logo, setLogo] = useState<string | null>(null);
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [dirty, setDirty] = useState(false);
    const [loading, setLoading] = useState(false);
    const [toast, setToast] = useState("");
    const [pendingTab, setPendingTab] = useState<SettingsTab | null>(null);
    const [removeModal, setRemoveModal] = useState(false);
    const [mobileNav, setMobileNav] = useState(false);

    useEffect(() => {
        if (!toast) return;
        const timer = window.setTimeout(() => setToast(""), 2600);
        return () => window.clearTimeout(timer);
    }, [toast]);

    const markDetails = (next: typeof initialDetails) => {
        setDetails(next);
        setDirty(true);
    };
    const markDefaults = (next: typeof initialDefaults) => {
        setDefaults(next);
        setDirty(true);
    };
    const requestTab = (tab: SettingsTab) => {
        if (tab === activeTab) return;
        if (dirty) setPendingTab(tab);
        else setActiveTab(tab);
    };
    const validateDetails = () => {
        const nextErrors: Record<string, string> = {};
        Object.entries(details).forEach(([key, value]) => {
            if (!value.trim()) nextErrors[key] = "This field is required";
        });
        if (details.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) {
            nextErrors.email = "Enter a valid business email";
        }
        if (details.postcode && !/^\d{4}$/.test(details.postcode)) {
            nextErrors.postcode = "Enter a valid 4-digit postcode";
        }
        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };
    const save = (kind = "Business details") => {
        if (activeTab === "details" && !validateDetails()) return;
        setLoading(true);
        window.setTimeout(() => {
            setLoading(false);
            setDirty(false);
            setToast(`${kind} saved`);
        }, 900);
    };
    const uploadFile = (file: File) => {
        if (file.size > 2 * 1024 * 1024) {
            setToast("Logo must be smaller than 2MB");
            return;
        }
        setLogo(URL.createObjectURL(file));
        setDirty(true);
    };
    const upload = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) uploadFile(file);
    };

    return (
        <div className="settings-app">
            <aside className={`app-sidebar ${mobileNav ? "mobile-open" : ""}`}>
                <div className="sidebar-top">
                    <Brand />
                    <button
                        className="mobile-close"
                        onClick={() => setMobileNav(false)}
                        aria-label="Close menu"
                    >
                        <Icon name="x" />
                    </button>
                </div>
                <nav aria-label="Primary navigation">
                    {(
                        [
                            ["Dashboard", "dashboard", "dashboard"],
                            ["Jobs", "jobs", "jobs"],
                            ["Quotes", "document", "quotes"],
                            ["Invoices", "invoice", "invoices"],
                            ["Customers", "customers", "customers"],
                            ["Calendar", "calendar", "calendar"],
                        ] as [string, IconName, MobilePage][]
                    ).map(([label, icon, target]) => (
                        <button
                            key={label}
                            onClick={() => {
                                setMobileNav(false);
                                navigate(target);
                            }}
                        >
                            <Icon name={icon} />
                            <span>{label}</span>
                        </button>
                    ))}
                    <span className="nav-section-label">Workspace</span>
                    <button className="active" onClick={() => setMobileNav(false)}>
                        <Icon name="settings" />
                        <span>Settings</span>
                    </button>
                </nav>
                <div className="sidebar-business">
                    <span>JD</span>
                    <div>
                        <strong>John Davidson</strong>
                        <small>Hastings Electrical Co.</small>
                    </div>
                    <Icon name="more" />
                </div>
            </aside>

            {mobileNav && <button className="nav-scrim" onClick={() => setMobileNav(false)} />}

            <div className="settings-workspace">
                <header className="settings-topbar">
                    <button className="mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open menu">
                        <Icon name="menu" />
                    </button>
                    <div className="settings-breadcrumb">
                        <span>Workspace</span>
                        <Icon name="chevron" size={15} />
                        <strong>Settings</strong>
                    </div>
                    <div className="topbar-actions">
                        <button className="topbar-icon" aria-label="Notifications">
                            <Icon name="notifications" />
                            <i />
                        </button>
                        <span className="topbar-avatar">JD</span>
                    </div>
                </header>

                <main className="settings-main">
                    <div className="settings-page-title">
                        <div>
                            <h1>Business settings</h1>
                            <p>Manage your business identity and document defaults.</p>
                        </div>
                        <span className="autosave-label">
                            <Icon name="check" size={15} />
                            Secure workspace
                        </span>
                    </div>

                    <div className="settings-layout">
                        <aside className="settings-tabs">
                            <span className="tabs-label">Settings</span>
                            {tabItems.map((item) => (
                                <button
                                    key={item.id}
                                    className={activeTab === item.id ? "active" : ""}
                                    onClick={() => requestTab(item.id)}
                                >
                                    <Icon name={item.icon} />
                                    <span>
                                        <strong>{item.label}</strong>
                                        <small>{item.description}</small>
                                    </span>
                                    {activeTab === item.id && <i />}
                                </button>
                            ))}
                        </aside>

                        <label className="settings-tab-select">
                            <span>Settings section</span>
                            <span className="select-wrap">
                                <select
                                    value={activeTab}
                                    onChange={(event) => requestTab(event.target.value as SettingsTab)}
                                >
                                    {tabItems.map((item) => (
                                        <option value={item.id} key={item.id}>
                                            {item.label}
                                        </option>
                                    ))}
                                </select>
                                <Icon name="chevron" size={17} />
                            </span>
                        </label>

                        <section className="settings-panel">
                            {activeTab === "details" && (
                                <DetailsTab
                                    data={details}
                                    setData={markDetails}
                                    errors={errors}
                                    loading={loading}
                                    onSave={() => save()}
                                    onCancel={() => {
                                        setDetails(initialDetails);
                                        setErrors({});
                                        setDirty(false);
                                    }}
                                />
                            )}
                            {activeTab === "branding" && (
                                <BrandingTab
                                    logo={logo}
                                    businessName={details.businessName}
                                    onUpload={upload}
                                    onFile={uploadFile}
                                    onRemove={() => setRemoveModal(true)}
                                />
                            )}
                            {activeTab === "defaults" && (
                                <DefaultsTab
                                    data={defaults}
                                    setData={markDefaults}
                                    businessName={details.businessName}
                                    loading={loading}
                                    onSave={() => save("Quote and invoice defaults")}
                                />
                            )}
                            {activeTab === "notifications" && <NotificationsTab />}
                        </section>
                    </div>
                </main>
            </div>

            {pendingTab && (
                <Modal
                    title="Discard unsaved changes?"
                    body="You have changes that haven’t been saved. If you leave this section, those changes will be lost."
                    confirmLabel="Discard changes"
                    onCancel={() => setPendingTab(null)}
                    onConfirm={() => {
                        setDirty(false);
                        setActiveTab(pendingTab);
                        setPendingTab(null);
                    }}
                />
            )}
            {removeModal && (
                <Modal
                    title="Remove business logo?"
                    body="Your logo will no longer appear on new quotes and invoices. You can upload another logo at any time."
                    destructive
                    confirmLabel="Remove logo"
                    onCancel={() => setRemoveModal(false)}
                    onConfirm={() => {
                        setLogo(null);
                        setRemoveModal(false);
                        setDirty(true);
                        setToast("Logo removed");
                    }}
                />
            )}
            {toast && (
                <div className="settings-toast" role="status">
                    <span>
                        <Icon name="check" size={17} />
                    </span>
                    <div>
                        <strong>{toast}</strong>
                        <small>Your changes are up to date.</small>
                    </div>
                    <button onClick={() => setToast("")} aria-label="Dismiss">
                        <Icon name="x" size={17} />
                    </button>
                </div>
            )}
            <nav className="settings-bottom-nav" aria-label="Main navigation">
                {(
                    [
                        ["Dashboard", "dashboard", "dashboard"],
                        ["Jobs", "jobs", "jobs"],
                        ["Quotes", "document", "quotes"],
                        ["Invoices", "invoice", "invoices"],
                        ["Customers", "customers", "customers"],
                        ["Settings", "more", "settings"],
                    ] as [string, IconName, MobilePage][]
                ).map(([label, icon, target]) => (
                    <button
                        className={label === "Settings" ? "active" : ""}
                        key={label}
                        onClick={() => navigate(target)}
                    >
                        <Icon name={icon} />
                        <span>{label}</span>
                    </button>
                ))}
            </nav>
        </div>
    );
}

export default Settings;

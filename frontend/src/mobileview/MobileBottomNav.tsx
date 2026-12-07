import { useEffect, useState, type ReactNode } from "react";
import {
    Briefcase,
    Calendar,
    Check,
    ChevronRight,
    FileText,
    LayoutGrid,
    MoreHorizontal,
    ReceiptText,
    Settings,
    Users,
} from "lucide-react";
import type { MobilePage } from "./navigation";
import "./MobileBottomNav.css";

type NavItem = {
    id: MobilePage;
    label: string;
    icon: ReactNode;
};

type MoreItem = NavItem & {
    subtitle: string;
};

const ICON_PROPS = {
    size: 20,
    strokeWidth: 1.9,
    "aria-hidden": true as const,
};

const PRIMARY_TABS: NavItem[] = [
    { id: "dashboard", label: "Dashboard", icon: <LayoutGrid {...ICON_PROPS} /> },
    { id: "jobs", label: "Jobs", icon: <Briefcase {...ICON_PROPS} /> },
    { id: "quotes", label: "Quotes", icon: <FileText {...ICON_PROPS} /> },
    { id: "invoices", label: "Invoices", icon: <ReceiptText {...ICON_PROPS} /> },
];

const MORE_ITEMS: MoreItem[] = [
    {
        id: "customers",
        label: "Customers",
        subtitle: "Clients & contact history",
        icon: <Users size={18} strokeWidth={1.9} aria-hidden="true" />,
    },
    {
        id: "calendar",
        label: "Calendar",
        subtitle: "Schedule & week agenda",
        icon: <Calendar size={18} strokeWidth={1.9} aria-hidden="true" />,
    },
    {
        id: "settings",
        label: "Settings",
        subtitle: "Business, branding & account",
        icon: <Settings size={18} strokeWidth={1.9} aria-hidden="true" />,
    },
];

export default function MobileBottomNav({
    activePage,
    visible,
    onNavigate,
}: {
    activePage: MobilePage;
    visible: boolean;
    onNavigate: (page: MobilePage) => void;
}) {
    const [moreOpen, setMoreOpen] = useState(false);

    useEffect(() => {
        setMoreOpen(false);
    }, [activePage, visible]);

    useEffect(() => {
        if (!moreOpen) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setMoreOpen(false);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [moreOpen]);

    if (!visible) return null;

    const isMoreActive = MORE_ITEMS.some((item) => item.id === activePage) || moreOpen;

    return (
        <>
            {moreOpen && (
                <>
                    <div
                        className="mobile-more-backdrop"
                        onClick={() => setMoreOpen(false)}
                        aria-hidden="true"
                    />
                    <div
                        className="mobile-more-popup"
                        role="menu"
                        aria-label="More navigation options"
                    >
                        <div className="mobile-more-header">More</div>
                        <div className="mobile-more-list">
                            {MORE_ITEMS.map((item) => {
                                const isCurrent = activePage === item.id;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        role="menuitem"
                                        className={`mobile-more-item ${isCurrent ? "active" : ""}`}
                                        onClick={() => {
                                            setMoreOpen(false);
                                            onNavigate(item.id);
                                        }}
                                    >
                                        <span className="mobile-more-icon">{item.icon}</span>
                                        <span className="mobile-more-copy">
                                            <strong>{item.label}</strong>
                                            <small>{item.subtitle}</small>
                                        </span>
                                        {isCurrent ? (
                                            <span className="mobile-more-check">
                                                <Check size={16} strokeWidth={2.2} aria-hidden="true" />
                                            </span>
                                        ) : (
                                            <span className="mobile-more-chevron">
                                                <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
                                            </span>
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </>
            )}

            <nav className="mobile-bottom-nav" aria-label="Main navigation">
                {PRIMARY_TABS.map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        className={activePage === tab.id ? "active" : ""}
                        aria-current={activePage === tab.id ? "page" : undefined}
                        onClick={() => {
                            setMoreOpen(false);
                            onNavigate(tab.id);
                        }}
                    >
                        {tab.icon}
                        <span>{tab.label}</span>
                    </button>
                ))}
                <button
                    type="button"
                    className={isMoreActive ? "active" : ""}
                    aria-expanded={moreOpen}
                    aria-haspopup="menu"
                    onClick={() => setMoreOpen((prev) => !prev)}
                >
                    <MoreHorizontal {...ICON_PROPS} />
                    <span>More</span>
                </button>
            </nav>
        </>
    );
}

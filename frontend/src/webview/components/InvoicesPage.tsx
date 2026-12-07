import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AlertCircle, ArrowUpDown, Ban, Pencil, RotateCcw, Send } from "lucide-react";
import { ReceiptPrinter, useReceiptPrintStage } from "../../components/ReceiptPrinter";
import "./InvoicesPage.css";

export type InvoiceStatus =
  | "Draft"
  | "Sent"
  | "Partially Paid"
  | "Paid"
  | "Overdue"
  | "Cancelled";

export type InvoiceLineItem = {
  id: number;
  description: string;
  qty: number;
  price: number;
  type: "Labour" | "Material";
};

export type PaymentMethod = "Bank transfer" | "Cash" | "Card" | "Other";

export type InvoicePayment = {
  id: number;
  receiptNumber: string;
  date: string; // DD/MM/YYYY
  amount: number;
  method: PaymentMethod;
  note: string;
};

export type InvoiceActivity = {
  id: number;
  type: "created" | "sent" | "viewed" | "paid" | "overdue";
  text: string;
  time: string;
};

export type InvoiceRecord = {
  id: number;
  number: string;
  customer: string;
  initials: string;
  email: string;
  phone: string;
  address: string;
  job: string;
  quoteNumber?: string;
  issued: string; // DD/MM/YYYY
  dueDate: string; // DD/MM/YYYY
  paymentTerms: "7 days" | "14 days" | "30 days";
  status: InvoiceStatus;
  overdueDays?: number;
  notes: string;
  lines: InvoiceLineItem[];
  payments: InvoicePayment[];
  activity: InvoiceActivity[];
};

type SortKey = "number" | "customer" | "issued" | "dueDate" | "total" | "balance" | "status";
type PreviewState = "populated" | "loading" | "empty";

const STATUS_TABS: ReadonlyArray<"All" | InvoiceStatus> = [
  "All",
  "Draft",
  "Sent",
  "Partially Paid",
  "Paid",
  "Overdue",
  "Cancelled",
];

const PRESET_SOURCES = [
  {
    id: "Q-1082",
    label: "Q-1082 · J-1058 Switchboard upgrade (Sarah Mitchell)",
    customer: "Sarah Mitchell",
    initials: "SM",
    email: "sarah.mitchell@email.com",
    phone: "0419 552 814",
    address: "14 Horton St, Port Macquarie NSW 2444",
    job: "J-1058 · Switchboard upgrade",
    quoteNumber: "Q-1082",
    lines: [
      { id: 1, description: "Supply and install switchboard", qty: 1, price: 980, type: "Labour" as const },
      { id: 2, description: "RCBO safety switches", qty: 5, price: 74, type: "Material" as const },
    ],
  },
  {
    id: "J-1054",
    label: "J-1054 · Hot water element replacement (Robert Bennett)",
    customer: "Robert Bennett",
    initials: "RB",
    email: "r.bennett@email.com",
    phone: "0423 118 409",
    address: "88 Hastings River Dr, Port Macquarie NSW 2444",
    job: "J-1054 · Hot water element replacement",
    quoteNumber: undefined,
    lines: [
      { id: 1, description: "Hot water element diagnostic & swap", qty: 2, price: 115, type: "Labour" as const },
      { id: 2, description: "3.6kW copper thermostat kit", qty: 1, price: 165, type: "Material" as const },
    ],
  },
];

const INITIAL_INVOICES: InvoiceRecord[] = [
  {
    id: 1042,
    number: "INV-1042",
    customer: "David Smith",
    initials: "DS",
    email: "d.smith@email.com",
    phone: "0412 345 678",
    address: "12 Smith Rd, Port Macquarie NSW 2444",
    job: "J-1048 · Switchboard upgrade",
    quoteNumber: "Q-1079",
    issued: "18/11/2026",
    dueDate: "25/11/2026",
    paymentTerms: "7 days",
    status: "Overdue",
    overdueDays: 12,
    notes: "Thank you for choosing John's Electrical. Please reference INV-1042 on EFT transfer.",
    lines: [
      { id: 1, description: "Supply & install 3-phase switchboard", qty: 1, price: 1450, type: "Labour" },
      { id: 2, description: "RCBO safety switches & DIN rail kit", qty: 5, price: 110, type: "Material" },
      { id: 3, description: "Testing, tagging & NSW compliance cert", qty: 4, price: 100, type: "Labour" },
    ],
    payments: [
      { id: 1, receiptNumber: "REC-1042-01", date: "26/11/2026", amount: 1980, method: "Bank transfer", note: "Deposit 75% (Ref INV-1042)" },
    ],
    activity: [
      { id: 1, type: "overdue", text: "Invoice marked overdue ($660.00 owing)", time: "25/11/2026" },
      { id: 2, type: "paid", text: "Partial payment $1,980.00 (Bank transfer)", time: "26/11/2026" },
      { id: 3, type: "viewed", text: "Viewed by David Smith", time: "19/11/2026" },
      { id: 4, type: "sent", text: "Sent to d.smith@email.com", time: "18/11/2026" },
      { id: 5, type: "created", text: "Created from Job J-1048", time: "18/11/2026" },
    ],
  },
  {
    id: 1041,
    number: "INV-1041",
    customer: "Sarah Mitchell",
    initials: "SM",
    email: "sarah.mitchell@email.com",
    phone: "0419 552 814",
    address: "14 Horton St, Port Macquarie NSW 2444",
    job: "J-1045 · Ceiling fan install",
    issued: "20/11/2026",
    dueDate: "27/11/2026",
    paymentTerms: "7 days",
    status: "Overdue",
    overdueDays: 10,
    notes: "Payment terms: 7 days from invoice date.",
    lines: [
      { id: 1, description: "Install 2x DC ceiling fans & wall controllers", qty: 4, price: 120, type: "Labour" },
      { id: 2, description: "Clipsal isolator & cabling kit", qty: 2, price: 160, type: "Material" },
    ],
    payments: [],
    activity: [
      { id: 1, type: "overdue", text: "Invoice marked overdue ($880.00 owing)", time: "27/11/2026" },
      { id: 2, type: "sent", text: "Sent to sarah.mitchell@email.com", time: "20/11/2026" },
      { id: 3, type: "created", text: "Created from Job J-1045", time: "20/11/2026" },
    ],
  },
  {
    id: 1040,
    number: "INV-1040",
    customer: "Robert Bennett",
    initials: "RB",
    email: "r.bennett@email.com",
    phone: "0423 118 409",
    address: "88 Hastings River Dr, Port Macquarie NSW 2444",
    job: "J-1042 · Hot water element",
    issued: "29/11/2026",
    dueDate: "13/12/2026",
    paymentTerms: "14 days",
    status: "Partially Paid",
    notes: "50% deposit received on site.",
    lines: [
      { id: 1, description: "Hot water tariff circuit & element upgrade", qty: 5, price: 140, type: "Labour" },
      { id: 2, description: "3.6kW element & 20A RCBO", qty: 1, price: 600, type: "Material" },
    ],
    payments: [{ id: 1, receiptNumber: "REC-1040-01", date: "30/11/2026", amount: 715, method: "Card", note: "On-site Square terminal" }],
    activity: [
      { id: 1, type: "paid", text: "Partial payment $715.00 (Card)", time: "30/11/2026" },
      { id: 2, type: "sent", text: "Sent to r.bennett@email.com", time: "29/11/2026" },
      { id: 3, type: "created", text: "Created from Job J-1042", time: "29/11/2026" },
    ],
  },
  {
    id: 1039,
    number: "INV-1039",
    customer: "Emma Chen",
    initials: "EC",
    email: "emma.chen@email.com",
    phone: "0431 704 221",
    address: "5 Lake Rd, Port Macquarie NSW 2444",
    job: "J-1039 · RCD safety check",
    issued: "01/12/2026",
    dueDate: "15/12/2026",
    paymentTerms: "14 days",
    status: "Sent",
    notes: "Annual rental safety compliance check.",
    lines: [{ id: 1, description: "Full RCD & smoke alarm compliance test", qty: 3, price: 150, type: "Labour" }],
    payments: [],
    activity: [
      { id: 1, type: "viewed", text: "Viewed by Emma Chen", time: "02/12/2026" },
      { id: 2, type: "sent", text: "Sent to emma.chen@email.com", time: "01/12/2026" },
      { id: 3, type: "created", text: "Created from Job J-1039", time: "01/12/2026" },
    ],
  },
  {
    id: 1038,
    number: "INV-1038",
    customer: "Mark Thompson",
    initials: "MT",
    email: "m.thompson@email.com",
    phone: "0408 612 990",
    address: "29 Settlement Point Rd, Port Macquarie NSW 2444",
    job: "J-1036 · Shed sub-board",
    issued: "22/11/2026",
    dueDate: "06/12/2026",
    paymentTerms: "14 days",
    status: "Paid",
    notes: "Paid in full. Thank you.",
    lines: [
      { id: 1, description: "Trenching & 16mm armoured sub-main", qty: 1, price: 1850, type: "Labour" },
      { id: 2, description: "6-way IP65 sub-board & breakers", qty: 1, price: 1050, type: "Material" },
    ],
    payments: [{ id: 1, receiptNumber: "REC-1038-01", date: "04/12/2026", amount: 3190, method: "Bank transfer", note: "EFT settled in full" }],
    activity: [
      { id: 1, type: "paid", text: "Payment $3,190.00 recorded (Bank transfer)", time: "04/12/2026" },
      { id: 2, type: "sent", text: "Sent to m.thompson@email.com", time: "22/11/2026" },
      { id: 3, type: "created", text: "Created from Job J-1036", time: "22/11/2026" },
    ],
  },
  {
    id: 1037,
    number: "INV-1037",
    customer: "Olivia Harris",
    initials: "OH",
    email: "olivia.harris@email.com",
    phone: "0417 229 305",
    address: "41 Pacific Dr, Port Macquarie NSW 2444",
    job: "J-1033 · Kitchen downlights",
    issued: "05/12/2026",
    dueDate: "19/12/2026",
    paymentTerms: "14 days",
    status: "Draft",
    notes: "Draft ready to review and send.",
    lines: [
      { id: 1, description: "Cut & wire 10x LED downlights", qty: 5, price: 130, type: "Labour" },
      { id: 2, description: "Atom 9W tri-colour LED downlights", qty: 10, price: 45, type: "Material" },
    ],
    payments: [],
    activity: [{ id: 1, type: "created", text: "Draft created from Job J-1033", time: "05/12/2026" }],
  },
  {
    id: 1035,
    number: "INV-1035",
    customer: "Liam O'Connor",
    initials: "LO",
    email: "liam.oconnor@email.com",
    phone: "0428 403 117",
    address: "7 Flynn St, Port Macquarie NSW 2444",
    job: "J-1028 · Patio powerpoint",
    issued: "14/11/2026",
    dueDate: "28/11/2026",
    paymentTerms: "14 days",
    status: "Cancelled",
    notes: "Cancelled and reissued under INV-1036.",
    lines: [{ id: 1, description: "Install weatherproof double GPO", qty: 1, price: 550, type: "Labour" }],
    payments: [],
    activity: [
      { id: 1, type: "created", text: "Invoice cancelled", time: "15/11/2026" },
      { id: 2, type: "created", text: "Created from Job J-1028", time: "14/11/2026" },
    ],
  },
  {
    id: 1034,
    number: "INV-1034",
    customer: "Tom Williams",
    initials: "TW",
    email: "tom.williams@email.com",
    phone: "0411 982 340",
    address: "19 Gordon St, Port Macquarie NSW 2444",
    job: "J-1026 · Outdoor lighting",
    issued: "12/11/2026",
    dueDate: "26/11/2026",
    paymentTerms: "14 days",
    status: "Paid",
    notes: "Paid on receipt.",
    lines: [{ id: 1, description: "Garden sensor floodlights install", qty: 3, price: 210, type: "Labour" }],
    payments: [{ id: 1, receiptNumber: "REC-1034-01", date: "18/11/2026", amount: 693, method: "Cash", note: "Cash on completion" }],
    activity: [{ id: 1, type: "paid", text: "Payment $693.00 recorded (Cash)", time: "18/11/2026" }],
  },
  {
    id: 1033,
    number: "INV-1033",
    customer: "Amanda Hughes",
    initials: "AH",
    email: "amanda.h@email.com",
    phone: "0402 775 812",
    address: "64 Koala St, Port Macquarie NSW 2444",
    job: "J-1023 · Home office GPOs",
    issued: "10/11/2026",
    dueDate: "24/11/2026",
    paymentTerms: "14 days",
    status: "Paid",
    notes: "Paid via EFT.",
    lines: [{ id: 1, description: "2x quad GPOs & Cat6 data drops", qty: 4, price: 185, type: "Labour" }],
    payments: [{ id: 1, receiptNumber: "REC-1033-01", date: "19/11/2026", amount: 814, method: "Bank transfer", note: "EFT settled" }],
    activity: [{ id: 1, type: "paid", text: "Payment $814.00 recorded (Bank transfer)", time: "19/11/2026" }],
  },
  {
    id: 1032,
    number: "INV-1032",
    customer: "Chloe Fraser",
    initials: "CF",
    email: "chloe.fraser@email.com",
    phone: "0439 102 664",
    address: "33 Lighthouse Rd, Port Macquarie NSW 2444",
    job: "J-1021 · Surge arrester",
    issued: "03/12/2026",
    dueDate: "17/12/2026",
    paymentTerms: "14 days",
    status: "Sent",
    notes: "Includes Hager surge protection device.",
    lines: [{ id: 1, description: "Type 2 surge protection installation", qty: 1, price: 420, type: "Material" }],
    payments: [],
    activity: [{ id: 1, type: "sent", text: "Sent to chloe.fraser@email.com", time: "03/12/2026" }],
  },
  {
    id: 1031,
    number: "INV-1031",
    customer: "Nathan Reid",
    initials: "NR",
    email: "n.reid@email.com",
    phone: "0414 820 550",
    address: "102 Granite St, Port Macquarie NSW 2444",
    job: "J-1018 · EV charger circuit",
    issued: "02/12/2026",
    dueDate: "16/12/2026",
    paymentTerms: "14 days",
    status: "Partially Paid",
    notes: "Deposit paid before commissioning.",
    lines: [{ id: 1, description: "32A single-phase EV charger circuit", qty: 1, price: 1600, type: "Labour" }],
    payments: [{ id: 1, receiptNumber: "REC-1031-01", date: "03/12/2026", amount: 880, method: "Bank transfer", note: "50% deposit" }],
    activity: [{ id: 1, type: "paid", text: "Partial payment $880.00 (Bank transfer)", time: "03/12/2026" }],
  },
  {
    id: 1030,
    number: "INV-1030",
    customer: "Grace Kelly",
    initials: "GK",
    email: "grace.k@email.com",
    phone: "0421 449 901",
    address: "8 Clarence St, Port Macquarie NSW 2444",
    job: "J-1015 · Rangehood isolator",
    issued: "06/12/2026",
    dueDate: "20/12/2026",
    paymentTerms: "14 days",
    status: "Draft",
    notes: "Awaiting final material receipt check.",
    lines: [{ id: 1, description: "Hardwire rangehood & isolation switch", qty: 1, price: 320, type: "Labour" }],
    payments: [],
    activity: [{ id: 1, type: "created", text: "Draft created from Job J-1015", time: "06/12/2026" }],
  },
];

function moneyFmt(val: number): string {
  return `$${val.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

function calcInvoiceTotals(inv: Pick<InvoiceRecord, "lines" | "payments">) {
  const subtotal = inv.lines.reduce((s, l) => s + l.qty * l.price, 0);
  const gst = Math.round(subtotal * 0.1 * 100) / 100;
  const total = Math.round((subtotal + gst) * 100) / 100;
  const paid = Math.round(inv.payments.reduce((s, p) => s + p.amount, 0) * 100) / 100;
  const balance = Math.max(0, Math.round((total - paid) * 100) / 100);
  return { subtotal, gst, total, paid, balance };
}

function parseDdMmYyyy(str: string): number {
  const [dd, mm, yyyy] = str.split("/").map(Number);
  return new Date(yyyy || 2026, (mm || 1) - 1, dd || 1).getTime();
}

function toIsoDate(ddmmyyyy: string): string {
  const [dd, mm, yyyy] = ddmmyyyy.split("/");
  return `${yyyy}-${mm}-${dd}`;
}

function fromIsoDate(iso: string): string {
  if (!iso) return "07/12/2026";
  const [yyyy, mm, dd] = iso.split("-");
  return `${dd}/${mm}/${yyyy}`;
}

export function InvoiceStatusChip({
  status,
  overdueDays,
}: {
  status: InvoiceStatus;
  overdueDays?: number;
}) {
  const cls = status.toLowerCase().replace(/\s+/g, "-");
  const icon =
    status === "Draft" ? (
      <Pencil size={13} aria-hidden="true" />
    ) : status === "Sent" ? (
      <Send size={13} aria-hidden="true" />
    ) : status === "Partially Paid" ? (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    ) : status === "Paid" ? (
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ) : status === "Overdue" ? (
      <AlertCircle size={13} aria-hidden="true" />
    ) : (
      <Ban size={13} aria-hidden="true" />
    );

  const label = status === "Overdue" && overdueDays ? `Overdue ${overdueDays} days` : status;
  return (
    <span className={`inv-status-chip ${cls}`}>
      {icon}
      {label}
    </span>
  );
}

function InvoiceTableSkeleton() {
  return (
    <div className="quotes-table-wrap" aria-busy="true" aria-label="Loading invoices">
      <table className="invoices-table">
        <thead>
          <tr>
            <th>Invoice no.</th>
            <th>Customer</th>
            <th>Job</th>
            <th>Issued</th>
            <th>Due date</th>
            <th className="num">Total</th>
            <th className="num">Balance owing</th>
            <th>Status</th>
            <th className="num">Actions</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: 7 }).map((_, idx) => (
            <tr key={idx}>
              <td><span className="inv-skeleton-block" style={{ width: 76 }} /></td>
              <td><span className="inv-skeleton-block" style={{ width: 132 }} /></td>
              <td><span className="inv-skeleton-block" style={{ width: 184 }} /></td>
              <td><span className="inv-skeleton-block" style={{ width: 78 }} /></td>
              <td><span className="inv-skeleton-block" style={{ width: 78 }} /></td>
              <td className="num"><span className="inv-skeleton-block" style={{ width: 76, marginLeft: "auto" }} /></td>
              <td className="num"><span className="inv-skeleton-block" style={{ width: 76, marginLeft: "auto" }} /></td>
              <td><span className="inv-skeleton-block inv-skeleton-chip" /></td>
              <td className="num"><span className="inv-skeleton-block" style={{ width: 102, height: 28, marginLeft: "auto" }} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export interface InvoicesPageProps {
  renderIcon: (name: any, size?: number) => ReactNode;
  renderDocumentPaper: (props: {
    customer: string;
    customerAddress?: string;
    lines: InvoiceLineItem[];
    docType: string;
    docNumber: string;
    issued: string;
    dueLabel: string;
    validity: string;
    alreadyPaid?: number;
    balanceDue?: number;
    isOverdue?: boolean;
    paymentTerms?: string;
    notes?: string;
    compact?: boolean;
  }) => ReactNode;
  renderLineItemsEditor: (props: {
    lines: InvoiceLineItem[];
    onChange: (next: InvoiceLineItem[]) => void;
  }) => ReactNode;
  startCreateOpen?: boolean;
  onConsumeStartCreate?: () => void;
  onNavigateToJobs?: () => void;
}

export default function InvoicesPage({
  renderIcon,
  renderDocumentPaper,
  renderLineItemsEditor,
  startCreateOpen,
  onConsumeStartCreate,
  onNavigateToJobs,
}: InvoicesPageProps) {
  const [invoices, setInvoices] = useState<InvoiceRecord[]>(INITIAL_INVOICES);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | InvoiceStatus>("All");
  const [dateRange, setDateRange] = useState<"all" | "nov-dec" | "14d">("nov-dec");
  const [previewState, setPreviewState] = useState<PreviewState>("populated");
  const [sortKey, setSortKey] = useState<SortKey>("number");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [page, setPage] = useState(1);

  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState<InvoiceRecord | null>(null);
  const [paymentTarget, setPaymentTarget] = useState<InvoiceRecord | null>(null);
  const [shareTarget, setShareTarget] = useState<{
    invoice: InvoiceRecord;
    mode: "share" | "reminder";
  } | null>(null);
  const [receiptTarget, setReceiptTarget] = useState<{
    invoiceId: number;
    paymentId: number;
    animate?: boolean;
  } | null>(null);
  const [toast, setToast] = useState<{ message: string; receiptAction?: { invoiceId: number; paymentId: number } } | null>(null);

  useEffect(() => {
    if (startCreateOpen) {
      setEditingInvoice(null);
      setDrawerOpen(true);
      onConsumeStartCreate?.();
    }
  }, [startCreateOpen, onConsumeStartCreate]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (receiptTarget) setReceiptTarget(null);
        else if (paymentTarget) setPaymentTarget(null);
        else if (shareTarget) setShareTarget(null);
        else if (drawerOpen) setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [receiptTarget, paymentTarget, shareTarget, drawerOpen]);

  const showToast = (
    message: string,
    receiptAction?: { invoiceId: number; paymentId: number }
  ) => {
    setToast({ message, receiptAction });
    window.setTimeout(() => setToast(null), receiptAction ? 6000 : 3500);
  };

  const selectedInvoice = useMemo(
    () => invoices.find((inv) => inv.id === selectedId) ?? null,
    [invoices, selectedId]
  );

  const statusCounts = useMemo(() => {
    const counts: Record<string, number> = { All: invoices.length };
    for (const st of STATUS_TABS) {
      if (st !== "All") counts[st] = invoices.filter((i) => i.status === st).length;
    }
    return counts;
  }, [invoices]);

  const filteredSorted = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = invoices.filter((inv) => {
      if (statusFilter !== "All" && inv.status !== statusFilter) return false;
      if (dateRange === "14d" && parseDdMmYyyy(inv.issued) < parseDdMmYyyy("23/11/2026")) {
        return false;
      }
      if (dateRange === "nov-dec" && parseDdMmYyyy(inv.issued) < parseDdMmYyyy("01/11/2026")) {
        return false;
      }
      if (!q) return true;
      return `${inv.number} ${inv.customer} ${inv.job} ${inv.address}`.toLowerCase().includes(q);
    });

    return [...list].sort((a, b) => {
      const ta = calcInvoiceTotals(a);
      const tb = calcInvoiceTotals(b);
      let cmp = 0;
      if (sortKey === "number") cmp = a.number.localeCompare(b.number);
      else if (sortKey === "customer") cmp = a.customer.localeCompare(b.customer);
      else if (sortKey === "issued") cmp = parseDdMmYyyy(a.issued) - parseDdMmYyyy(b.issued);
      else if (sortKey === "dueDate") cmp = parseDdMmYyyy(a.dueDate) - parseDdMmYyyy(b.dueDate);
      else if (sortKey === "total") cmp = ta.total - tb.total;
      else if (sortKey === "balance") cmp = ta.balance - tb.balance;
      else if (sortKey === "status") cmp = a.status.localeCompare(b.status);
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [invoices, query, statusFilter, dateRange, sortKey, sortDir]);

  const pageSize = 7;
  const pageCount = Math.max(1, Math.ceil(filteredSorted.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const pagedRows = filteredSorted.slice((safePage - 1) * pageSize, safePage * pageSize);

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const handleSaveInvoice = (draft: InvoiceRecord, openShareAfter: boolean) => {
    setInvoices((prev) => {
      const exists = prev.some((i) => i.id === draft.id);
      return exists ? prev.map((i) => (i.id === draft.id ? draft : i)) : [draft, ...prev];
    });
    setDrawerOpen(false);
    setEditingInvoice(null);
    if (openShareAfter) {
      setShareTarget({ invoice: draft, mode: "share" });
    } else {
      showToast(`Invoice ${draft.number} saved`);
    }
  };

  const handleRecordPayment = (
    inv: InvoiceRecord,
    payment: Omit<InvoicePayment, "id" | "receiptNumber">
  ) => {
    const paymentId = Date.now();
    const receiptNumber = `REC-${inv.number.replace("INV-", "")}-0${inv.payments.length + 1}`;
    const createdPayment: InvoicePayment = { id: paymentId, receiptNumber, ...payment };
    setInvoices((prev) =>
      prev.map((item) => {
        if (item.id !== inv.id) return item;
        const nextPayments = [createdPayment, ...item.payments];
        const nextTotals = calcInvoiceTotals({ lines: item.lines, payments: nextPayments });
        const nextStatus: InvoiceStatus =
          nextTotals.balance <= 0 ? "Paid" : "Partially Paid";
        return {
          ...item,
          status: nextStatus,
          overdueDays: nextTotals.balance <= 0 ? undefined : item.overdueDays,
          payments: nextPayments,
          activity: [
            {
              id: paymentId + 1,
              type: "paid",
              text:
                nextTotals.balance <= 0
                  ? `Payment ${moneyFmt(payment.amount)} recorded (${payment.method}) · Receipt ${receiptNumber}`
                  : `Partial payment ${moneyFmt(payment.amount)} recorded (${payment.method}) · Receipt ${receiptNumber}`,
              time: payment.date,
            },
            ...item.activity,
          ],
        };
      })
    );
    const prevTotals = calcInvoiceTotals(inv);
    const remaining = Math.max(0, prevTotals.balance - payment.amount);
    setPaymentTarget(null);
    setReceiptTarget({ invoiceId: inv.id, paymentId, animate: true });
    showToast(
      remaining <= 0 ? "Payment recorded. Invoice paid." : "Payment recorded",
      { invoiceId: inv.id, paymentId }
    );
  };

  const handleSendShareOrReminder = (
    inv: InvoiceRecord,
    mode: "share" | "reminder",
    channel: "email" | "sms",
    recipient: string
  ) => {
    setInvoices((prev) =>
      prev.map((item) =>
        item.id !== inv.id
          ? item
          : {
              ...item,
              status: mode === "share" && item.status === "Draft" ? "Sent" : item.status,
              activity: [
                {
                  id: Date.now(),
                  type: "sent",
                  text:
                    mode === "share"
                      ? `Invoice shared via ${channel.toUpperCase()} to ${recipient}`
                      : `Payment reminder sent via ${channel.toUpperCase()} to ${recipient}`,
                  time: "07/12/2026",
                },
                ...item.activity,
              ],
            }
      )
    );
    setShareTarget(null);
    showToast(mode === "share" ? `Invoice ${inv.number} shared` : `Reminder sent to ${inv.customer}`);
  };

  const handleShareReceipt = (
    inv: InvoiceRecord,
    payment: InvoicePayment,
    channel: "email" | "sms",
    recipient: string
  ) => {
    setInvoices((prev) =>
      prev.map((item) =>
        item.id !== inv.id
          ? item
          : {
              ...item,
              activity: [
                {
                  id: Date.now(),
                  type: "sent",
                  text: `Receipt ${payment.receiptNumber} shared via ${channel.toUpperCase()} to ${recipient}`,
                  time: "07/12/2026",
                },
                ...item.activity,
              ],
            }
      )
    );
    setReceiptTarget(null);
    showToast(`Receipt ${payment.receiptNumber} shared via ${channel.toUpperCase()}`);
  };

  const activeReceipt = useMemo(() => {
    if (!receiptTarget) return null;
    const inv = invoices.find((i) => i.id === receiptTarget.invoiceId);
    const pay = inv?.payments.find((p) => p.id === receiptTarget.paymentId);
    return inv && pay ? { invoice: inv, payment: pay, animate: Boolean(receiptTarget.animate) } : null;
  }, [receiptTarget, invoices]);

  // === SCREEN 3 & 5: INVOICE DETAILS PAGE ===
  if (selectedInvoice) {
    const totals = calcInvoiceTotals(selectedInvoice);
    const isOverdue = selectedInvoice.status === "Overdue";
    const canPay =
      selectedInvoice.status !== "Paid" && selectedInvoice.status !== "Cancelled" && totals.balance > 0;

    return (
      <main className="invoice-details-page">
        <button className="customer-back" onClick={() => setSelectedId(null)}>
          {renderIcon("chevron", 15)} Invoices
        </button>

        <header className="card inv-detail-header-card">
          <div className="inv-detail-title-group">
            <div className="inv-detail-title-row">
              <h1>{selectedInvoice.number}</h1>
              <InvoiceStatusChip
                status={selectedInvoice.status}
                overdueDays={selectedInvoice.overdueDays}
              />
            </div>
            <p className="inv-detail-subtitle">
              {selectedInvoice.job} · {selectedInvoice.customer} · {selectedInvoice.address}
            </p>
          </div>
          <div className="inv-detail-actions">
            <button
              className="settings-button secondary"
              onClick={() => {
                setEditingInvoice(selectedInvoice);
                setDrawerOpen(true);
              }}
            >
              {renderIcon("settings", 15)} Edit
            </button>
            <button
              className="settings-button secondary"
              onClick={() => setShareTarget({ invoice: selectedInvoice, mode: "share" })}
            >
              <Send size={14} aria-hidden="true" /> Share invoice
            </button>
            {isOverdue && (
              <button
                className="settings-button secondary"
                onClick={() => setShareTarget({ invoice: selectedInvoice, mode: "reminder" })}
              >
                {renderIcon("mail", 15)} Send reminder
              </button>
            )}
            {canPay && (
              <button
                className="settings-button primary"
                onClick={() => setPaymentTarget(selectedInvoice)}
              >
                {renderIcon("dollar", 15)} Record payment
              </button>
            )}
          </div>
        </header>

        {isOverdue && (
          <div className="inv-overdue-banner" role="alert">
            <AlertCircle size={20} aria-hidden="true" />
            <p>
              Invoice {selectedInvoice.number} is {selectedInvoice.overdueDays ?? 1} days overdue.
              Balance of {moneyFmt(totals.balance)} was due on {selectedInvoice.dueDate}.
            </p>
            <button onClick={() => setShareTarget({ invoice: selectedInvoice, mode: "reminder" })}>
              Send reminder
            </button>
          </div>
        )}

        <div className="inv-details-grid">
          {/* Left: Quotation-style PDF Preview Panel */}
          <section className="quote-preview-pane" aria-label="Invoice PDF preview">
            <div className="quote-preview-head">
              <span>{renderIcon("eye", 15)} Live preview</span>
              <button onClick={() => window.print()}>
                {renderIcon("file", 14)} A4 PDF
              </button>
            </div>
            <div className="quote-preview-canvas">
              {renderDocumentPaper({
                customer: selectedInvoice.customer,
                customerAddress: selectedInvoice.address,
                lines: selectedInvoice.lines,
                docType: "TAX INVOICE",
                docNumber: selectedInvoice.number,
                issued: selectedInvoice.issued,
                dueLabel: "Due date",
                validity: selectedInvoice.dueDate,
                alreadyPaid: totals.paid,
                balanceDue: totals.balance,
                isOverdue,
                paymentTerms: selectedInvoice.paymentTerms,
                notes: selectedInvoice.notes,
                compact: true,
              })}
            </div>
          </section>

          {/* Right: Balance Summary Card, Payment History List, Activity Timeline */}
          <div className="inv-right-stack">
            <section className="card inv-summary-card">
              <div>
                <span className="inv-balance-label">Balance owing</span>
                <strong className={`inv-balance-value ${isOverdue ? "overdue" : ""}`}>
                  {moneyFmt(totals.balance)}
                </strong>
              </div>
              <dl className="inv-summary-dl">
                <div>
                  <dt>Total invoiced</dt>
                  <dd>{moneyFmt(totals.total)}</dd>
                </div>
                <div>
                  <dt>Already paid</dt>
                  <dd className={totals.paid > 0 ? "paid" : ""}>{moneyFmt(totals.paid)}</dd>
                </div>
                <div>
                  <dt>Issued date</dt>
                  <dd>{selectedInvoice.issued}</dd>
                </div>
                <div>
                  <dt>Due date</dt>
                  <dd className={isOverdue ? "overdue" : ""}>
                    {selectedInvoice.dueDate}
                    {isOverdue && selectedInvoice.overdueDays
                      ? ` (${selectedInvoice.overdueDays} days overdue)`
                      : ""}
                  </dd>
                </div>
                <div>
                  <dt>Linked job</dt>
                  <dd>{selectedInvoice.job}</dd>
                </div>
              </dl>
            </section>

            <section className="card">
              <div className="inv-card-head">
                <h2>Payment history</h2>
                <span>
                  {selectedInvoice.payments.length}{" "}
                  {selectedInvoice.payments.length === 1 ? "payment" : "payments"}
                </span>
              </div>
              {selectedInvoice.payments.length === 0 ? (
                <div className="inv-payment-list-row">
                  <div className="inv-payment-copy">
                    <strong>No payments recorded yet</strong>
                    <span>Payments you record appear here with receipt history.</span>
                  </div>
                </div>
              ) : (
                selectedInvoice.payments.map((p) => (
                  <div className="inv-payment-list-row" key={p.id}>
                    <div className="inv-payment-icon">{renderIcon("dollar", 18)}</div>
                    <div className="inv-payment-copy">
                      <strong>
                        {p.method} · {p.receiptNumber}
                      </strong>
                      <span>
                        {p.date}
                        {p.note ? ` · ${p.note}` : ""}
                      </span>
                    </div>
                    <div className="inv-payment-trailing">
                      <strong className="inv-payment-amount">{moneyFmt(p.amount)}</strong>
                      <button
                        className="inv-receipt-btn"
                        onClick={() =>
                          setReceiptTarget({ invoiceId: selectedInvoice.id, paymentId: p.id })
                        }
                      >
                        {renderIcon("file", 12)} View receipt
                      </button>
                    </div>
                  </div>
                ))
              )}
            </section>

            <section className="card">
              <div className="inv-card-head">
                <h2>Activity timeline</h2>
              </div>
              <div className="inv-timeline-list">
                {selectedInvoice.activity.map((ev) => (
                  <div className="inv-timeline-item" key={ev.id}>
                    <span className={`inv-timeline-icon ${ev.type}`}>
                      {ev.type === "overdue" ? (
                        <AlertCircle size={15} />
                      ) : ev.type === "paid" ? (
                        renderIcon("dollar", 15)
                      ) : ev.type === "sent" ? (
                        <Send size={14} />
                      ) : ev.type === "viewed" ? (
                        renderIcon("eye", 15)
                      ) : (
                        renderIcon("check", 15)
                      )}
                    </span>
                    <span className="inv-timeline-text">{ev.text}</span>
                    <time className="inv-timeline-time">{ev.time}</time>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        {drawerOpen && (
          <InvoiceDrawer
            initial={editingInvoice}
            nextNumber={`INV-${1043 + invoices.length - INITIAL_INVOICES.length}`}
            onClose={() => {
              setDrawerOpen(false);
              setEditingInvoice(null);
            }}
            onSave={handleSaveInvoice}
            renderIcon={renderIcon}
            renderLineItemsEditor={renderLineItemsEditor}
          />
        )}

        {paymentTarget && (
          <RecordPaymentModal
            invoice={paymentTarget}
            onClose={() => setPaymentTarget(null)}
            onSave={(p) => handleRecordPayment(paymentTarget, p)}
            renderIcon={renderIcon}
          />
        )}

        {shareTarget && (
          <InvoiceShareModal
            invoice={shareTarget.invoice}
            mode={shareTarget.mode}
            onClose={() => setShareTarget(null)}
            onSend={(channel, recipient) =>
              handleSendShareOrReminder(shareTarget.invoice, shareTarget.mode, channel, recipient)
            }
            renderIcon={renderIcon}
          />
        )}

        {activeReceipt && (
          <PaymentReceiptModal
            key={`${activeReceipt.invoice.id}-${activeReceipt.payment.id}`}
            invoice={activeReceipt.invoice}
            payment={activeReceipt.payment}
            animatePrint={activeReceipt.animate}
            onClose={() => setReceiptTarget(null)}
            onShare={(channel, recipient) =>
              handleShareReceipt(activeReceipt.invoice, activeReceipt.payment, channel, recipient)
            }
            renderIcon={renderIcon}
          />
        )}

        {toast && (
          <div className="customer-toast" role="status">
            <span>{renderIcon("check", 16)}</span>
            <strong>{toast.message}</strong>
            {toast.receiptAction && (
              <button
                className="inv-tertiary-btn"
                style={{ color: "var(--paper-0)", marginLeft: 8 }}
                onClick={() => {
                  setReceiptTarget(toast.receiptAction!);
                  setToast(null);
                }}
              >
                View receipt
              </button>
            )}
          </div>
        )}
      </main>
    );
  }

  // === SCREEN 1: INVOICE LIST PAGE ===
  return (
    <main className="invoices-main">
      <div className="customers-page-head">
        <div className="invoices-head-left">
          <span>
            Workspace {renderIcon("chevron", 12)} <b>Invoices</b>
          </span>
          <div className="invoices-title-row">
            <h1>Invoices</h1>
            <span className="invoices-count-pill">
              {previewState === "empty" ? 0 : invoices.length}
            </span>
          </div>
          <p>Create, track payments and follow up overdue invoices (AUD · GST 10%).</p>
        </div>
        <button
          className="settings-button primary add-customer"
          onClick={() => {
            setEditingInvoice(null);
            setDrawerOpen(true);
          }}
        >
          {renderIcon("plus", 17)} New invoice
        </button>
      </div>

      <section className="quotes-list-card card">
        <div className="quotes-toolbar">
          <label className="customer-search">
            {renderIcon("search", 17)}
            <input
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
              placeholder="Search invoice no., customer or job…"
            />
            {query && (
              <button aria-label="Clear search" onClick={() => setQuery("")}>
                {renderIcon("x", 15)}
              </button>
            )}
          </label>

          <div className="invoices-toolbar-right">
            <div className="quotes-sort invoices-date-filter">
              {renderIcon("calendar", 14)}
              <select
                aria-label="Date range"
                value={dateRange}
                onChange={(event) => {
                  setDateRange(event.target.value as "all" | "nov-dec" | "14d");
                  setPage(1);
                }}
              >
                <option value="nov-dec">01/11/2026 – 07/12/2026</option>
                <option value="14d">Last 14 days</option>
                <option value="all">All dates</option>
              </select>
              {renderIcon("chevron", 14)}
            </div>

            <label className="customer-state">
              <span>State</span>
              <select
                value={previewState}
                onChange={(event) => setPreviewState(event.target.value as PreviewState)}
              >
                <option value="populated">Populated</option>
                <option value="loading">Loading</option>
                <option value="empty">Empty</option>
              </select>
            </label>
          </div>
        </div>

        <div className="quote-filter-tabs invoices-filter-tabs" role="tablist" aria-label="Filter invoices by status">
          {STATUS_TABS.map((status) => {
            const cnt = previewState === "empty" ? 0 : statusCounts[status] ?? 0;
            return (
              <button
                key={status}
                role="tab"
                aria-selected={statusFilter === status}
                className={statusFilter === status ? "active" : ""}
                onClick={() => {
                  setStatusFilter(status);
                  setPage(1);
                }}
              >
                {status}
                <span className={status === "Overdue" && cnt > 0 ? "overdue-count" : ""}>
                  {cnt}
                </span>
              </button>
            );
          })}
        </div>

        {previewState === "loading" ? (
          <InvoiceTableSkeleton />
        ) : previewState === "empty" ? (
          <div className="customer-empty">
            <span>{renderIcon("invoice", 28)}</span>
            <h3>No invoices issued</h3>
            <p>Bill a completed job in one tap or create an invoice manually.</p>
            <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-2)" }}>
              <button
                className="settings-button primary"
                onClick={() => (onNavigateToJobs ? onNavigateToJobs() : setPreviewState("populated"))}
              >
                View completed jobs
              </button>
              <button
                className="settings-button secondary"
                onClick={() => {
                  setEditingInvoice(null);
                  setDrawerOpen(true);
                }}
              >
                New invoice
              </button>
            </div>
          </div>
        ) : filteredSorted.length === 0 ? (
          <div className="customer-empty">
            <span>{renderIcon("search", 28)}</span>
            <h3>{query ? `No invoices match "${query}"` : "No invoices in this status"}</h3>
            <p>Check the spelling, adjust the date range, or clear the filters.</p>
            <button
              className="settings-button primary"
              onClick={() => {
                setQuery("");
                setStatusFilter("All");
                setDateRange("all");
              }}
            >
              Clear search
            </button>
          </div>
        ) : (
          <>
            <div className="quotes-table-wrap">
              <table className="invoices-table">
                <thead>
                  <tr>
                    {(
                      [
                        ["number", "Invoice no.", false],
                        ["customer", "Customer", false],
                        [null, "Job", false],
                        ["issued", "Issued", false],
                        ["dueDate", "Due date", false],
                        ["total", "Total", true],
                        ["balance", "Balance owing", true],
                        ["status", "Status", false],
                      ] as Array<[SortKey | null, string, boolean]>
                    ).map(([key, label, isNum]) => (
                      <th key={label} className={isNum ? "num" : ""}>
                        {key ? (
                          <button onClick={() => toggleSort(key)}>
                            {label}
                            <ArrowUpDown size={12} aria-hidden="true" />
                          </button>
                        ) : (
                          label
                        )}
                      </th>
                    ))}
                    <th className="num">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {pagedRows.map((inv) => {
                    const totals = calcInvoiceTotals(inv);
                    const isOverdue = inv.status === "Overdue";
                    const canPay =
                      inv.status !== "Paid" && inv.status !== "Cancelled" && totals.balance > 0;
                    return (
                      <tr key={inv.id} onClick={() => setSelectedId(inv.id)}>
                        <td>
                          <strong className="inv-code">{inv.number}</strong>
                        </td>
                        <td>
                          <span className="job-customer-cell">
                            <span className="customer-avatar blue">{inv.initials}</span>
                            {inv.customer}
                          </span>
                        </td>
                        <td>{inv.job}</td>
                        <td>{inv.issued}</td>
                        <td>{inv.dueDate}</td>
                        <td className="num inv-total">{moneyFmt(totals.total)}</td>
                        <td className={`num inv-balance ${isOverdue ? "overdue" : ""}`}>
                          {moneyFmt(totals.balance)}
                        </td>
                        <td>
                          <InvoiceStatusChip status={inv.status} overdueDays={inv.overdueDays} />
                        </td>
                        <td className="num" onClick={(event) => event.stopPropagation()}>
                          <div className="inv-row-actions">
                            <button
                              className="inv-row-action-btn"
                              title="View invoice"
                              aria-label={`View ${inv.number}`}
                              onClick={() => setSelectedId(inv.id)}
                            >
                              {renderIcon("eye", 15)}
                            </button>
                            <button
                              className="inv-row-action-btn"
                              title="Record payment"
                              aria-label={`Record payment for ${inv.number}`}
                              disabled={!canPay}
                              onClick={() => setPaymentTarget(inv)}
                            >
                              {renderIcon("dollar", 15)}
                            </button>
                            <button
                              className="inv-row-action-btn"
                              title={inv.status === "Draft" ? "Share invoice" : "Send reminder"}
                              aria-label={
                                inv.status === "Draft"
                                  ? `Share ${inv.number}`
                                  : `Send reminder for ${inv.number}`
                              }
                              disabled={inv.status === "Paid" || inv.status === "Cancelled"}
                              onClick={() =>
                                setShareTarget({
                                  invoice: inv,
                                  mode: inv.status === "Overdue" ? "reminder" : "share",
                                })
                              }
                            >
                              <Send size={14} aria-hidden="true" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="customer-pagination">
              <span>
                Showing {(safePage - 1) * pageSize + 1}–
                {Math.min(safePage * pageSize, filteredSorted.length)} of {filteredSorted.length}{" "}
                invoices
              </span>
              <div>
                <button
                  disabled={safePage <= 1}
                  aria-label="Previous page"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                >
                  {renderIcon("chevron", 14)}
                </button>
                {Array.from({ length: pageCount }).map((_, idx) => {
                  const pNum = idx + 1;
                  return (
                    <button
                      key={pNum}
                      className={safePage === pNum ? "active" : ""}
                      onClick={() => setPage(pNum)}
                    >
                      {pNum}
                    </button>
                  );
                })}
                <button
                  disabled={safePage >= pageCount}
                  aria-label="Next page"
                  onClick={() => setPage((p) => Math.min(pageCount, p + 1))}
                >
                  {renderIcon("chevron", 14)}
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {drawerOpen && (
        <InvoiceDrawer
          initial={editingInvoice}
          nextNumber={`INV-${1043 + invoices.length - INITIAL_INVOICES.length}`}
          onClose={() => {
            setDrawerOpen(false);
            setEditingInvoice(null);
          }}
          onSave={handleSaveInvoice}
          renderIcon={renderIcon}
          renderLineItemsEditor={renderLineItemsEditor}
        />
      )}

      {paymentTarget && (
        <RecordPaymentModal
          invoice={paymentTarget}
          onClose={() => setPaymentTarget(null)}
          onSave={(p) => handleRecordPayment(paymentTarget, p)}
          renderIcon={renderIcon}
        />
      )}

      {shareTarget && (
        <InvoiceShareModal
          invoice={shareTarget.invoice}
          mode={shareTarget.mode}
          onClose={() => setShareTarget(null)}
          onSend={(channel, recipient) =>
            handleSendShareOrReminder(shareTarget.invoice, shareTarget.mode, channel, recipient)
          }
          renderIcon={renderIcon}
        />
      )}

      {activeReceipt && (
        <PaymentReceiptModal
          key={`${activeReceipt.invoice.id}-${activeReceipt.payment.id}`}
          invoice={activeReceipt.invoice}
          payment={activeReceipt.payment}
          animatePrint={activeReceipt.animate}
          onViewInvoice={
            selectedId !== activeReceipt.invoice.id
              ? () => {
                  setSelectedId(activeReceipt.invoice.id);
                  setReceiptTarget(null);
                }
              : undefined
          }
          onClose={() => setReceiptTarget(null)}
          onShare={(channel, recipient) =>
            handleShareReceipt(activeReceipt.invoice, activeReceipt.payment, channel, recipient)
          }
          renderIcon={renderIcon}
        />
      )}

      {toast && (
        <div className="customer-toast" role="status">
          <span>{renderIcon("check", 16)}</span>
          <strong>{toast.message}</strong>
          {toast.receiptAction && (
            <button
              className="inv-tertiary-btn"
              style={{ color: "var(--paper-0)", marginLeft: 8 }}
              onClick={() => {
                setReceiptTarget(toast.receiptAction!);
                setToast(null);
              }}
            >
              View receipt
            </button>
          )}
        </div>
      )}
    </main>
  );
}

// === SCREEN 2: CREATE / EDIT INVOICE SLIDE-OVER DRAWER ===
function InvoiceDrawer({
  initial,
  nextNumber,
  onClose,
  onSave,
  renderIcon,
  renderLineItemsEditor,
}: {
  initial: InvoiceRecord | null;
  nextNumber: string;
  onClose: () => void;
  onSave: (record: InvoiceRecord, sendNow: boolean) => void;
  renderIcon: (name: any, size?: number) => ReactNode;
  renderLineItemsEditor: (props: {
    lines: InvoiceLineItem[];
    onChange: (next: InvoiceLineItem[]) => void;
  }) => ReactNode;
}) {
  const defaultSource = PRESET_SOURCES[0];
  const [sourceId, setSourceId] = useState(initial?.quoteNumber ?? defaultSource.id);
  const [customer, setCustomer] = useState(initial?.customer ?? defaultSource.customer);
  const [job, setJob] = useState(initial?.job ?? defaultSource.job);
  const [dueDateIso, setDueDateIso] = useState(
    initial ? toIsoDate(initial.dueDate) : "2026-12-21"
  );
  const [paymentTerms, setPaymentTerms] = useState<"7 days" | "14 days" | "30 days">(
    initial?.paymentTerms ?? "14 days"
  );
  const [notes, setNotes] = useState(
    initial?.notes ??
      `Thank you for choosing John's Electrical. Please reference ${initial?.number ?? nextNumber} on EFT transfer.`
  );
  const [lines, setLines] = useState<InvoiceLineItem[]>(initial?.lines ?? defaultSource.lines);

  const alreadyPaid = initial
    ? initial.payments.reduce((s, p) => s + p.amount, 0)
    : 0;
  const subtotal = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const gst = Math.round(subtotal * 0.1 * 100) / 100;
  const total = Math.round((subtotal + gst) * 100) / 100;
  const balanceDue = Math.max(0, Math.round((total - alreadyPaid) * 100) / 100);

  const applyPreset = (id: string) => {
    setSourceId(id);
    const src = PRESET_SOURCES.find((s) => s.id === id);
    if (!src) return;
    setCustomer(src.customer);
    setJob(src.job);
    setLines(src.lines.map((l) => ({ ...l })));
  };

  const buildRecord = (): InvoiceRecord => {
    const src = PRESET_SOURCES.find((s) => s.id === sourceId);
    return {
      id: initial?.id ?? Date.now(),
      number: initial?.number ?? nextNumber,
      customer,
      initials:
        initial?.initials ??
        customer
          .split(" ")
          .map((n) => n[0])
          .join("")
          .slice(0, 2)
          .toUpperCase(),
      email: initial?.email ?? src?.email ?? "customer@email.com",
      phone: initial?.phone ?? src?.phone ?? "0412 000 000",
      address: initial?.address ?? src?.address ?? "Port Macquarie NSW 2444",
      job,
      quoteNumber: initial?.quoteNumber ?? src?.quoteNumber,
      issued: initial?.issued ?? "07/12/2026",
      dueDate: fromIsoDate(dueDateIso),
      paymentTerms,
      status: initial?.status ?? "Draft",
      overdueDays: initial?.overdueDays,
      notes,
      lines,
      payments: initial?.payments ?? [],
      activity: initial?.activity ?? [
        { id: Date.now(), type: "created", text: `Created from ${job}`, time: "07/12/2026" },
      ],
    };
  };

  return (
    <div className="inv-drawer-backdrop" role="presentation" onMouseDown={onClose}>
      <aside
        className="inv-drawer"
        role="dialog"
        aria-modal="true"
        aria-label={initial ? `Edit ${initial.number}` : "Create invoice"}
        onMouseDown={(event) => event.stopPropagation()}
      >
        <header className="inv-drawer-head">
          <div>
            <h2>{initial ? `Edit ${initial.number}` : "Create invoice"}</h2>
            <p>
              {initial?.number ?? nextNumber} ·{" "}
              {initial ? `Linked to ${initial.job}` : `Pre-filled from ${sourceId}`}
            </p>
          </div>
          <button className="icon-button" aria-label="Close drawer" onClick={onClose}>
            {renderIcon("x", 18)}
          </button>
        </header>

        <div className="inv-drawer-body">
          {!initial && (
            <label className="settings-field">
              <span>Pre-fill from accepted quote or completed job</span>
              <span className="select-wrap">
                <select value={sourceId} onChange={(e) => applyPreset(e.target.value)}>
                  {PRESET_SOURCES.map((src) => (
                    <option key={src.id} value={src.id}>
                      {src.label}
                    </option>
                  ))}
                </select>
                {renderIcon("chevron", 15)}
              </span>
            </label>
          )}

          <div className="inv-form-grid-two">
            <label className="settings-field">
              <span>Customer</span>
              <input value={customer} onChange={(e) => setCustomer(e.target.value)} />
            </label>
            <label className="settings-field">
              <span>Linked job / quote</span>
              <input value={job} onChange={(e) => setJob(e.target.value)} />
            </label>
          </div>

          <div className="inv-form-grid-two">
            <label className="settings-field">
              <span>Due date</span>
              <input
                type="date"
                value={dueDateIso}
                onChange={(e) => setDueDateIso(e.target.value)}
              />
            </label>
            <label className="settings-field">
              <span>Payment terms</span>
              <span className="select-wrap">
                <select
                  value={paymentTerms}
                  onChange={(e) =>
                    setPaymentTerms(e.target.value as "7 days" | "14 days" | "30 days")
                  }
                >
                  <option value="7 days">7 days</option>
                  <option value="14 days">14 days</option>
                  <option value="30 days">30 days</option>
                </select>
                {renderIcon("chevron", 15)}
              </span>
            </label>
          </div>

          <div className="inv-drawer-section-head">
            <h3>Line items</h3>
            <span>Reused from Quotations</span>
          </div>

          {renderLineItemsEditor({ lines, onChange: setLines })}

          <label className="settings-field">
            <span>Notes (optional)</span>
            <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
        </div>

        <footer className="inv-drawer-footer">
          <div className="inv-sticky-totals">
            <div>
              <span>Subtotal</span>
              <span>{moneyFmt(subtotal)}</span>
            </div>
            <div>
              <span>GST (10%)</span>
              <span>{moneyFmt(gst)}</span>
            </div>
            <div>
              <span>Total (AUD)</span>
              <span>{moneyFmt(total)}</span>
            </div>
            <div>
              <span>Already paid</span>
              <span>{moneyFmt(alreadyPaid)}</span>
            </div>
            <div className={`balance ${initial?.status === "Overdue" ? "overdue" : ""}`}>
              <span>Balance due</span>
              <strong>{moneyFmt(balanceDue)}</strong>
            </div>
          </div>

          <div className="inv-drawer-footer-actions">
            <button className="inv-tertiary-btn inv-cancel-link" onClick={onClose}>
              Cancel
            </button>
            <button
              className="settings-button secondary"
              onClick={() => onSave(buildRecord(), false)}
            >
              Save draft
            </button>
            <button
              className="settings-button primary"
              onClick={() => onSave(buildRecord(), true)}
            >
              Save &amp; share
            </button>
          </div>
        </footer>
      </aside>
    </div>
  );
}

// === SCREEN 4: RECORD PAYMENT MODAL ===
function RecordPaymentModal({
  invoice,
  onClose,
  onSave,
  renderIcon,
}: {
  invoice: InvoiceRecord;
  onClose: () => void;
  onSave: (payment: Omit<InvoicePayment, "id" | "receiptNumber">) => void;
  renderIcon: (name: any, size?: number) => ReactNode;
}) {
  const totals = calcInvoiceTotals(invoice);
  const [amountStr, setAmountStr] = useState(totals.balance.toFixed(2));
  const [dateIso, setDateIso] = useState("2026-12-07");
  const [method, setMethod] = useState<PaymentMethod>("Bank transfer");
  const [note, setNote] = useState("Final balance via EFT");

  const parsedAmount = Math.max(0, Number(amountStr) || 0);
  const clampedAmount = Math.min(totals.balance, parsedAmount);
  const updatedBalance = Math.max(0, Math.round((totals.balance - clampedAmount) * 100) / 100);
  const overLimit = parsedAmount > totals.balance;

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="inv-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Record payment"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header className="send-quote-modal-head" style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-list)", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <span style={{ fontSize: "var(--text-caption)", fontWeight: 700, color: "var(--text-secondary)" }}>
              {invoice.number} · {invoice.customer}
            </span>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "var(--text-title)", color: "var(--text-primary)", marginTop: 4 }}>
              Record payment
            </h2>
            <p style={{ fontSize: "var(--text-body-sm)", color: "var(--text-secondary)", marginTop: 2 }}>
              Balance owing: {moneyFmt(totals.balance)}
            </p>
          </div>
          <button className="icon-button" aria-label="Close modal" onClick={onClose}>
            {renderIcon("x", 18)}
          </button>
        </header>

        <div className="inv-modal-body">
          <label className="settings-field">
            <span>Amount (AUD)</span>
            <input
              type="number"
              step="0.01"
              min="0.01"
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
            />
            {overLimit && (
              <small style={{ color: "var(--text-error)" }}>
                Amount cannot exceed the {moneyFmt(totals.balance)} balance due.
              </small>
            )}
          </label>

          <label className="settings-field">
            <span>Date</span>
            <input type="date" value={dateIso} onChange={(e) => setDateIso(e.target.value)} />
          </label>

          <label className="settings-field">
            <span>Method</span>
            <span className="select-wrap">
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value as PaymentMethod)}
              >
                <option value="Bank transfer">Bank transfer</option>
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
                <option value="Other">Other</option>
              </select>
              {renderIcon("chevron", 15)}
            </span>
          </label>

          <label className="settings-field">
            <span>Note (optional)</span>
            <input value={note} onChange={(e) => setNote(e.target.value)} />
          </label>

          <div className="inv-balance-preview">
            <span>Updated balance preview</span>
            <div>
              <strong className={updatedBalance > 0 ? "partial" : ""}>
                {moneyFmt(updatedBalance)}
              </strong>
              <InvoiceStatusChip
                status={updatedBalance <= 0 ? "Paid" : "Partially Paid"}
              />
            </div>
          </div>
        </div>

        <footer className="inv-modal-footer">
          <button className="inv-tertiary-btn inv-cancel-link" onClick={onClose}>
            Cancel
          </button>
          <button
            className="settings-button primary"
            disabled={parsedAmount <= 0 || overLimit}
            onClick={() =>
              onSave({
                amount: Math.round(parsedAmount * 100) / 100,
                date: fromIsoDate(dateIso),
                method,
                note: note.trim(),
              })
            }
          >
            Save
          </button>
        </footer>
      </div>
    </div>
  );
}

// === SCREEN 6: SHARE INVOICE / SEND REMINDER MODAL (EMAIL & SMS) ===
function InvoiceShareModal({
  invoice,
  mode,
  onClose,
  onSend,
  renderIcon,
}: {
  invoice: InvoiceRecord;
  mode: "share" | "reminder";
  onClose: () => void;
  onSend: (channel: "email" | "sms", recipient: string) => void;
  renderIcon: (name: any, size?: number) => ReactNode;
}) {
  const totals = calcInvoiceTotals(invoice);
  const firstName = invoice.customer.split(" ")[0];
  const buildMsg = (ch: "email" | "sms") => {
    if (mode === "share") {
      return ch === "sms"
        ? `Hi ${firstName}, here is your invoice ${invoice.number} for ${moneyFmt(totals.total)} (due ${invoice.dueDate}) for ${invoice.job}. Pay EFT BSB 123-456 Acc 12345678 Ref ${invoice.number}. John's Electrical`
        : `Hi ${firstName},\n\nPlease find attached tax invoice ${invoice.number} for ${invoice.job} totaling ${moneyFmt(totals.total)} (GST included), due ${invoice.dueDate}.\n\nBank transfer: BSB 123-456 · Account 12345678 · Ref ${invoice.number}.\n\nCheers,\nJohn's Electrical`;
    }
    return ch === "sms"
      ? `Hi ${firstName}, reminder for invoice ${invoice.number}: ${moneyFmt(totals.balance)} balance due ${invoice.dueDate}. EFT: BSB 123-456 Acc 12345678 Ref ${invoice.number}. John's Electrical`
      : `Hi ${firstName},\n\nFriendly reminder that invoice ${invoice.number} (${moneyFmt(totals.total)}) has a balance owing of ${moneyFmt(totals.balance)} due ${invoice.dueDate}.\n\nBank transfer: BSB 123-456 · Account 12345678 · Ref ${invoice.number}.\n\nCheers,\nJohn's Electrical`;
  };

  const [channel, setChannel] = useState<"email" | "sms">("email");
  const [recipient, setRecipient] = useState(invoice.email);
  const [message, setMessage] = useState(buildMsg("email"));

  const switchChannel = (next: "email" | "sms") => {
    setChannel(next);
    setRecipient(next === "email" ? invoice.email : invoice.phone);
    setMessage(buildMsg(next));
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="send-quote-modal"
        role="dialog"
        aria-modal="true"
        aria-label={mode === "share" ? "Share invoice" : "Send reminder"}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header>
          <div>
            <span>
              {invoice.number} · {moneyFmt(totals.balance)} owing
            </span>
            <h2>{mode === "share" ? "Share invoice" : "Send reminder"}</h2>
            <p>
              {mode === "share"
                ? `Send tax invoice ${invoice.number} to ${invoice.customer}.`
                : `Choose how you’d like to follow up ${invoice.customer}.`}
            </p>
          </div>
          <button className="icon-button" aria-label="Close modal" onClick={onClose}>
            {renderIcon("x", 18)}
          </button>
        </header>

        <div className="send-channel-tabs">
          <button
            className={channel === "email" ? "active" : ""}
            onClick={() => switchChannel("email")}
          >
            {renderIcon("mail", 16)} Email
          </button>
          <button
            className={channel === "sms" ? "active" : ""}
            onClick={() => switchChannel("sms")}
          >
            {renderIcon("customers", 16)} SMS
          </button>
        </div>

        <div className="send-quote-body">
          <label className="settings-field">
            <span>{channel === "email" ? "Recipient email" : "Mobile number"}</span>
            <input value={recipient} onChange={(e) => setRecipient(e.target.value)} />
          </label>
          <label className="settings-field">
            <span>Message</span>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </label>
          <div className="attachment-chip">
            <span>{renderIcon("file", 17)}</span>
            <div>
              <strong>{invoice.number}.pdf</strong>
              <small>Tax Invoice · 192 KB</small>
            </div>
            {renderIcon("check", 15)}
          </div>
        </div>

        <footer>
          <button className="settings-button secondary" onClick={onClose}>
            Cancel
          </button>
          <button
            className="settings-button primary"
            onClick={() => onSend(channel, recipient)}
          >
            <Send size={15} aria-hidden="true" />{" "}
            {mode === "share"
              ? `Send via ${channel === "email" ? "Email" : "SMS"}`
              : "Send reminder"}
          </button>
        </footer>
      </div>
    </div>
  );
}

// === SCREEN 7: PAYMENT RECEIPT VIEW & SHARE MODAL ===
function PaymentReceiptModal({
  invoice,
  payment,
  animatePrint = false,
  onViewInvoice,
  onClose,
  onShare,
  renderIcon,
}: {
  invoice: InvoiceRecord;
  payment: InvoicePayment;
  animatePrint?: boolean;
  onViewInvoice?: () => void;
  onClose: () => void;
  onShare: (channel: "email" | "sms", recipient: string) => void;
  renderIcon: (name: any, size?: number) => ReactNode;
}) {
  const totals = calcInvoiceTotals(invoice);
  const firstName = invoice.customer.split(" ")[0];
  const gstIncluded = Math.round((payment.amount / 11) * 100) / 100;
  const [stage, replay] = useReceiptPrintStage(animatePrint);
  const [channel, setChannel] = useState<"email" | "sms">("email");
  const [recipient, setRecipient] = useState(invoice.email);
  const [message, setMessage] = useState(
    `Hi ${firstName},\n\nThank you for your payment of ${moneyFmt(payment.amount)} (${payment.method}) on ${payment.date} for invoice ${invoice.number}.\n\nReceipt no.: ${payment.receiptNumber}\nRemaining balance: ${moneyFmt(totals.balance)}\n\nCheers,\nJohn's Electrical`
  );

  const switchChannel = (next: "email" | "sms") => {
    setChannel(next);
    setRecipient(next === "email" ? invoice.email : invoice.phone);
    setMessage(
      next === "sms"
        ? `Hi ${firstName}, receipt ${payment.receiptNumber}: received ${moneyFmt(payment.amount)} (${payment.method}) for ${invoice.number}. Balance: ${moneyFmt(totals.balance)}. John's Electrical`
        : `Hi ${firstName},\n\nThank you for your payment of ${moneyFmt(payment.amount)} (${payment.method}) on ${payment.date} for invoice ${invoice.number}.\n\nReceipt no.: ${payment.receiptNumber}\nRemaining balance: ${moneyFmt(totals.balance)}\n\nCheers,\nJohn's Electrical`
    );
  };

  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div
        className="inv-modal inv-receipt-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Payment receipt ${payment.receiptNumber}`}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <header style={{ padding: "20px 24px", borderBottom: "1px solid var(--border-list)", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <span style={{ fontSize: "var(--text-caption)", fontWeight: 700, color: "var(--text-secondary)" }}>
              {payment.receiptNumber} · {invoice.number}
            </span>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "var(--text-title)", color: "var(--text-primary)", marginTop: 4 }}>
              Payment receipt
            </h2>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button
              className="settings-button secondary"
              onClick={replay}
              title="Replay receipt print animation"
            >
              <RotateCcw size={14} aria-hidden="true" /> Replay
            </button>
            <button className="settings-button secondary" onClick={() => window.print()}>
              {renderIcon("file", 14)} Print PDF
            </button>
            <button className="icon-button" aria-label="Close modal" onClick={onClose}>
              {renderIcon("x", 18)}
            </button>
          </div>
        </header>

        <div className="inv-receipt-scroll">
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
                  <span className="rp-screen-label rp-paper-mono">{payment.receiptNumber}</span>
                </div>
                <div className="rp-screen-row">
                  <strong className="rp-screen-amount">{moneyFmt(payment.amount)}</strong>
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
                      <strong>John's Electrical</strong>
                      <small>ABN 12 345 678 901 · Lic #EC-48219</small>
                      <small>Port Macquarie NSW 2444</small>
                    </div>
                  </div>
                </div>
                <h2 className="rp-paper-title">PAYMENT RECEIPT</h2>
                <div className="rp-paper-section rp-paper-mono">
                  <div className="rp-paper-row">
                    <span>Receipt no.</span>
                    <b>{payment.receiptNumber}</b>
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
                    <span>Invoice total</span>
                    <b>{moneyFmt(totals.total)}</b>
                  </div>
                  <div className="rp-paper-row">
                    <span>GST included (10%)</span>
                    <b>{moneyFmt(gstIncluded)}</b>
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
                  <strong>{moneyFmt(payment.amount)}</strong>
                </div>
                <div className={`rp-paper-balance ${totals.balance > 0 ? "owing" : ""}`}>
                  <span>Remaining balance</span>
                  <strong>{totals.balance <= 0 ? "Paid in full" : moneyFmt(totals.balance)}</strong>
                </div>
                <p className="rp-paper-thanks">Thank you for your payment.</p>
              </ReceiptPrinter.Paper>
            </ReceiptPrinter.Output>
          </ReceiptPrinter.Root>

          <div className="inv-receipt-share-card">
            <div className="send-channel-tabs">
              <button
                className={channel === "email" ? "active" : ""}
                onClick={() => switchChannel("email")}
              >
                {renderIcon("mail", 16)} Email receipt
              </button>
              <button
                className={channel === "sms" ? "active" : ""}
                onClick={() => switchChannel("sms")}
              >
                {renderIcon("customers", 16)} SMS receipt
              </button>
            </div>
            <div className="send-quote-body">
              <label className="settings-field">
                <span>{channel === "email" ? "Recipient email" : "Mobile number"}</span>
                <input value={recipient} onChange={(e) => setRecipient(e.target.value)} />
              </label>
              <label className="settings-field">
                <span>Message</span>
                <textarea rows={3} value={message} onChange={(e) => setMessage(e.target.value)} />
              </label>
            </div>
          </div>
        </div>

        <footer className="inv-modal-footer">
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <button className="inv-tertiary-btn inv-cancel-link" onClick={onClose}>
              Done
            </button>
            {onViewInvoice && (
              <button className="settings-button secondary" onClick={onViewInvoice}>
                View invoice
              </button>
            )}
          </div>
          <button
            className="settings-button primary"
            onClick={() => onShare(channel, recipient)}
          >
            <Send size={15} aria-hidden="true" /> Share receipt ({channel === "email" ? "Email" : "SMS"})
          </button>
        </footer>
      </div>
    </div>
  );
}

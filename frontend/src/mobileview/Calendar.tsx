import { useRef, useState, type ReactNode } from "react";
import { useNavigate, type MobilePage } from "./navigation";
import "./Calendar.css";

type JobStatus = "New" | "Scheduled" | "In Progress" | "Completed" | "Cancelled";
type IconName =
    | "calendar"
    | "check"
    | "chevron"
    | "close"
    | "customers"
    | "dashboard"
    | "invoice"
    | "jobs"
    | "more"
    | "plus"
    | "quote"
    | "warning";

type CalendarJob = {
    id: string;
    day: number;
    month: number;
    year: number;
    time: string;
    duration: string;
    title: string;
    customer: string;
    suburb: string;
    status: JobStatus;
};

const monthLabelFormatter = new Intl.DateTimeFormat("en-AU", { month: "long", year: "numeric" });
const shortWeekdayFormatter = new Intl.DateTimeFormat("en-AU", { weekday: "short" });

const sampleJobs: CalendarJob[] = [
    {
        id: "J-1048",
        day: 20,
        month: 4,
        year: 2025,
        time: "8:00 AM",
        duration: "1 hr 30 min",
        title: "Bathroom tap replacement",
        customer: "David Smith",
        suburb: "Port Macquarie",
        status: "In Progress",
    },
    {
        id: "J-1051",
        day: 20,
        month: 4,
        year: 2025,
        time: "10:30 AM",
        duration: "2 hr",
        title: "Electrical connection repair",
        customer: "Sarah Nguyen",
        suburb: "Port Macquarie",
        status: "Scheduled",
    },
    {
        id: "J-1054",
        day: 20,
        month: 4,
        year: 2025,
        time: "2:00 PM",
        duration: "3 hr",
        title: "Deck board repairs",
        customer: "Mark Thompson",
        suburb: "Wauchope",
        status: "New",
    },
    {
        id: "J-1043",
        day: 19,
        month: 4,
        year: 2025,
        time: "9:00 AM",
        duration: "2 hr",
        title: "Switchboard inspection",
        customer: "Coastal Café",
        suburb: "Port Macquarie",
        status: "Completed",
    },
    {
        id: "J-1058",
        day: 22,
        month: 4,
        year: 2025,
        time: "11:00 AM",
        duration: "1 hr",
        title: "Outdoor light replacement",
        customer: "Emily Wilson",
        suburb: "Laurieton",
        status: "Scheduled",
    },
    {
        id: "J-1060",
        day: 24,
        month: 4,
        year: 2025,
        time: "8:30 AM",
        duration: "4 hr",
        title: "Kitchen power upgrade",
        customer: "Harbour Dental",
        suburb: "Port Macquarie",
        status: "Scheduled",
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
        calendar: (
            <>
                <rect x="3" y="5" width="18" height="16" rx="3" />
                <path d="M16 3v4M8 3v4M3 10h18" />
            </>
        ),
        check: <path d="m5 12 4 4L19 6" />,
        chevron: <path d="m9 18 6-6-6-6" />,
        close: <path d="m6 6 12 12M18 6 6 18" />,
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
                <path d="M6 2h9l5 5v15H6z" />
                <path d="M14 2v6h6M9 13h6M9 17h4" />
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

function StatusChip({ status }: { status: JobStatus }) {
    return (
        <span className={`job-status status-${status.toLowerCase().replace(" ", "-")}`}>
            <i />
            {status}
        </span>
    );
}

function CalendarBottomNav() {
    const navigate = useNavigate();
    return (
        <nav className="jobs-bottom-nav calendar-bottom-nav" aria-label="Main navigation">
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
                    className={label === "Calendar" ? "active" : ""}
                    onClick={() => navigate(target)}
                    key={label}
                >
                    <Icon name={icon} />
                    <span>{label}</span>
                </button>
            ))}
        </nav>
    );
}

function AgendaRow({ job, onClick }: { job: CalendarJob; onClick: () => void }) {
    return (
        <button className="calendar-list-row" onClick={onClick}>
            <span className="agenda-time">
                <strong>{job.time}</strong>
                <small>{job.duration}</small>
            </span>
            <i className={`agenda-rule status-${job.status.toLowerCase().replace(" ", "-")}`} />
            <span className="agenda-copy">
                <strong>{job.title}</strong>
                <small>
                    {job.customer} · {job.suburb}
                </small>
                <StatusChip status={job.status} />
            </span>
            <Icon name="chevron" size={18} />
        </button>
    );
}

function MonthCalendar({
    year,
    month,
    selectedDay,
    jobs,
    onSelect,
    onSwipe,
}: {
    year: number;
    month: number;
    selectedDay: number;
    jobs: CalendarJob[];
    onSelect: (day: number) => void;
    onSwipe: (direction: "next" | "previous") => void;
}) {
    const startX = useRef(0);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (new Date(year, month, 1).getDay() + 6) % 7;
    const jobDays = new Set(
        jobs.filter((job) => job.year === year && job.month === month).map((job) => job.day),
    );
    return (
        <section
            className="calendar-card month-calendar"
            onPointerDown={(event) => {
                startX.current = event.clientX;
            }}
            onPointerUp={(event) => {
                const distance = event.clientX - startX.current;
                if (Math.abs(distance) > 50) onSwipe(distance < 0 ? "next" : "previous");
            }}
        >
            <div className="month-weekdays">
                {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => (
                    <span key={`${day}-${index}`}>{day}</span>
                ))}
            </div>
            <div className="month-grid">
                {Array.from({ length: startOffset }, (_, index) => (
                    <span key={`empty-${index}`} />
                ))}
                {Array.from({ length: daysInMonth }, (_, index) => index + 1).map((day) => {
                    const isToday = year === 2025 && month === 4 && day === 20;
                    return (
                        <button
                            className={`${isToday ? "today" : ""} ${selectedDay === day ? "selected" : ""}`}
                            onClick={() => onSelect(day)}
                            key={day}
                        >
                            <span>{day}</span>
                            {jobDays.has(day) && <i />}
                        </button>
                    );
                })}
            </div>
        </section>
    );
}

function WeekCalendar({
    year,
    month,
    selectedDay,
    jobs,
    onSelect,
    onJob,
}: {
    year: number;
    month: number;
    selectedDay: number;
    jobs: CalendarJob[];
    onSelect: (day: number) => void;
    onJob: (job: CalendarJob) => void;
}) {
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const weekStart = Math.max(1, Math.min(daysInMonth - 6, selectedDay - new Date(year, month, selectedDay).getDay()));
    const weekDays = Array.from({ length: 7 }, (_, index) => {
        const day = weekStart + index;
        return {
            day,
            label: shortWeekdayFormatter.format(new Date(year, month, day)),
        };
    });
    const times = ["8 AM", "9 AM", "10 AM", "11 AM", "12 PM", "1 PM", "2 PM"];
    return (
        <section className="week-calendar">
            <div className="week-strip">
                {weekDays.map(({ label, day }) => {
                    const isToday = year === 2025 && month === 4 && day === 20;
                    return (
                        <button
                            className={`${isToday ? "today" : ""} ${selectedDay === day ? "selected" : ""}`}
                            onClick={() => onSelect(day)}
                            key={day}
                        >
                            <small>{label}</small>
                            <strong>{day}</strong>
                            {jobs.some((job) => job.year === year && job.month === month && job.day === day) && <i />}
                        </button>
                    );
                })}
            </div>
            <div className="week-timeline">
                {times.map((time) => {
                    const matchingJobs = jobs.filter(
                        (job) =>
                            job.year === year &&
                            job.month === month &&
                            job.day === selectedDay &&
                            job.time.replace(":00", "").replace(":30", "") === time,
                    );
                    return (
                        <div className="week-time-row" key={time}>
                            <span>{time}</span>
                            {matchingJobs.length ? (
                                <div className="week-slot-stack">
                                    {matchingJobs.map((matchingJob) => (
                                        <button key={matchingJob.id} onClick={() => onJob(matchingJob)}>
                                            <i className={`status-${matchingJob.status.toLowerCase().replace(" ", "-")}`} />
                                            <strong>{matchingJob.title}</strong>
                                            <small>{matchingJob.customer}</small>
                                        </button>
                                    ))}
                                </div>
                            ) : (
                                <i />
                            )}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

function RescheduleSheet({
    job,
    allJobs,
    onClose,
    onSave,
}: {
    job: CalendarJob;
    allJobs: CalendarJob[];
    onClose: () => void;
    onSave: (day: number, month: number, year: number, time: string, duration: string) => void;
}) {
    const [date, setDate] = useState(
        `${String(job.day).padStart(2, "0")}/${String(job.month + 1).padStart(2, "0")}/${job.year}`,
    );
    const [time, setTime] = useState(job.time);
    const [duration, setDuration] = useState(job.duration);
    const [dd, mm, yyyy] = date.split("/").map(Number);
    const parsedDay = dd >= 1 && dd <= 31 ? dd : job.day;
    const parsedMonth = mm >= 1 && mm <= 12 ? mm - 1 : job.month;
    const parsedYear = yyyy >= 2020 && yyyy <= 2100 ? yyyy : job.year;
    const overlappingJob = allJobs.find(
        (other) =>
            other.id !== job.id &&
            other.day === parsedDay &&
            other.month === parsedMonth &&
            other.year === parsedYear &&
            other.time.replace(":00", "").replace(":30", "") === time.replace(":00", "").replace(":30", ""),
    );
    return (
        <div className="job-overlay" onMouseDown={onClose}>
            <section
                className="job-sheet calendar-reschedule-sheet"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <i className="sheet-handle" />
                <div className="calendar-sheet-heading">
                    <div>
                        <h2>Reschedule job</h2>
                        <p>{job.title}</p>
                    </div>
                    <button onClick={onClose} aria-label="Close">
                        <Icon name="close" />
                    </button>
                </div>
                {overlappingJob && (
                    <div className="collision-chip status-in-progress" role="alert">
                        <Icon name="warning" size={18} />
                        <span>
                            <strong>Schedule overlap</strong>
                            Overlaps with {overlappingJob.id}, {overlappingJob.customer}, {overlappingJob.time}
                        </span>
                    </div>
                )}
                <label className="calendar-field">
                    <span>Date</span>
                    <span>
                        <input value={date} onChange={(event) => setDate(event.target.value)} />
                        <Icon name="calendar" size={18} />
                    </span>
                </label>
                <div className="calendar-field-grid">
                    <label className="calendar-field">
                        <span>Start time</span>
                        <select value={time} onChange={(event) => setTime(event.target.value)}>
                            {["8:00 AM", "8:30 AM", "9:00 AM", "10:30 AM", "11:00 AM", "2:00 PM"].map((option) => (
                                <option key={option}>{option}</option>
                            ))}
                        </select>
                    </label>
                    <label className="calendar-field">
                        <span>Duration</span>
                        <select value={duration} onChange={(event) => setDuration(event.target.value)}>
                            {["30 min", "1 hr", "1 hr 30 min", "2 hr", "3 hr", "4 hr"].map((option) => (
                                <option key={option}>{option}</option>
                            ))}
                        </select>
                    </label>
                </div>
                <Button onClick={() => onSave(parsedDay, parsedMonth, parsedYear, time, duration)}>Save changes</Button>
                <Button variant="text" onClick={onClose}>
                    Cancel
                </Button>
            </section>
        </div>
    );
}

function Button({
    children,
    variant = "primary",
    onClick,
}: {
    children: ReactNode;
    variant?: "primary" | "text";
    onClick: () => void;
}) {
    return (
        <button className={`job-button job-button-${variant}`} onClick={onClick}>
            {children}
        </button>
    );
}

function Calendar() {
    const navigate = useNavigate();
    const [view, setView] = useState<"month" | "week">("month");
    const [selectedDay, setSelectedDay] = useState(20);
    const [period, setPeriod] = useState({ year: 2025, month: 4 });
    const [rescheduleJob, setRescheduleJob] = useState<CalendarJob | null>(null);
    const [jobs, setJobs] = useState(sampleJobs);

    const stepMonth = (delta: number) => {
        setPeriod((prev) => {
            const nextDate = new Date(prev.year, prev.month + delta, 1);
            const nextYear = nextDate.getFullYear();
            const nextMonth = nextDate.getMonth();
            const maxDays = new Date(nextYear, nextMonth + 1, 0).getDate();
            setSelectedDay((day) => Math.min(day, maxDays));
            return { year: nextYear, month: nextMonth };
        });
    };

    const monthLabel = monthLabelFormatter.format(new Date(period.year, period.month, 1));
    const agendaJobs = jobs.filter(
        (job) => job.year === period.year && job.month === period.month && job.day === selectedDay,
    );
    const selectedDate = `${String(selectedDay).padStart(2, "0")}/${String(period.month + 1).padStart(2, "0")}/${period.year}`;
    const isTodaySelected = period.year === 2025 && period.month === 4 && selectedDay === 20;

    return (
        <div className="jobs-app calendar-app">
            <header className="calendar-header">
                <div>
                    <h1>Calendar</h1>
                    <span>Port Macquarie NSW</span>
                </div>
                <button onClick={() => navigate("jobs")} aria-label="Create job">
                    <Icon name="plus" size={24} />
                </button>
            </header>
            <main className="calendar-content">
                <section className="calendar-controls">
                    <div className="calendar-period">
                        <button onClick={() => stepMonth(-1)} aria-label="Previous month">
                            <Icon name="chevron" size={18} />
                        </button>
                        <strong>{monthLabel}</strong>
                        <button onClick={() => stepMonth(1)} aria-label="Next month">
                            <Icon name="chevron" size={18} />
                        </button>
                    </div>
                    <div className="calendar-view-toggle">
                        <button className={view === "month" ? "active" : ""} onClick={() => setView("month")}>
                            Month
                        </button>
                        <button className={view === "week" ? "active" : ""} onClick={() => setView("week")}>
                            Week
                        </button>
                    </div>
                </section>
                {view === "month" ? (
                    <MonthCalendar
                        year={period.year}
                        month={period.month}
                        selectedDay={selectedDay}
                        jobs={jobs}
                        onSelect={setSelectedDay}
                        onSwipe={(direction) => stepMonth(direction === "next" ? 1 : -1)}
                    />
                ) : (
                    <WeekCalendar
                        year={period.year}
                        month={period.month}
                        selectedDay={selectedDay}
                        jobs={jobs}
                        onSelect={setSelectedDay}
                        onJob={setRescheduleJob}
                    />
                )}
                <section className="agenda-section">
                    <div className="agenda-heading">
                        <div>
                            <h2>{isTodaySelected ? "Today" : "Day agenda"}</h2>
                            <span>{selectedDate}</span>
                        </div>
                        <strong>
                            {agendaJobs.length} {agendaJobs.length === 1 ? "job" : "jobs"}
                        </strong>
                    </div>
                    {agendaJobs.length ? (
                        <div className="calendar-card agenda-list">
                            {agendaJobs.map((job) => (
                                <AgendaRow job={job} onClick={() => setRescheduleJob(job)} key={job.id} />
                            ))}
                        </div>
                    ) : (
                        <div className="calendar-card agenda-empty">
                            <span>
                                <Icon name="calendar" size={27} />
                            </span>
                            <strong>No jobs scheduled today</strong>
                            <p>Choose another day or create a new job.</p>
                        </div>
                    )}
                </section>
            </main>
            <button className="job-fab calendar-fab" onClick={() => navigate("jobs")}>
                <Icon name="plus" size={20} />
                New job
            </button>
            <CalendarBottomNav />
            {rescheduleJob && (
                <RescheduleSheet
                    job={rescheduleJob}
                    allJobs={jobs}
                    onClose={() => setRescheduleJob(null)}
                    onSave={(day, nextMonth, nextYear, time, duration) => {
                        setJobs(
                            jobs.map((job) =>
                                job.id === rescheduleJob.id
                                    ? { ...job, day, month: nextMonth, year: nextYear, time, duration }
                                    : job,
                            ),
                        );
                        setPeriod({ year: nextYear, month: nextMonth });
                        setSelectedDay(day);
                        setRescheduleJob(null);
                    }}
                />
            )}
        </div>
    );
}

export default Calendar;

import { createContext, useContext, useState, type ReactNode } from "react";
import "./Calendar.css";

type CalendarStatus = "New" | "Scheduled" | "In Progress" | "Completed" | "Cancelled";
type CalendarIconName = "activity" | "calendar" | "chevron" | "more" | "plus" | "warning" | "x";
type CalendarPageProps = {
    renderIcon: (name: CalendarIconName, size: number) => ReactNode;
    renderStatus: (status: CalendarStatus) => ReactNode;
    onAddJob?: () => void;
};

const CalendarUI = createContext<CalendarPageProps | null>(null);

function useCalendarUI() {
    const value = useContext(CalendarUI);
    if (!value) throw new Error("Calendar UI components are unavailable");
    return value;
}

function CalendarIcon({ name, size = 20 }: { name: CalendarIconName; size?: number }) {
    return <>{useCalendarUI().renderIcon(name, size)}</>;
}

function CalendarStatusChip({ status }: { status: CalendarStatus }) {
    return <>{useCalendarUI().renderStatus(status)}</>;
}

type CalendarJob = {
    code: string;
    title: string;
    customer: string;
    suburb: string;
    day: number;
    time: string;
    end: string;
    status: CalendarStatus;
    conflict?: boolean;
};

const calendarJobs: CalendarJob[] = [
    { code: "J-1048", title: "Switchboard upgrade", customer: "David Smith", suburb: "Port Macquarie", day: 3, time: "8:00 am", end: "10:30 am", status: "Scheduled" },
    { code: "J-1052", title: "Hot water connection", customer: "Coastal Realty", suburb: "Port Macquarie", day: 3, time: "8:00 am", end: "9:30 am", status: "In Progress", conflict: true },
    { code: "J-1055", title: "Safety inspection", customer: "Sarah Williams", suburb: "Lake Cathie", day: 3, time: "11:30 am", end: "1:00 pm", status: "New" },
    { code: "J-1057", title: "Ceiling fan installation", customer: "Emma Chen", suburb: "Wauchope", day: 5, time: "9:00 am", end: "11:00 am", status: "Scheduled" },
    { code: "J-1059", title: "Outdoor lighting repair", customer: "Tom Williams", suburb: "Bonny Hills", day: 10, time: "1:30 pm", end: "3:00 pm", status: "Completed" },
    { code: "J-1061", title: "Power point installation", customer: "Amanda Hughes", suburb: "Port Macquarie", day: 16, time: "10:00 am", end: "12:00 pm", status: "Scheduled" },
    { code: "J-1062", title: "Shed sub-board", customer: "Karen Patel", suburb: "Port Macquarie", day: 20, time: "7:30 am", end: "11:30 am", status: "New" },
    { code: "J-1064", title: "Smoke alarm replacement", customer: "Peter Jones", suburb: "Kendall", day: 24, time: "2:00 pm", end: "3:00 pm", status: "Cancelled" },
    { code: "J-1066", title: "Lighting fit-off", customer: "North Coast Homes", suburb: "Port Macquarie", day: 27, time: "8:30 am", end: "2:30 pm", status: "In Progress" },
];

const monthCells = [
    { day: 26, outside: true }, { day: 27, outside: true }, { day: 28, outside: true }, { day: 29, outside: true }, { day: 30, outside: true }, { day: 31, outside: true },
    ...Array.from({ length: 30 }, (_, index) => ({ day: index + 1, outside: false })),
    { day: 1, outside: true }, { day: 2, outside: true }, { day: 3, outside: true }, { day: 4, outside: true }, { day: 5, outside: true },
];

const monthNames = ["May 2025", "June 2025", "July 2025"] as const;
const weekdayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;

function to24Hour(clockLabel: string): string {
    const [rawTime, meridiem] = clockLabel.split(" ");
    const [rawHour, rawMin] = rawTime.split(":");
    let hour = Number(rawHour);
    if (meridiem?.toLowerCase() === "pm" && hour !== 12) hour += 12;
    if (meridiem?.toLowerCase() === "am" && hour === 12) hour = 0;
    return `${String(hour).padStart(2, "0")}:${rawMin || "00"}`;
}

function formatClock(time24: string, addMinutes = 0): string {
    const [h, m] = time24.split(":").map(Number);
    const total = (h * 60 + m + addMinutes + 24 * 60) % (24 * 60);
    const hour24 = Math.floor(total / 60);
    const mins = total % 60;
    const meridiem = hour24 >= 12 ? "pm" : "am";
    const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
    return `${hour12}:${String(mins).padStart(2, "0")} ${meridiem}`;
}

function CalendarAgenda({
    day,
    jobs: allJobs,
    onReschedule,
    onAddJob,
}: {
    day: number;
    jobs: CalendarJob[];
    onReschedule: (job: CalendarJob) => void;
    onAddJob?: () => void;
}) {
    const jobs = allJobs.filter((job) => job.day === day);
    const weekday = weekdayNames[new Date(2025, 5, day).getDay()];
    return (
        <section className="calendar-agenda" aria-label={`Jobs scheduled for ${day} June 2025`}>
            <div className="calendar-agenda-head">
                <div>
                    <span>{day === 3 ? "Today" : "Selected day"}</span>
                    <h2>{weekday} {day} June</h2>
                </div>
                <strong>{jobs.length} {jobs.length === 1 ? "job" : "jobs"}</strong>
            </div>
            {jobs.some((job) => job.conflict) && (
                <div className="calendar-warning" role="alert">
                    <CalendarIcon name="warning" size={16} />
                    <span>Overlaps with J-1048, David Smith, 8:00 AM</span>
                </div>
            )}
            {jobs.length ? (
                <div className="agenda-list">
                    {jobs.map((job) => (
                        <article className="agenda-row" key={job.code}>
                            <time>{job.time}<span>{job.end}</span></time>
                            <div className="agenda-row-copy">
                                <span>{job.code}</span>
                                <strong>{job.title}</strong>
                                <p>{job.customer} · {job.suburb}</p>
                                <CalendarStatusChip status={job.status} />
                            </div>
                            <button className="icon-button" aria-label={`Reschedule ${job.code}`} onClick={() => onReschedule(job)}>
                                <CalendarIcon name="more" size={19} />
                            </button>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="calendar-empty">
                    <CalendarIcon name="calendar" size={48} />
                    <h3>No jobs scheduled today</h3>
                    <p>Add a job or choose another date to view the schedule.</p>
                    <button className="settings-button primary" onClick={onAddJob}><CalendarIcon name="plus" size={18} /> Add a job</button>
                </div>
            )}
            <button className="settings-button primary calendar-add-job" onClick={onAddJob}><CalendarIcon name="plus" size={18} /> Add a job</button>
        </section>
    );
}

function MonthCalendar({
    selectedDay,
    selectDay,
    jobs: allJobs,
}: {
    selectedDay: number;
    selectDay: (day: number) => void;
    jobs: CalendarJob[];
}) {
    return (
        <div className="calendar-month">
            <div className="calendar-weekdays">
                {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((day) => <span key={day}>{day}</span>)}
            </div>
            <div className="calendar-month-grid">
                {monthCells.map((cell, index) => {
                    const jobs = cell.outside ? [] : allJobs.filter((job) => job.day === cell.day);
                    return (
                        <button
                            key={`${cell.day}-${index}`}
                            className={`${cell.outside ? "outside" : ""} ${cell.day === 3 && !cell.outside ? "today" : ""} ${cell.day === selectedDay && !cell.outside ? "selected" : ""}`}
                            onClick={() => !cell.outside && selectDay(cell.day)}
                            disabled={cell.outside}
                            aria-label={`${cell.day} June, ${jobs.length} jobs`}
                        >
                            <span>{cell.day}</span>
                            {jobs.length > 0 && (
                                <span className="calendar-day-jobs">
                                    {jobs.slice(0, 3).map((job) => <i className={job.status.toLowerCase().replaceAll(" ", "-")} key={job.code} />)}
                                </span>
                            )}
                            {jobs[0] && <small>{jobs[0].title}</small>}
                            {jobs.length > 1 && <em>+{jobs.length - 1}</em>}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}

function WeekCalendar({
    selectedDay,
    selectDay,
    jobs: allJobs,
    onReschedule,
}: {
    selectedDay: number;
    selectDay: (day: number) => void;
    jobs: CalendarJob[];
    onReschedule: (job: CalendarJob) => void;
}) {
    const days = [
        { label: "Mon", day: 2 }, { label: "Tue", day: 3 }, { label: "Wed", day: 4 },
        { label: "Thu", day: 5 }, { label: "Fri", day: 6 }, { label: "Sat", day: 7 }, { label: "Sun", day: 8 },
    ];
    const times = ["7 am", "8 am", "9 am", "10 am", "11 am", "12 pm", "1 pm", "2 pm", "3 pm", "4 pm"];
    return (
        <div className="calendar-week">
            <div className="week-header"><span />{days.map((item) => <button className={item.day === selectedDay ? "selected" : ""} onClick={() => selectDay(item.day)} key={item.day}><span>{item.label}</span><strong>{item.day}</strong></button>)}</div>
            <div className="week-scroll">
                <div className="week-grid">
                    {times.map((time) => (
                        <div className="week-time-row" key={time}>
                            <time>{time}</time>
                            {days.map((item) => {
                                const jobs = allJobs.filter((job) => {
                                    const [clock, meridiem] = job.time.split(" ");
                                    return job.day === item.day && `${clock.split(":")[0]} ${meridiem}` === time;
                                });
                                return <div className="week-slot" key={item.day}>{jobs.map((job) => <button className={`week-job ${job.status.toLowerCase().replaceAll(" ", "-")} ${job.conflict ? "conflict" : ""}`} key={job.code} onClick={() => onReschedule(job)}><strong>{job.code}</strong><span>{job.title}</span>{job.conflict && <CalendarIcon name="warning" size={14} />}</button>)}</div>;
                            })}
                        </div>
                    ))}
                </div>
            </div>
            <p className="calendar-drag-note"><CalendarIcon name="activity" size={16} /> Click a job to adjust its date or time. Conflicts are checked before you save.</p>
        </div>
    );
}

function RescheduleSheet({
    job,
    close,
    onSave,
}: {
    job: CalendarJob;
    close: () => void;
    onSave: (day: number, time: string, end: string) => void;
}) {
    const [date, setDate] = useState(`2025-06-${String(job.day).padStart(2, "0")}`);
    const [startTime, setStartTime] = useState(() => to24Hour(job.time));
    const [duration, setDuration] = useState("150");
    const parsedDay = Number(date.slice(-2)) || job.day;
    const hasConflict = parsedDay === 3 && startTime === "08:00" && job.code !== "J-1048";

    return (
        <div className="calendar-sheet-backdrop" role="presentation" onMouseDown={close}>
            <section className="calendar-reschedule-sheet" role="dialog" aria-modal="true" aria-labelledby="reschedule-title" onMouseDown={(event) => event.stopPropagation()}>
                <div className="calendar-sheet-head">
                    <div><span>{job.code}</span><h2 id="reschedule-title">Reschedule job</h2></div>
                    <button className="icon-button" onClick={close} aria-label="Close"><CalendarIcon name="x" size={20} /></button>
                </div>
                <p>{job.title} for {job.customer}</p>
                <div className="calendar-picker-fields">
                    <label className="settings-field"><span>Date</span><input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
                    <label className="settings-field"><span>Start time</span><input type="time" value={startTime} onChange={(event) => setStartTime(event.target.value)} /></label>
                    <label className="settings-field"><span>Duration</span><select value={duration} onChange={(event) => setDuration(event.target.value)}><option value="60">1 hour</option><option value="90">1.5 hours</option><option value="120">2 hours</option><option value="150">2.5 hours</option></select></label>
                </div>
                {hasConflict && (
                    <div className="calendar-warning"><CalendarIcon name="warning" size={16} /><span>Overlaps with J-1048, David Smith, 8:00 AM</span></div>
                )}
                <div className="calendar-sheet-actions">
                    <button className="settings-button secondary" onClick={close}>Cancel</button>
                    <button className="settings-button primary" onClick={() => onSave(parsedDay, formatClock(startTime), formatClock(startTime, Number(duration)))}>Save schedule</button>
                </div>
            </section>
        </div>
    );
}

export default function CalendarPage({ renderIcon, renderStatus, onAddJob }: CalendarPageProps) {
    const [mode, setMode] = useState<"month" | "week">("month");
    const [selectedDay, setSelectedDay] = useState(3);
    const [monthIndex, setMonthIndex] = useState(1);
    const [jobs, setJobs] = useState<CalendarJob[]>(calendarJobs);
    const [reschedule, setReschedule] = useState<CalendarJob | null>(null);
    return (
        <CalendarUI.Provider value={{ renderIcon, renderStatus }}>
            <main className="calendar-main">
                <div className="calendar-page-head">
                    <div><span>Workspace</span><CalendarIcon name="chevron" size={12} /><b>Calendar</b><h1>Schedule</h1><p>Plan jobs and spot scheduling conflicts.</p></div>
                    <button className="settings-button primary" onClick={onAddJob}><CalendarIcon name="plus" size={17} /> New job</button>
                </div>
                <section className="calendar-shell card">
                    <div className="calendar-toolbar">
                        <div className="calendar-navigation">
                            <button className="icon-button" aria-label="Previous period" onClick={() => setMonthIndex((prev) => Math.max(0, prev - 1))}><CalendarIcon name="chevron" size={18} /></button>
                            <button className="settings-button secondary" onClick={() => { setMonthIndex(1); setSelectedDay(3); }}>Today</button>
                            <button className="icon-button next" aria-label="Next period" onClick={() => setMonthIndex((prev) => Math.min(monthNames.length - 1, prev + 1))}><CalendarIcon name="chevron" size={18} /></button>
                            <h2>{monthNames[monthIndex]}</h2>
                        </div>
                        <div className="calendar-view-toggle" aria-label="Calendar view">
                            <button className={mode === "month" ? "active" : ""} onClick={() => setMode("month")}>Month</button>
                            <button className={mode === "week" ? "active" : ""} onClick={() => setMode("week")}>Week</button>
                        </div>
                    </div>
                    <div className={`calendar-content ${mode}`}>
                        <div className="calendar-grid-panel">
                            {mode === "month" ? <MonthCalendar selectedDay={selectedDay} selectDay={setSelectedDay} jobs={jobs} /> : <WeekCalendar selectedDay={selectedDay} selectDay={setSelectedDay} jobs={jobs} onReschedule={setReschedule} />}
                        </div>
                        <CalendarAgenda day={selectedDay} jobs={jobs} onReschedule={setReschedule} onAddJob={onAddJob} />
                    </div>
                </section>
                {reschedule && (
                    <RescheduleSheet
                        job={reschedule}
                        close={() => setReschedule(null)}
                        onSave={(nextDay, nextTime, nextEnd) => {
                            const hasConflict = nextDay === 3 && nextTime === "8:00 am" && reschedule.code !== "J-1048";
                            setJobs((prev) =>
                                prev.map((item) =>
                                    item.code === reschedule.code
                                        ? { ...item, day: nextDay, time: nextTime, end: nextEnd, conflict: hasConflict }
                                        : item,
                                ),
                            );
                            setSelectedDay(nextDay);
                            setReschedule(null);
                        }}
                    />
                )}
            </main>
        </CalendarUI.Provider>
    );
}


import { lazy, Suspense, useEffect, useState, type FormEvent, type ReactNode } from "react";
// Mobile Application Submodules
import Customers from "./Customers";
import Jobs from "./Jobs";
import Quotes from "./Quotes";
import Invoices from "./Invoices";
import Calendar from "./Calendar";
import MobileBottomNav from "./MobileBottomNav";
import {
    BottomNavVisibilityContext,
    NavigationContext,
    useNavigate,
    type MobilePage,
    type NavigateFn,
} from "./navigation";
import "./index.css";

export type { MobilePage };
export { NavigationContext, useNavigate };

const Dashboard = lazy(() => import("./Dashboard"));
const Settings = lazy(() => import("./Settings"));

type Screen =
    | "welcome"
    | "register"
    | "login"
    | "forgot"
    | "check-email"
    | "reset"
    | "reset-success"
    | "signed-in";

type IconName =
    | "arrow-left"
    | "check"
    | "chevron"
    | "eye"
    | "eye-off"
    | "lock"
    | "mail"
    | "moon"
    | "sun"
    | "warning";

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
    const common = {
        width: size,
        height: size,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: 2,
        strokeLinecap: "round" as const,
        strokeLinejoin: "round" as const,
        "aria-hidden": true,
    };
    const paths: Record<IconName, ReactNode> = {
        "arrow-left": <path d="m15 18-6-6 6-6" />,
        check: <path d="m5 12 4 4L19 6" />,
        chevron: <path d="m9 18 6-6-6-6" />,
        eye: (
            <>
                <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z" />
                <circle cx="12" cy="12" r="2.5" />
            </>
        ),
        "eye-off": (
            <>
                <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.2A10.7 10.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-2 2.9M6.6 6.6C3.5 8.5 2 12 2 12s3.5 7 10 7a9.9 9.9 0 0 0 4.2-.9" />
            </>
        ),
        lock: (
            <>
                <rect x="4" y="10" width="16" height="11" rx="3" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </>
        ),
        mail: (
            <>
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="m4 7 8 6 8-6" />
            </>
        ),
        moon: <path d="M20.5 14.4A8.5 8.5 0 0 1 9.6 3.5 8.5 8.5 0 1 0 20.5 14.4z" />,
        sun: (
            <>
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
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

function Logo({ compact = false }: { compact?: boolean }) {
    return (
        <div className={`brand ${compact ? "brand-compact" : ""}`} aria-label="TradieFlow">
            <span className="brand-mark">
                <img src="/favicon.png" alt="TradieFlow logo" className="brand-logo-img" />
            </span>
            <span className="brand-name">
                Tradie<span>Flow</span>
            </span>
        </div>
    );
}

function ToolsIllustration() {
    return (
        <div className="tools-illustration" aria-hidden="true">
            <span className="tool-orbit orbit-one" />
            <span className="tool-orbit orbit-two" />
            <svg className="tool tool-hammer" viewBox="0 0 64 64">
                <path d="m22 13 8-8 18 18-8 8z" />
                <path d="m31 25 7 7-21 27-11-11z" />
            </svg>
            <svg className="tool tool-wrench" viewBox="0 0 64 64">
                <path d="M52 9a16 16 0 0 0-19 20L8 54l7 7 25-25A16 16 0 0 0 60 17L49 28l-9-9z" />
            </svg>
            <svg className="tool tool-plug" viewBox="0 0 64 64">
                <path d="M21 8v16M43 8v16M15 23h34v8a17 17 0 0 1-17 17 17 17 0 0 1-17-17zM32 48v10" />
            </svg>
            <span className="spark spark-one">+</span>
            <span className="spark spark-two">+</span>
        </div>
    );
}

function Button({
    children,
    variant = "primary",
    loading = false,
    type = "button",
    onClick,
}: {
    children: ReactNode;
    variant?: "primary" | "secondary" | "danger" | "text";
    loading?: boolean;
    type?: "button" | "submit";
    onClick?: () => void;
}) {
    return (
        <button className={`button button-${variant}`} type={type} onClick={onClick} disabled={loading}>
            {loading ? <span className="spinner" aria-label="Loading" /> : children}
        </button>
    );
}

function TextField({
    label,
    name,
    type = "text",
    value,
    placeholder,
    autoComplete,
    error,
    helper,
    onChange,
}: {
    label: string;
    name: string;
    type?: "text" | "email" | "tel";
    value: string;
    placeholder?: string;
    autoComplete?: string;
    error?: string;
    helper?: string;
    onChange: (value: string) => void;
}) {
    return (
        <label className={`field ${error ? "field-error" : ""} ${value ? "field-filled" : ""}`}>
            <span className="field-label">{label}</span>
            <span className="input-shell">
                <input
                    name={name}
                    type={type}
                    value={value}
                    placeholder={placeholder}
                    autoComplete={autoComplete}
                    onChange={(event) => onChange(event.target.value)}
                    aria-invalid={Boolean(error)}
                />
            </span>
            {(error || helper) && <span className="field-message">{error || helper}</span>}
        </label>
    );
}

function PasswordField({
    label,
    name,
    value,
    error,
    helper,
    onChange,
}: {
    label: string;
    name: string;
    value: string;
    error?: string;
    helper?: string;
    onChange: (value: string) => void;
}) {
    const [visible, setVisible] = useState(false);
    return (
        <label className={`field ${error ? "field-error" : ""} ${value ? "field-filled" : ""}`}>
            <span className="field-label">{label}</span>
            <span className="input-shell">
                <input
                    name={name}
                    type={visible ? "text" : "password"}
                    value={value}
                    autoComplete={name === "password" ? "current-password" : "new-password"}
                    placeholder="Enter your password"
                    onChange={(event) => onChange(event.target.value)}
                    aria-invalid={Boolean(error)}
                />
                <button
                    type="button"
                    className="input-action"
                    onClick={() => setVisible(!visible)}
                    aria-label={visible ? "Hide password" : "Show password"}
                >
                    <Icon name={visible ? "eye-off" : "eye"} size={20} />
                </button>
            </span>
            {(error || helper) && <span className="field-message">{error || helper}</span>}
        </label>
    );
}

function ScreenHeader({
    title,
    body,
    onBack,
}: {
    title: string;
    body: string;
    onBack: () => void;
}) {
    return (
        <>
            <div className="form-topbar">
                <button className="icon-button" onClick={onBack} aria-label="Go back">
                    <Icon name="arrow-left" />
                </button>
                <Logo compact />
                <span className="topbar-spacer" />
            </div>
            <div className="screen-heading">
                <h1>{title}</h1>
                <p>{body}</p>
            </div>
        </>
    );
}

function ErrorBanner({ children }: { children: ReactNode }) {
    return (
        <div className="error-banner" role="alert">
            <span>
                <Icon name="warning" size={19} />
            </span>
            <div>
                <strong>We couldn’t log you in</strong>
                <p>{children}</p>
            </div>
        </div>
    );
}

function PasswordStrength({ password }: { password: string }) {
    const score = [password.length >= 8, /[A-Z]/.test(password), /\d/.test(password)].filter(
        Boolean,
    ).length;
    return (
        <div className="strength">
            <div className="strength-bars" aria-label={`Password strength ${score} out of 3`}>
                {[1, 2, 3].map((bar) => (
                    <span key={bar} className={bar <= score ? `active strength-${score}` : ""} />
                ))}
            </div>
            <span>
                {score === 0 ? "Use a strong password" : score < 3 ? "Keep going" : "Strong password"}
            </span>
        </div>
    );
}

function Requirements({ password }: { password: string }) {
    const rules = [
        ["At least 8 characters", password.length >= 8],
        ["One uppercase letter", /[A-Z]/.test(password)],
        ["One number", /\d/.test(password)],
    ] as const;
    return (
        <div className="requirements">
            <span>Password requirements</span>
            {rules.map(([rule, met]) => (
                <div className={met ? "met" : ""} key={rule}>
                    <span>
                        <Icon name="check" size={13} />
                    </span>
                    {rule}
                </div>
            ))}
        </div>
    );
}

function LogoutDialog({ onCancel, onLogout }: { onCancel: () => void; onLogout: () => void }) {
    return (
        <div className="dialog-backdrop" role="presentation" onMouseDown={onCancel}>
            <div
                className="dialog"
                role="dialog"
                aria-modal="true"
                aria-labelledby="logout-title"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <span className="dialog-icon">
                    <Icon name="lock" size={25} />
                </span>
                <h2 id="logout-title">Log out of TradieFlow?</h2>
                <p>You’ll need to enter your email and password to get back in.</p>
                <div className="dialog-actions">
                    <Button variant="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={onLogout}>
                        Log out
                    </Button>
                </div>
            </div>
        </div>
    );
}

function AuthApp() {
    const onNavigate = useNavigate();
    const [screen, setScreen] = useState<Screen>("welcome");
    const [theme, setTheme] = useState<"light" | "dark">("light");
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [loginError, setLoginError] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [toast, setToast] = useState("");
    const [register, setRegister] = useState({
        name: "",
        business: "",
        email: "",
        mobile: "",
        password: "",
        confirm: "",
        agreed: false,
    });
    const [login, setLogin] = useState({ email: "", password: "" });
    const [recoveryEmail, setRecoveryEmail] = useState("");
    const [reset, setReset] = useState({ password: "", confirm: "" });

    useEffect(() => {
        if (!toast) return;
        const timer = window.setTimeout(() => setToast(""), 2200);
        return () => window.clearTimeout(timer);
    }, [toast]);

    const go = (next: Screen) => {
        setSubmitted(false);
        setLoginError(false);
        setScreen(next);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const delay = (callback: () => void) => {
        setLoading(true);
        window.setTimeout(() => {
            setLoading(false);
            callback();
        }, 900);
    };

    const emailValid = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    const strongPassword = (value: string) =>
        value.length >= 8 && /[A-Z]/.test(value) && /\d/.test(value);

    const submitRegister = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        const valid =
            register.name &&
            register.business &&
            emailValid(register.email) &&
            /^\+61\s?4\d{2}\s?\d{3}\s?\d{3}$/.test(register.mobile) &&
            strongPassword(register.password) &&
            register.password === register.confirm &&
            register.agreed;
        if (valid) delay(() => go("signed-in"));
    };

    const submitLogin = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (!emailValid(login.email) || !login.password) return;
        delay(() => {
            if (login.password.toLowerCase().includes("wrong")) setLoginError(true);
            else go("signed-in");
        });
    };

    const submitForgot = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (emailValid(recoveryEmail)) delay(() => go("check-email"));
    };

    const submitReset = (event: FormEvent) => {
        event.preventDefault();
        setSubmitted(true);
        if (strongPassword(reset.password) && reset.password === reset.confirm) {
            delay(() => go("reset-success"));
        }
    };

    const registerError = (key: keyof typeof register) => {
        if (!submitted) return undefined;
        if (key === "email" && !emailValid(register.email)) return "Enter a valid email address";
        if (key === "mobile" && !/^\+61\s?4\d{2}\s?\d{3}\s?\d{3}$/.test(register.mobile))
            return "Use an Australian mobile number, e.g. +61 412 345 678";
        if (key === "password" && !strongPassword(register.password))
            return "Your password doesn’t meet all requirements";
        if (key === "confirm" && register.password !== register.confirm)
            return "Passwords do not match";
        if (!register[key]) return "This field is required";
        return undefined;
    };

    return (
        <div className="app-shell" data-theme={theme}>
            <button
                className="theme-toggle"
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
                <Icon name={theme === "light" ? "moon" : "sun"} size={20} />
            </button>

            <main className={`auth-canvas screen-${screen}`}>
                {screen === "welcome" && (
                    <section className="welcome-screen">
                        <Logo />
                        <div className="welcome-copy">
                            <span className="eyebrow">Built for Aussie tradies</span>
                            <h1>Run your trade business from your phone</h1>
                            <p>Jobs, quotes and invoices—sorted before you leave the site.</p>
                        </div>
                        <ToolsIllustration />
                        <div className="welcome-actions">
                            <Button onClick={() => go("register")}>
                                Create account <Icon name="chevron" size={18} />
                            </Button>
                            <Button variant="secondary" onClick={() => go("login")}>
                                Log in
                            </Button>
                            <button
                                type="button"
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    color: 'var(--text-link)',
                                    fontWeight: 600,
                                    fontSize: 'var(--text-body-sm)',
                                    cursor: 'pointer',
                                    padding: 'var(--space-2)',
                                    marginTop: 'var(--space-1)',
                                }}
                                onClick={() => onNavigate("dashboard")}
                            >
                                Explore Live Demo Dashboard →
                            </button>
                            <span>No lock-in contracts. Set up in minutes.</span>
                        </div>
                    </section>
                )}

                {screen === "register" && (
                    <section className="form-screen">
                        <ScreenHeader
                            title="Create your account"
                            body="Start running your business with less paperwork."
                            onBack={() => go("welcome")}
                        />
                        <form className="auth-form" onSubmit={submitRegister} noValidate>
                            <TextField
                                label="Full name"
                                name="name"
                                value={register.name}
                                placeholder="e.g. John Davidson"
                                autoComplete="name"
                                error={registerError("name")}
                                onChange={(name) => setRegister({ ...register, name })}
                            />
                            <TextField
                                label="Business name"
                                name="business"
                                value={register.business}
                                placeholder="e.g. Davidson Electrical"
                                autoComplete="organization"
                                error={registerError("business")}
                                onChange={(business) => setRegister({ ...register, business })}
                            />
                            <TextField
                                label="Email"
                                name="email"
                                type="email"
                                value={register.email}
                                placeholder="you@business.com.au"
                                autoComplete="email"
                                error={registerError("email")}
                                onChange={(email) => setRegister({ ...register, email })}
                            />
                            <TextField
                                label="Mobile number"
                                name="mobile"
                                type="tel"
                                value={register.mobile}
                                placeholder="+61 412 345 678"
                                autoComplete="tel"
                                error={registerError("mobile")}
                                onChange={(mobile) => setRegister({ ...register, mobile })}
                            />
                            <div>
                                <PasswordField
                                    label="Password"
                                    name="new-password"
                                    value={register.password}
                                    error={registerError("password")}
                                    onChange={(password) => setRegister({ ...register, password })}
                                />
                                <PasswordStrength password={register.password} />
                            </div>
                            <PasswordField
                                label="Confirm password"
                                name="confirm-password"
                                value={register.confirm}
                                error={registerError("confirm")}
                                onChange={(confirm) => setRegister({ ...register, confirm })}
                            />
                            <label
                                className={`checkbox ${submitted && !register.agreed ? "checkbox-error" : ""}`}
                            >
                                <input
                                    type="checkbox"
                                    checked={register.agreed}
                                    onChange={(event) => setRegister({ ...register, agreed: event.target.checked })}
                                />
                                <span className="check-box">
                                    <Icon name="check" size={15} />
                                </span>
                                <span>
                                    I agree to the <button type="button">Terms</button> and{" "}
                                    <button type="button">Privacy Policy</button>.
                                </span>
                            </label>
                            {submitted && !register.agreed && (
                                <span className="checkbox-message">Please accept the Terms and Privacy Policy</span>
                            )}
                            <Button type="submit" loading={loading}>
                                Create account
                            </Button>
                        </form>
                        <p className="switch-auth">
                            Already have an account? <button onClick={() => go("login")}>Log in</button>
                        </p>
                    </section>
                )}

                {screen === "login" && (
                    <section className="form-screen login-screen">
                        <ScreenHeader
                            title="Welcome back"
                            body="Log in to see what’s happening with your business."
                            onBack={() => go("welcome")}
                        />
                        {loginError && (
                            <ErrorBanner>Incorrect email or password. Please try again.</ErrorBanner>
                        )}
                        <form className="auth-form" onSubmit={submitLogin} noValidate>
                            <TextField
                                label="Email"
                                name="email"
                                type="email"
                                value={login.email}
                                placeholder="you@business.com.au"
                                autoComplete="email"
                                error={
                                    submitted && !emailValid(login.email) ? "Enter a valid email address" : undefined
                                }
                                onChange={(email) => {
                                    setLogin({ ...login, email });
                                    setLoginError(false);
                                }}
                            />
                            <div>
                                <PasswordField
                                    label="Password"
                                    name="password"
                                    value={login.password}
                                    error={submitted && !login.password ? "Enter your password" : undefined}
                                    onChange={(password) => {
                                        setLogin({ ...login, password });
                                        setLoginError(false);
                                    }}
                                />
                                <button type="button" className="forgot-link" onClick={() => go("forgot")}>
                                    Forgot password?
                                </button>
                            </div>
                            <Button type="submit" loading={loading}>
                                Log in
                            </Button>
                            <p className="demo-hint">
                                Tip: include “wrong” in the password to preview the login error.
                            </p>
                        </form>
                        <p className="switch-auth">
                            New here? <button onClick={() => go("register")}>Create account</button>
                        </p>
                    </section>
                )}

                {screen === "forgot" && (
                    <section className="form-screen">
                        <ScreenHeader
                            title="Forgot your password?"
                            body="No worries. Enter your email and we’ll send you a secure reset link."
                            onBack={() => go("login")}
                        />
                        <form className="auth-form recovery-form" onSubmit={submitForgot} noValidate>
                            <TextField
                                label="Email"
                                name="recovery-email"
                                type="email"
                                value={recoveryEmail}
                                placeholder="you@business.com.au"
                                autoComplete="email"
                                error={
                                    submitted && !emailValid(recoveryEmail)
                                        ? "Enter a valid email address"
                                        : undefined
                                }
                                onChange={setRecoveryEmail}
                            />
                            <Button type="submit" loading={loading}>
                                Send reset link
                            </Button>
                        </form>
                    </section>
                )}

                {screen === "check-email" && (
                    <section className="status-screen">
                        <Logo compact />
                        <div className="status-illustration mail-illustration">
                            <span className="status-ring" />
                            <Icon name="mail" size={48} />
                            <span className="mini-check">
                                <Icon name="check" size={16} />
                            </span>
                        </div>
                        <div className="status-copy">
                            <span className="eyebrow">Email sent</span>
                            <h1>Check your email</h1>
                            <p>
                                We sent a reset link to <strong>{recoveryEmail || "your email"}</strong>. It may
                                take a minute to arrive.
                            </p>
                        </div>
                        <div className="status-actions">
                            <Button onClick={() => go("reset")}>Open email app</Button>
                            <button
                                className="inline-link"
                                onClick={() => {
                                    setToast("Reset email sent again");
                                }}
                            >
                                Didn’t get it? Resend email
                            </button>
                            <button className="subtle-link" onClick={() => go("login")}>
                                Back to login
                            </button>
                        </div>
                    </section>
                )}

                {screen === "reset" && (
                    <section className="form-screen">
                        <ScreenHeader
                            title="Set a new password"
                            body="Choose something secure that you haven’t used before."
                            onBack={() => go("login")}
                        />
                        <form className="auth-form" onSubmit={submitReset} noValidate>
                            <PasswordField
                                label="New password"
                                name="new-password"
                                value={reset.password}
                                error={
                                    submitted && !strongPassword(reset.password)
                                        ? "Your password doesn’t meet all requirements"
                                        : undefined
                                }
                                onChange={(password) => setReset({ ...reset, password })}
                            />
                            <Requirements password={reset.password} />
                            <PasswordField
                                label="Confirm password"
                                name="confirm-password"
                                value={reset.confirm}
                                error={
                                    submitted && reset.password !== reset.confirm
                                        ? "Passwords do not match"
                                        : undefined
                                }
                                onChange={(confirm) => setReset({ ...reset, confirm })}
                            />
                            <Button type="submit" loading={loading}>
                                Update password
                            </Button>
                        </form>
                    </section>
                )}

                {screen === "reset-success" && (
                    <section className="status-screen success-screen">
                        <Logo compact />
                        <div className="status-illustration success-illustration">
                            <span className="success-pulse" />
                            <Icon name="check" size={52} />
                        </div>
                        <div className="status-copy">
                            <span className="eyebrow success-eyebrow">Password updated</span>
                            <h1>You’re all set</h1>
                            <p>
                                Your password has been updated securely. You can now log in with your new password.
                            </p>
                        </div>
                        <div className="status-actions">
                            <Button onClick={() => go("login")}>Back to login</Button>
                        </div>
                    </section>
                )}

                {screen === "signed-in" && (
                    <section className="status-screen signed-in-screen">
                        <Logo />
                        <div className="signed-card">
                            <span className="signed-icon">
                                <Icon name="check" size={28} />
                            </span>
                            <span className="eyebrow success-eyebrow">You’re signed in</span>
                            <h1>Good to have you here.</h1>
                            <p>Your TradieFlow dashboard is ready for the day.</p>
                        </div>
                        <div className="status-actions">
                            <Button onClick={() => onNavigate("dashboard")}>
                                Continue to dashboard
                            </Button>
                            <Button variant="secondary" onClick={() => setDialogOpen(true)}>
                                Log out
                            </Button>
                        </div>
                    </section>
                )}
            </main>

            {dialogOpen && (
                <LogoutDialog
                    onCancel={() => setDialogOpen(false)}
                    onLogout={() => {
                        setDialogOpen(false);
                        go("welcome");
                        setToast("You’ve been logged out");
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

function App() {
    const [page, setPage] = useState<MobilePage>("auth");
    const [showBottomNav, setShowBottomNav] = useState(true);

    const navigate: NavigateFn = (next) => {
        setShowBottomNav(next !== "auth");
        setPage(next);
    };

    const pageNode = (() => {
        switch (page) {
            case "quotes": return <Quotes />;
            case "invoices": return <Invoices />;
            case "calendar": return <Calendar />;
            case "jobs": return <Jobs />;
            case "customers": return <Customers />;
            case "settings": return <Suspense fallback={null}><Settings /></Suspense>;
            case "dashboard": return <Suspense fallback={null}><Dashboard /></Suspense>;
            default: return <AuthApp />;
        }
    })();

    return (
        <NavigationContext.Provider value={navigate}>
            <BottomNavVisibilityContext.Provider value={setShowBottomNav}>
                <div className="mobileview-root">
                    {pageNode}
                    <MobileBottomNav
                        activePage={page}
                        visible={page !== "auth" && showBottomNav}
                        onNavigate={navigate}
                    />
                </div>
            </BottomNavVisibilityContext.Provider>
        </NavigationContext.Provider>
    );
}

export default App;

import { useState } from "react"
import { Link } from "react-router-dom"

import {
    ArrowLeftRight,
    ArrowRight,
    CheckCircle2,
    Eye,
    LockKeyhole,
    Menu,
    ShieldCheck,
    WalletCards,
    X,
    ReceiptText,
    Send,
} from "lucide-react"


// =====================================================
// CONTENT
// Marketing copy only. No account figures are shown on this
// page: the product preview below is an illustration with
// masked values, not real or sample financial data.
// =====================================================

const navLinks = [
    { href: "#features", label: "Features" },
    { href: "#how", label: "How it works" },
    { href: "#security", label: "Security" },
]

const features = [
    {
        icon: WalletCards,
        title: "Manage accounts",
        description:
            "View balances, manage accounts, and keep your financial information organized.",
    },
    {
        icon: ArrowLeftRight,
        title: "Move money easily",
        description:
            "Send money to active bank accounts through a simple and secure workflow.",
    },
    {
        icon: ReceiptText,
        title: "Track transactions",
        description:
            "Review transaction history and stay informed about your account activity.",
    },
]

const steps = [
    {
        title: "Create your account",
        description: "Register in a minute and sign in securely.",
    },
    {
        title: "Open and fund an account",
        description: "Set up an account and request funds from your dashboard.",
    },
    {
        title: "Send and track",
        description: "Choose a recipient, send money, and follow every transaction.",
    },
]

const securityPoints = [
    "Secure sign-in with protected sessions",
    "Verified, active recipient accounts only",
    "A complete record of every transaction",
    "Clear confirmation before money moves",
]


// =====================================================
// SMALL PIECES
// =====================================================

function Brand({ onClick, light = false }) {
    return (
        <Link
            to="/"
            onClick={onClick}
            className="flex shrink-0 items-center gap-3 rounded-xl"
            aria-label="Bank Ledger home"
        >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
                <ShieldCheck size={21} strokeWidth={2.3} aria-hidden="true" />
            </span>
            <span className={`text-base font-extrabold tracking-[0.1em] ${light ? "text-white" : "text-slate-900"}`}>
                BANK-LEDGER
            </span>
        </Link>
    )
}

// Illustration of the product. Values are masked on purpose.
function ProductPreview() {
    return (
        <div
            className="relative mx-auto w-full max-w-md"
            role="img"
            aria-label="Illustration of the Bank Ledger dashboard with a balance card and recent activity"
        >
            <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-100 to-emerald-100 opacity-70 blur-2xl" />

            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-[0_24px_60px_rgba(23,43,77,0.14)] sm:p-5">

                <div className="rounded-2xl bg-blue-700 p-5 text-white">
                    <p className="text-xs font-semibold uppercase tracking-widest text-blue-100">
                        Available balance
                    </p>
                    <p className="mt-2 flex items-center gap-2 text-3xl font-extrabold tracking-tight">
                        ₹ ••••••
                        <Eye size={18} className="text-blue-200" aria-hidden="true" />
                    </p>
                    <div className="mt-5 flex gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-2 text-xs font-bold text-blue-700">
                            <Send size={14} aria-hidden="true" /> Send
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-2 text-xs font-bold text-white">
                            <WalletCards size={14} aria-hidden="true" /> Accounts
                        </span>
                    </div>
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-widest text-slate-500">
                    Recent activity
                </p>

                <ul className="mt-3 space-y-2.5">
                    <li className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                            <ArrowLeftRight size={16} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block text-sm font-bold text-slate-900">Money received</span>
                            <span className="block h-2 w-20 rounded bg-slate-200" />
                        </span>
                        <span className="text-sm font-bold text-emerald-700">+ ••••</span>
                    </li>
                    <li className="flex items-center gap-3 rounded-xl border border-slate-200 p-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                            <Send size={16} aria-hidden="true" />
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block text-sm font-bold text-slate-900">Money sent</span>
                            <span className="block h-2 w-24 rounded bg-slate-200" />
                        </span>
                        <span className="text-sm font-bold text-slate-900">− ••••</span>
                    </li>
                </ul>

            </div>
        </div>
    )
}


// =====================================================
// LANDING PAGE
// =====================================================

function Landing() {

    // Control mobile navigation menu.
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    function closeMenu() {
        setIsMenuOpen(false)
    }

    return (
        <div className="min-h-screen w-full overflow-x-hidden bg-white text-slate-900">

            {/* ---------------- HEADER ---------------- */}

            <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">

                <div className="mx-auto flex h-[68px] w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">

                    <Brand onClick={closeMenu} />

                    <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className="text-sm font-semibold text-slate-600 transition hover:text-blue-700"
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <div className="hidden items-center gap-3 md:flex">
                        <Link
                            to="/login"
                            className="inline-flex min-h-11 items-center rounded-xl px-4 text-sm font-bold text-slate-700 transition hover:bg-slate-100"
                        >
                            Login
                        </Link>
                        <Link
                            to="/register"
                            className="inline-flex min-h-11 items-center rounded-xl bg-blue-600 px-5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
                        >
                            Get started
                        </Link>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((open) => !open)}
                        aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                        aria-expanded={isMenuOpen}
                        aria-controls="landing-mobile-menu"
                        className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
                    >
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>

                </div>

                {isMenuOpen && (
                    <div
                        id="landing-mobile-menu"
                        className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 md:hidden"
                    >
                        <nav className="flex flex-col" aria-label="Mobile">
                            {navLinks.map((link) => (
                                <a
                                    key={link.href}
                                    href={link.href}
                                    onClick={closeMenu}
                                    className="rounded-xl px-3 py-3.5 text-base font-semibold text-slate-700 hover:bg-slate-50"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </nav>
                        <div className="mt-3 grid grid-cols-2 gap-3">
                            <Link
                                to="/login"
                                onClick={closeMenu}
                                className="flex min-h-12 items-center justify-center rounded-xl border border-slate-200 text-sm font-bold text-slate-700"
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                onClick={closeMenu}
                                className="flex min-h-12 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white"
                            >
                                Get started
                            </Link>
                        </div>
                    </div>
                )}

            </header>


            <main>

                {/* ---------------- HERO ---------------- */}

                <section className="relative overflow-hidden bg-gradient-to-b from-blue-50 via-white to-white">

                    <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:py-24">

                        <div>

                            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">
                                <LockKeyhole size={13} aria-hidden="true" />
                                Secure by design
                            </span>

                            <h1 className="mt-5 max-w-xl text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl">
                                Your money, <span className="text-blue-600">clear and in control.</span>
                            </h1>

                            <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg">
                                BANK-LEDGER helps you manage accounts, send money and follow every transaction, all from one calm, simple place.
                            </p>

                            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    to="/register"
                                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-bold text-white shadow-sm transition hover:bg-blue-700"
                                >
                                    Create your account
                                    <ArrowRight size={17} aria-hidden="true" />
                                </Link>
                                <Link
                                    to="/login"
                                    className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
                                >
                                    Login
                                </Link>
                            </div>

                            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-slate-600">
                                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-600" aria-hidden="true" /> Simple, secure sign-in</li>
                                <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-emerald-600" aria-hidden="true" /> Works on any device</li>
                            </ul>

                        </div>

                        <ProductPreview />

                    </div>

                </section>


                {/* ---------------- FEATURES ---------------- */}

                <section id="features" className="scroll-mt-20 bg-white">

                    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

                        <div className="mx-auto max-w-2xl text-center">
                            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Features</p>
                            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                                Everything you need, nothing you don't
                            </h2>
                        </div>

                        <div className="mt-12 grid gap-5 md:grid-cols-3">
                            {features.map((feature) => {
                                const Icon = feature.icon
                                return (
                                    <article
                                        key={feature.title}
                                        className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
                                    >
                                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                                            <Icon size={22} aria-hidden="true" />
                                        </span>
                                        <h3 className="mt-5 text-lg font-bold text-slate-900">{feature.title}</h3>
                                        <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
                                    </article>
                                )
                            })}
                        </div>

                    </div>

                </section>


                {/* ---------------- HOW IT WORKS ---------------- */}

                <section id="how" className="scroll-mt-20 bg-slate-50">

                    <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">

                        <div className="mx-auto max-w-2xl text-center">
                            <p className="text-sm font-bold uppercase tracking-widest text-emerald-700">How it works</p>
                            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                                Up and running in three steps
                            </h2>
                        </div>

                        <ol className="mt-12 grid gap-5 md:grid-cols-3">
                            {steps.map((step, index) => (
                                <li key={step.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600 text-sm font-extrabold text-white">
                                        {index + 1}
                                    </span>
                                    <h3 className="mt-4 text-lg font-bold text-slate-900">{step.title}</h3>
                                    <p className="mt-2 text-sm leading-6 text-slate-600">{step.description}</p>
                                </li>
                            ))}
                        </ol>

                    </div>

                </section>


                {/* ---------------- SECURITY ---------------- */}

                <section id="security" className="scroll-mt-20 bg-white">

                    <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">

                        <div>
                            <p className="text-sm font-bold uppercase tracking-widest text-blue-700">Security</p>
                            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                                Built to be trusted
                            </h2>
                            <p className="mt-4 max-w-lg text-base leading-7 text-slate-600">
                                Every action is tied to your signed-in session, and every transfer leaves a clear record you can review at any time.
                            </p>
                        </div>

                        <ul className="space-y-3">
                            {securityPoints.map((point) => (
                                <li key={point} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                                        <ShieldCheck size={18} aria-hidden="true" />
                                    </span>
                                    <span className="text-sm font-semibold text-slate-800">{point}</span>
                                </li>
                            ))}
                        </ul>

                    </div>

                </section>


                {/* ---------------- CTA ---------------- */}

                <section id="about" className="scroll-mt-20 bg-white pb-16 sm:pb-20">

                    <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">

                    <div className="flex w-full flex-col gap-6 rounded-3xl bg-blue-700 px-6 py-10 sm:px-10 md:flex-row md:items-center md:justify-between">

                        <div className="max-w-xl">
                            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                                Ready to simplify your banking?
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-blue-100 sm:text-base">
                                Create your BANK-LEDGER account and manage your everyday transactions from one place.
                            </p>
                        </div>

                        <Link
                            to="/register"
                            className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-blue-700 shadow-lg transition hover:bg-blue-50"
                        >
                            Create an account
                            <ArrowRight size={17} aria-hidden="true" />
                        </Link>

                    </div>

                    </div>

                </section>

            </main>


            {/* ---------------- FOOTER ---------------- */}

            <footer className="border-t border-slate-200 bg-white">

                <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">

                    <div className="flex items-center gap-4">
                        <Brand />
                    </div>

                    <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-slate-600" aria-label="Footer">
                        <a href="#features" className="hover:text-blue-700">Features</a>
                        <a href="#security" className="hover:text-blue-700">Security</a>
                        <Link to="/login" className="hover:text-blue-700">Login</Link>
                        <Link to="/register" className="hover:text-blue-700">Register</Link>
                    </nav>

                    <p className="text-sm text-slate-500">
                        © {new Date().getFullYear()} BANK-LEDGER. All rights reserved.
                    </p>

                </div>

            </footer>

        </div>
    )
}

export default Landing

import { NavLink, Outlet } from "react-router-dom"

import {
    ShieldCheck,
    LayoutDashboard,
    Users,
    Landmark,
    ArrowLeftRight,
} from "lucide-react"


// Navigation for the existing system routes only.
const systemLinks = [
    { to: "/system/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/system/users", label: "Users", icon: Users },
    { to: "/system/accounts", label: "Accounts", icon: Landmark },
    { to: "/system/transactions", label: "Transactions", icon: ArrowLeftRight },
]


function SystemLayout() {

    return (
        <div className="min-h-screen bg-slate-50">

            <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">

                <div className="mx-auto flex h-[68px] w-full max-w-[1400px] items-center gap-3 px-4 sm:px-6 lg:px-8">

                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white">
                        <ShieldCheck size={21} aria-hidden="true" />
                    </span>

                    <div className="min-w-0">
                        <h1 className="truncate text-base font-extrabold tracking-[0.1em] text-slate-900">
                            BANK-LEDGER
                        </h1>
                        <p className="text-xs font-medium text-slate-500">
                            System Panel
                        </p>
                    </div>

                </div>

                <nav
                    aria-label="System"
                    className="mx-auto w-full max-w-[1400px] overflow-x-auto px-2 sm:px-6 lg:px-8"
                >
                    <ul className="flex min-w-max gap-1">
                        {systemLinks.map(({ to, label, icon: Icon }) => (
                            <li key={to}>
                                <NavLink
                                    to={to}
                                    className={({ isActive }) =>
                                        `flex min-h-11 items-center gap-2 border-b-2 px-3 text-sm font-semibold transition ${
                                            isActive
                                                ? "border-blue-600 text-blue-700"
                                                : "border-transparent text-slate-600 hover:text-slate-900"
                                        }`
                                    }
                                >
                                    <Icon size={16} aria-hidden="true" />
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </nav>

            </header>

            <main className="mx-auto w-full max-w-[1400px] px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
                <Outlet />
            </main>

        </div>
    )
}

export default SystemLayout

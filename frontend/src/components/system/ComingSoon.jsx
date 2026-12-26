import { Construction } from "lucide-react"

// Shared presentation for system pages whose functionality is
// not built yet. Shows no data and performs no API calls.
function ComingSoon({ title, description }) {

    return (
        <section aria-labelledby="system-page-title">

            <h2
                id="system-page-title"
                className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl"
            >
                {title}
            </h2>

            <p className="mt-1 text-sm text-slate-500">
                {description}
            </p>

            <div className="mt-6 flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">

                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
                    <Construction size={26} aria-hidden="true" />
                </span>

                <p className="mt-5 inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-amber-800">
                    Not yet available
                </p>

                <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
                    This part of the system panel has not been built yet.
                    There is nothing to show or manage here for now.
                </p>

            </div>

        </section>
    )
}

export default ComingSoon

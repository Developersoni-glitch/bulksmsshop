export default function CTA() {
  return (
    <section
      id="cta"
      className="py-20 px-4 bg-white dark:bg-slate-950 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto">

        {/* MAIN CARD */}
        <div className="relative overflow-hidden rounded-3xl border border-gray-200 dark:border-slate-800 bg-gradient-to-r from-blue-500/10 via-indigo-500/10 to-cyan-500/10 p-10 md:p-14">

          {/* BACKGROUND BLOBS */}
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">

            {/* LEFT CONTENT */}
            <div className="lg:col-span-7 text-center lg:text-left">

              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                Ready to launch your <span className="text-blue-600">admin dashboard</span>?
              </h2>

              <p className="text-gray-600 dark:text-gray-300 mt-4 max-w-xl mx-auto lg:mx-0">
                Start with a clean foundation: dashboards, apps, charts, tables,
                and a modern design system built for performance.
              </p>

              {/* BUTTONS */}
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">

                <a
                  href="/auth/register"
                  className="px-8 py-4 rounded-xl font-semibold bg-blue-600 text-white hover:bg-blue-700 transition shadow-md"
                >
                  Get Started ➜
                </a>

                <a
                  href="/dashboard"
                  className="px-8 py-4 rounded-xl font-semibold border border-gray-300 dark:border-slate-700 bg-white/80 dark:bg-slate-900 hover:border-blue-500 transition text-gray-900 dark:text-white"
                >
                  View Demo
                </a>

              </div>

            </div>

            {/* RIGHT CARD */}
            <div className="lg:col-span-5">

              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/80 backdrop-blur border border-gray-200 dark:border-slate-800 p-6 shadow-lg">

                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                  Included highlights
                </h3>

                <ul className="mt-5 space-y-4 text-sm text-gray-700 dark:text-gray-200">

                  <li className="flex justify-between items-center">
                    <span>Forms + validation + editor</span>
                    <span className="px-2 py-1 text-xs rounded-full bg-blue-500/10 text-blue-600">
                      Ready
                    </span>
                  </li>

                  <li className="flex justify-between items-center">
                    <span>Tables + CRUD system</span>
                    <span className="px-2 py-1 text-xs rounded-full bg-blue-500/10 text-blue-600">
                      Ready
                    </span>
                  </li>

                  <li className="flex justify-between items-center">
                    <span>Charts (all types)</span>
                    <span className="px-2 py-1 text-xs rounded-full bg-blue-500/10 text-blue-600">
                      Ready
                    </span>
                  </li>

                </ul>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
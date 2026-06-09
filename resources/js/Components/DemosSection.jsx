import { Link } from "@inertiajs/react";

export default function DemosSection() {

    const demos = [
    {
        title: "Overview (Light)",
        desc: "Clean, bright layout for daily work.",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
        link: "/dashboard"
    },
    {
        title: "Overview (Dark)",
        desc: "Optimized contrast for dark themes.",
        img: "https://images.unsplash.com/photo-1558655146-d09347e92766",
        link: "/dashboard"
    },
    {
        title: "Analytics",
        desc: "KPIs, traffic sources, and trends.",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
        link: "/dashboard/analytics"
    },
    {
        title: "E-commerce",
        desc: "Orders, revenue insights.",
        img: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae",
        link: "/dashboard/ecommerce"
    },
    {
        title: "CRM",
        desc: "Pipeline and deal tracking.",
        img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
        link: "/dashboard/crm"
    },
    {
        title: "Calendar",
        desc: "Events and scheduling.",
        img: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe",
        link: "/app/calendar"
    },
];

    return (
        <section className="py-24 px-4 bg-gray-50 dark:bg-gray-950 relative overflow-hidden" id="demos">

            {/* BG GLOW */}
            <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto relative z-10">

                {/* HEADER */}
                <div className="flex items-end justify-between flex-wrap gap-6 mb-16">

                    <div>
                        <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white dark:bg-gray-900 border shadow mb-6">
                            <span className="w-2 h-2 bg-orange-500 rounded-full animate-ping"></span>
                            <span className="text-sm font-semibold">Demos</span>
                        </div>

                        <h2 className="text-4xl font-bold">
                            Explore <span className="text-orange-500">demos</span>
                        </h2>

                        <p className="text-gray-500 mt-4 max-w-xl">
                            Preview dashboards and app pages with polished UI patterns.
                        </p>
                    </div>

                    <Link
                        href="/dashboard"
                        className="px-6 py-3 rounded-xl bg-white dark:bg-gray-800 border font-semibold shadow hover:shadow-md transition hover:-translate-y-1 flex items-center gap-2"
                    >
                        Open Dashboard →
                    </Link>

                </div>

                {/* GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {demos.map((item, i) => (
                        <Link
                            key={i}
                            href={item.link}
                            className="group relative rounded-xl overflow-hidden border bg-white dark:bg-gray-900 hover:shadow-xl transition duration-500 hover:-translate-y-2"
                        >

                            {/* IMAGE */}
                            <div className="relative h-[300px] overflow-hidden">
                                <img
                                    src={item.img}
                                    alt={item.title}
                                    className="absolute inset-0 w-full h-full object-cover object-top"
                                />

                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition"></div>
                            </div>

                            {/* CONTENT */}
                            <div className="p-5">

                                <h3 className="font-bold text-lg group-hover:text-orange-500 transition">
                                    {item.title}
                                </h3>

                                <p className="text-gray-500 text-sm mt-1">
                                    {item.desc}
                                </p>

                                <div className="mt-4 pt-3 border-t flex items-center justify-between">

                                    <span className="text-xs font-bold text-gray-400 uppercase">
                                        View Demo
                                    </span>

                                    <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition">
                                        →
                                    </div>

                                </div>
                            </div>

                        </Link>
                    ))}

                </div>

            </div>
        </section>
    );
}
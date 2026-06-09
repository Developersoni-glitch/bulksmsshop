import {
    FaBolt,
    FaPalette,
    FaMobileAlt,
    FaMoon,
    FaLock,
    FaCode,
    FaReact,
    FaLayerGroup
} from "react-icons/fa";

export default function FeaturesSection() {

    const features = [
        {
            title: "Lightning fast",
            desc: "Vite-powered development for instant feedback.",
            icon: FaBolt,
            color: "yellow"
        },
        {
            title: "Modern design",
            desc: "Clean typography, spacing, and accessible patterns.",
            icon: FaPalette,
            color: "purple"
        },
        {
            title: "Fully responsive",
            desc: "Looks great on mobile, tablet, and desktop.",
            icon: FaMobileAlt,
            color: "blue"
        },
        {
            title: "Dark mode",
            desc: "Beautiful, readable in dark themes.",
            icon: FaMoon,
            color: "gray"
        },
        {
            title: "Auth-ready",
            desc: "Prebuilt authentication flows.",
            icon: FaLock,
            color: "green"
        },
        {
            title: "TypeScript-first",
            desc: "Better DX with typed codebase.",
            icon: FaCode,
            color: "red"
        },
        {
            title: "React 19",
            desc: "Built on latest React with Vite.",
            icon: FaReact,
            color: "cyan"
        },
        {
            title: "Production UI",
            desc: "Charts, tables & ready pages.",
            icon: FaLayerGroup,
            color: "orange"
        }
    ];

    return (
        <section className="py-24 px-4 bg-white dark:bg-gray-900 relative overflow-hidden" id="features">

            {/* BG EFFECT */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto relative z-10">

                {/* HEADER */}
                <div className="text-center mb-20">

                    <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white dark:bg-gray-800 border shadow mb-6">
                        <span className="w-2 h-2 bg-orange-500 rounded-full animate-ping"></span>
                        <span className="text-sm font-semibold">Features</span>
                    </div>

                    <h2 className="text-4xl font-bold mb-6">
                        Everything you need to ship{" "}
                        <span className="text-orange-500">faster</span>
                    </h2>

                    <p className="text-gray-500 max-w-2xl mx-auto">
                        Production-ready UI, responsive layouts, and modern tooling.
                    </p>
                </div>

                {/* GRID */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {features.map((item, i) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={i}
                                className="group p-8 rounded-3xl bg-gray-50 dark:bg-gray-800 border hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                            >

                                {/* ICON BOX (FIXED) */}
                                <div
                                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 
                                    bg-${item.color}-100 text-${item.color}-600`}
                                >
                                    <Icon className="text-2xl" />
                                </div>

                                {/* TITLE */}
                                <h3 className="font-bold text-lg mb-3 group-hover:text-orange-500 transition">
                                    {item.title}
                                </h3>

                                {/* DESC */}
                                <p className="text-gray-500 text-sm">
                                    {item.desc}
                                </p>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}
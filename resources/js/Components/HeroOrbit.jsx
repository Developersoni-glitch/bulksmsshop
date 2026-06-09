import {
    FaChartBar, FaUser, FaCog, FaShoppingCart,
    FaEnvelope, FaCalendar, FaLock, FaTh,
    FaDatabase, FaVideo, FaComments, FaBell
} from "react-icons/fa";

/* ================= ICON DATA ================= */
const orbit1 = [
    { icon: FaChartBar, color: "text-blue-500" },
    { icon: FaUser, color: "text-indigo-500" },
    { icon: FaCog, color: "text-purple-500" },
    { icon: FaShoppingCart, color: "text-emerald-500" },
];

const orbit2 = [
    { icon: FaEnvelope, color: "text-pink-500" },
    { icon: FaCalendar, color: "text-orange-500" },
    { icon: FaLock, color: "text-cyan-500" },
    { icon: FaTh, color: "text-red-500" },
    { icon: FaDatabase, color: "text-teal-500" },
    { icon: FaVideo, color: "text-violet-500" },
];

const orbit3 = [
    { icon: FaComments, color: "text-amber-500" },
    { icon: FaBell, color: "text-rose-500" },
];

/* ================= MAIN SECTION ================= */
export default function HeroOrbit() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">

            {/* BG */}
            <div className="absolute inset-0 bg-gray-50 dark:bg-black"></div>

            {/* GRADIENT */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,115,0,0.15),transparent)]"></div>

            {/* ================= ORBITS ================= */}
            <div className="absolute inset-0 flex items-center justify-center">

                {/* SMALL */}
                <Orbit size={650} duration="40s" reverse={false} icons={orbit1} />

                {/* MEDIUM */}
                <Orbit size={950} duration="60s" reverse={true} icons={orbit2} />

                {/* BIG */}
                <Orbit size={1250} duration="80s" reverse={false} icons={orbit3} />

            </div>

            {/* ================= CONTENT ================= */}
            <div className="relative z-10 text-center max-w-4xl px-4">

                <div className="mb-6 px-4 py-1 rounded-full bg-white/50 backdrop-blur inline-block">
                    New Release
                </div>

                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    Build your next <br />
                    <span className="text-orange-500">Admin Dashboard</span>
                </h1>

                <p className="text-gray-600 dark:text-gray-300 mb-8">
                    A modern React + TypeScript admin template with dashboards,
                    apps, charts, tables, and a polished design system.
                </p>

                <div className="flex gap-4 justify-center flex-wrap">
                    <button className="px-6 py-3 bg-orange-500 text-white rounded-xl">
                        View Preview →
                    </button>

                    <button className="px-6 py-3 bg-white border rounded-xl">
                        Sign In
                    </button>
                </div>
            </div>
        </section>
    );
}

/* ================= ORBIT COMPONENT ================= */
function Orbit({ size, duration, reverse, icons }) {
    return (
        <div
            className={`absolute rounded-full border border-gray-200 dark:border-gray-700 ${reverse ? "animate-spin-reverse" : "animate-spin-slow"
                }`}
            style={{
                width: size,
                height: size,
                animationDuration: duration
            }}
        >
            {icons.map((item, i) => {
                const Icon = item.icon;
                const angle = (360 / icons.length) * i;

                return (
                    <div
                        key={i}
                        className="absolute top-1/2 left-1/2"
                        style={{
                            transform: `rotate(${angle}deg) translateY(-${size / 2}px)`
                        }}
                    >
                        <div className="animate-spin-reverse">
                            <div className="icon-box">
                                <Icon className={`${item.color} text-xl`} />
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

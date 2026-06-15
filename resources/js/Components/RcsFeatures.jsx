import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function RcsFeatures() {

    const [active, setActive] = useState(0);

    const features = [
        {
            icon: "fas fa-comments",
            title: "Better Messaging",
            desc: "Send high-quality images, videos, and files with read receipts and typing indicators.",
            color: "from-blue-500 to-cyan-400",
            shadow: "shadow-blue-500/30",
        },
        {
            icon: "fas fa-bullseye",
            title: "Rich Media",
            desc: "Use carousels, buttons, and quick replies to increase engagement & conversions.",
            color: "from-purple-500 to-pink-400",
            shadow: "shadow-purple-500/30",
        },
        {
            icon: "fas fa-chart-line",
            title: "Insights",
            desc: "Track delivery, read rates, and user interactions in real-time analytics dashboard.",
            color: "from-orange-500 to-amber-400",
            shadow: "shadow-orange-500/30",
        },
    ];

    return (
        <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50 relative overflow-hidden">

            {/* background blobs */}
            <motion.div
                className="absolute top-10 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30"
                animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
                transition={{ duration: 10, repeat: Infinity }}
            />
            <motion.div
                className="absolute bottom-10 right-10 w-72 h-72 bg-purple-200 rounded-full blur-3xl opacity-30"
                animate={{ x: [0, -15, 0], y: [0, -20, 0] }}
                transition={{ duration: 12, repeat: Infinity }}
            />

            <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center relative z-10">

                {/* LEFT CARDS */}
                <div className="flex flex-col items-center gap-8">

                    {/* BIG CARD */}
                    <motion.div
                        onMouseEnter={() => setActive(0)}
                        whileHover={{ scale: 1.08, y: -5 }}
                        className={`w-48 h-48 flex flex-col items-center justify-center text-center rounded-3xl cursor-pointer
                        backdrop-blur-xl border transition-all duration-300
                        ${active === 0
                                ? `bg-gradient-to-br ${features[0].color} text-white ${features[0].shadow}`
                                : "bg-white/80 shadow-lg border-white/60"
                            }`}
                    >
                        <motion.i
                            className={`${features[0].icon} text-4xl mb-3`}
                            animate={active === 0 ? { rotate: [0, -10, 10, 0] } : {}}
                            transition={{ duration: 0.5 }}
                        />
                        <h3 className="font-bold text-lg">{features[0].title}</h3>
                    </motion.div>

                    {/* SMALL CARDS */}
                    <div className="flex gap-6">
                        {[1, 2].map((index) => (
                            <motion.div
                                key={index}
                                onMouseEnter={() => setActive(index)}   // 🔥 MAIN FIX (instant change)
                                whileHover={{ scale: 1.08, y: -5 }}
                                className={`w-40 h-40 flex flex-col items-center justify-center text-center rounded-3xl cursor-pointer
                                backdrop-blur-xl border transition-all duration-300
                                ${active === index
                                        ? `bg-gradient-to-br ${features[index].color} text-white ${features[index].shadow}`
                                        : "bg-white/80 shadow-lg border-white/60"
                                    }`}
                            >
                                <motion.i
                                    className={`${features[index].icon} text-3xl mb-2`}
                                    animate={active === index ? { rotate: [0, -10, 10, 0] } : {}}
                                    transition={{ duration: 0.5 }}
                                />
                                <h3 className="text-sm font-bold">
                                    {features[index].title}
                                </h3>
                            </motion.div>
                        ))}
                    </div>

                </div>

                {/* RIGHT PANEL */}
                <motion.div className="relative">

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 15, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -15, scale: 0.97 }}
                            transition={{ duration: 0.25 }}
                            className="bg-white/80 backdrop-blur-xl p-10 rounded-[30px]
                                       shadow-xl border border-white/60"
                        >
                            <div className={`h-1.5 w-24 rounded-full bg-gradient-to-r ${features[active].color} mb-8`} />

                            <div className={`text-6xl mb-6 bg-gradient-to-r ${features[active].color} bg-clip-text text-transparent`}>
                                <i className={features[active].icon}></i>
                            </div>

                            <h2 className="text-4xl font-bold mb-4 text-gray-900">
                                {features[active].title}
                            </h2>

                            <p className="text-gray-600 text-lg leading-relaxed mb-8">
                                {features[active].desc}
                            </p>

                            <a href="#features" className={`px-8 py-3 rounded-xl text-white font-semibold
                                bg-gradient-to-r ${features[active].color} shadow-lg`}>
                                Explore Feature →
                            </a>
                        </motion.div>
                    </AnimatePresence>

                    {/* glow */}
                    <div className={`absolute -inset-4 bg-gradient-to-r ${features[active].color} opacity-10 blur-3xl rounded-[40px] -z-10`} />
                </motion.div>

            </div>
        </section>
    );
}
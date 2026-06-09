import { motion } from "framer-motion";

export default function AnalyticsDashboard() {

    const metrics = [
        { value: 47.2, suf: '%', label: 'Open Rate', icon: '📧', trend: '+3.2%', spark: [10,25,35,42,47] },
        { value: 23.8, suf: '%', label: 'Click Rate', icon: '🖱️', trend: '12K clicks', spark: [5,12,18,22,24] },
        { value: 14.7, suf: '%', label: 'Conversion', icon: '💎', trend: '$127K revenue', spark: [8,11,13,14,15] },
        { value: 99.9, suf: '%', label: 'Delivery', icon: '⚡', trend: '0 bounces', spark: [99,99.5,99.8,99.9,99.9] }
    ];

    return (
        <section className="py-24 bg-gradient-to-r from-blue-500 via-blue-600 to-indigo-600 relative overflow-hidden">

            {/* SOFT GLOW */}
            <div className="absolute inset-0">
                <div className="absolute w-[500px] h-[500px] bg-white/10 rounded-full blur-[120px] top-10 left-10"></div>
                <div className="absolute w-[500px] h-[500px] bg-indigo-900/30 rounded-full blur-[120px] bottom-10 right-10"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">

                {/* HEADER */}
                <div className="text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-xl px-6 py-3 rounded-full border border-white/30 mb-8"
                    >
                        <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
                        <span className="text-white font-semibold uppercase tracking-wider text-sm">
                            Live Analytics
                        </span>
                    </motion.div>

                    <h2 className="text-5xl md:text-6xl font-black mb-6 text-white drop-shadow-xl">
                        Real-Time Dashboard
                    </h2>

                    <p className="text-lg text-white/90 max-w-2xl mx-auto">
                        Monitor campaigns live. Spot trends instantly. Optimize continuously.
                    </p>
                </div>

                {/* CONTENT */}
                <div className="grid md:grid-cols-2 gap-12 items-center">

                    {/* LEFT */}
                    <div className="space-y-6">
                        <div className="bg-white/20 backdrop-blur-xl p-8 rounded-3xl border border-white/30">
                            <h3 className="text-2xl font-bold text-white mb-4">
                                Key Insights
                            </h3>

                            <ul className="space-y-3 text-white/90">
                                <li>📧 47.2% Open Rate</li>
                                <li>🖱️ 23.8% Click Rate</li>
                                <li>⚡ 99.9% Delivery</li>
                            </ul>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            className="w-full bg-white text-blue-600 py-4 rounded-2xl font-bold shadow-xl hover:bg-gray-100 transition"
                        >
                            View Full Analytics
                        </motion.button>
                    </div>

                    {/* RIGHT CARDS */}
                    <div className="grid grid-cols-2 gap-6">

                        {metrics.map((metric, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -10, scale: 1.05 }}
                                className="relative p-6 rounded-3xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-xl overflow-hidden"
                            >

                                {/* HOVER EFFECT */}
                                <div className="absolute inset-0 bg-white/10 opacity-0 hover:opacity-100 transition" />

                                {/* ICON */}
                                <div className="text-3xl mb-3 text-white">
                                    {metric.icon}
                                </div>

                                {/* VALUE */}
                                <div className="text-3xl font-bold text-white">
                                    {metric.value}{metric.suf}
                                </div>

                                {/* LABEL */}
                                <div className="text-white/90 text-sm font-semibold mb-2">
                                    {metric.label}
                                </div>

                                {/* TREND */}
                                <div className="text-xs text-white/80 mb-3">
                                    {metric.trend}
                                </div>

                                {/* SPARKLINE */}
                                <canvas
                                    ref={(el) => {
                                        if (!el) return;

                                        const ctx = el.getContext("2d");
                                        el.width = 100;
                                        el.height = 30;

                                        ctx.clearRect(0, 0, 100, 30);
                                        ctx.lineWidth = 2;
                                        ctx.strokeStyle = "#ffffff";

                                        ctx.beginPath();

                                        metric.spark.forEach((val, idx) => {
                                            const x = (idx / (metric.spark.length - 1)) * 100;
                                            const y = 30 - (val / 100) * 30;

                                            if (idx === 0) ctx.moveTo(x, y);
                                            else ctx.lineTo(x, y);
                                        });

                                        ctx.stroke();
                                    }}
                                    className="w-full h-8"
                                />
                            </motion.div>
                        ))}

                    </div>
                </div>
            </div>
        </section>
    );
}
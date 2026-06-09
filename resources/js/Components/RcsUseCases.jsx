import { motion } from "framer-motion";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
};

const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.9 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring", stiffness: 200, damping: 20 }
    }
};

export default function RcsUseCases() {

    const data = [
        {
            icon: "fas fa-lock",
            title: "OTP & Verification",
            desc: "Secure login with branded OTP messages and verified sender identity.",
            gradient: "from-blue-500 to-cyan-400",
            bgGlow: "bg-blue-400",
        },
        {
            icon: "fas fa-credit-card",
            title: "Payments & Billing",
            desc: "Send invoices, payment links, and enable one-click payments inside chat.",
            gradient: "from-purple-500 to-pink-400",
            bgGlow: "bg-purple-400",
        },
        {
            icon: "fas fa-tags",
            title: "Offers & Promotions",
            desc: "Run campaigns with images, buttons, and carousels for higher conversion.",
            gradient: "from-orange-500 to-amber-400",
            bgGlow: "bg-orange-400",
        },
        {
            icon: "fas fa-headset",
            title: "Customer Support",
            desc: "Provide real-time support with quick replies and chatbot integration.",
            gradient: "from-green-500 to-emerald-400",
            bgGlow: "bg-green-400",
        },
    ];

    return (
        <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">

            {/* Animated background elements */}
            <motion.div
                className="absolute top-20 right-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl"
                animate={{ scale: [1, 1.2, 1], x: [0, -15, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-20 left-20 w-64 h-64 bg-purple-200/30 rounded-full blur-3xl"
                animate={{ scale: [1.2, 1, 1.2], x: [0, 15, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="max-w-7xl mx-auto px-4 relative z-10">

                {/* HEADER */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4"
                    >
                        <i className="fas fa-rocket" />
                        Powerful Use Cases
                    </motion.div>

                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        What You Can Do with RCS
                    </h2>

                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                        Unlock powerful communication experiences with rich media, automation, and real-time interactions.
                    </p>
                </motion.div>


                {/* CARDS GRID */}
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {data.map((item, index) => (
                        <motion.div
                            key={index}
                            variants={cardVariants}
                            whileHover={{ y: -12, scale: 1.03 }}
                            className="group relative"
                        >
                            {/* Glow effect behind card */}
                            <motion.div
                                className={`absolute -inset-1 bg-gradient-to-r ${item.gradient} rounded-3xl opacity-0 group-hover:opacity-40 blur-lg transition-opacity duration-500`}
                            />

                            <div className="relative p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden h-full">

                                {/* Top gradient accent */}
                                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                                {/* Animated background blob */}
                                <div className={`absolute -top-10 -right-10 w-32 h-32 ${item.bgGlow} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity duration-500`} />

                                {/* ICON */}
                                <motion.div
                                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                                    transition={{ duration: 0.5 }}
                                    className={`w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-r ${item.gradient} text-white text-2xl mb-6 shadow-lg`}
                                >
                                    <i className={`${item.icon}`} />
                                </motion.div>

                                {/* TITLE */}
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                                    {item.title}
                                </h3>

                                {/* DESC */}
                                <p className="text-gray-600 text-sm leading-relaxed">
                                    {item.desc}
                                </p>

                                {/* Arrow indicator on hover */}
                                <motion.div
                                    className="absolute bottom-6 right-6 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                    whileHover={{ x: 3 }}
                                >
                                    <i className="fas fa-arrow-right text-gray-600 text-xs" />
                                </motion.div>

                                {/* Number badge */}
                                <div className="absolute top-6 right-6 text-5xl font-bold text-gray-100 group-hover:text-gray-200 transition-colors select-none">
                                    0{index + 1}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Bottom stats bar */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
                >
                    {[
                        { value: "4x", label: "Higher Open Rates" },
                        { value: "70%", label: "Better Conversion" },
                        { value: "2.5s", label: "Avg Response Time" },
                        { value: "99.9%", label: "Uptime SLA" },
                    ].map((stat, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -5, scale: 1.02 }}
                            className="text-center p-6 rounded-2xl bg-white/70 backdrop-blur border border-white/60 shadow-md"
                        >
                            <p className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                {stat.value}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
}


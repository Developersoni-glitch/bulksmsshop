import { motion } from "framer-motion";

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.12 }
    }
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { type: "spring", stiffness: 200, damping: 20 }
    }
};

export default function RcsContentSections() {
    const coreFeatures = [
        { icon: "fas fa-image", title: "High Quality Media", desc: "Send HD images, videos & files with no compression.", color: "bg-blue-500" },
        { icon: "fas fa-check-double", title: "Read Receipts", desc: "Know when users read your message.", color: "bg-green-500" },
        { icon: "fas fa-user-check", title: "Verified Sender", desc: "Show brand name & logo to build trust.", color: "bg-purple-500" },
        { icon: "fas fa-mouse-pointer", title: "Suggested Actions", desc: "Add buttons like Buy Now, Call, Visit.", color: "bg-orange-500" },
        { icon: "fas fa-sliders-h", title: "Carousels", desc: "Swipe multiple product cards.", color: "bg-pink-500" },
        { icon: "fas fa-shield-alt", title: "Secure Messaging", desc: "End-to-end safe communication.", color: "bg-indigo-500" },
    ];

    const whyBusiness = [
        "Better Engagement", "High Personalization", "Verified Trust",
        "Low Cost Marketing", "Real-time Insights", "Rich Experience"
    ];

    const useCases = [
        { name: "Retail", icon: "fas fa-shopping-bag" },
        { name: "Finance", icon: "fas fa-university" },
        { name: "Travel", icon: "fas fa-plane" },
        { name: "Customer Support", icon: "fas fa-headset" },
    ];

    return (
        <section className="bg-[#f8fbff] py-24 relative overflow-hidden">
            {/* Background ambient blobs */}
            <motion.div
                className="absolute top-40 right-0 w-96 h-96 bg-[#3b82f6]/10 rounded-full blur-3xl"
                animate={{ x: [0, -20, 0] }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
                className="absolute bottom-40 left-0 w-80 h-80 bg-[#60a5fa]/10 rounded-full blur-3xl"
                animate={{ x: [0, 20, 0] }}
                transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="max-w-7xl mx-auto px-4 space-y-24 relative z-10">




                {/* INTRO TEXT */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#daecfe] text-[#2563eb] text-sm font-semibold mb-4">
                        <i className="fas fa-info-circle" />
                        What is RCS Messaging?
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                        What is RCS Messaging?
                    </h2>
                    <p className="text-gray-600 leading-relaxed text-lg">
                        RCS (Rich Communication Services) is the next evolution of SMS.
                        It enables businesses to send interactive messages including images,
                        videos, buttons, and real-time updates — directly inside the default messaging app.
                    </p>
                </motion.div>

                {/* HOW RCS WORKS */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#daecfe] text-[#2563eb] text-sm font-semibold mb-4">
                            <i className="fas fa-cogs" />
                            How it Works
                        </div>
                        <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
                            How RCS Works?
                        </h3>
                        <p className="text-gray-600 leading-relaxed text-lg mb-4">
                            RCS Business Messaging enables brands to deliver rich, interactive conversations directly through their customers' native messaging apps. The process begins with creating engaging messages that can include high-quality images, videos, carousels, product catalogs, and actionable buttons. This allows businesses to move beyond traditional text messaging and offer a more immersive communication experience.

                        </p>

                        <p className="text-gray-600 leading-relaxed text-lg mb-4">
                            Once the campaign is ready, messages are sent through a verified business profile, displaying your brand name and logo to establish credibility and build customer trust. Unlike standard SMS, RCS provides a branded environment that reassures customers they are interacting with an authentic business.

                        </p>

                          <p className="text-gray-600 leading-relaxed text-lg">
                            Customers can then engage with your messages in real time using features such as quick replies, click-to-call buttons, website links, and map directions. These interactive capabilities simplify the customer journey, making it easier for users to explore products, seek support, book services, or complete purchases directly from the conversation.

                        </p>



                        {/* <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="mt-6 px-6 py-3 bg-blue-400 text-white rounded-xl font-semibold shadow-lg shadow-purple-500/30"
                        >
                            Learn More →
                        </motion.button> */}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative group"
                    >
                        <div className="absolute -inset-2  rounded-3xl opacity-20 blur-xl group-hover:opacity-40 transition-opacity" />
                        <img
                            src="assets/img/RCS (3).png"
                            className="relative rounded-2xl  w-full transition-transform duration-500 group-hover:scale-[1.02]"
                            alt="How RCS Works"
                        />
                    </motion.div>
                </div>

                {/* CORE FEATURES GRID */}
                <div id="features">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#daecfe] text-[#2563eb] text-sm font-semibold mb-4">
                            <i className="fas fa-star" />
                            Powerful Features
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Core Features of RCS
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-3 gap-6"
                    >
                        {coreFeatures.map((item, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                whileHover={{ y: -8, scale: 1.02 }}
                                className="group p-6 rounded-2xl bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
                            >
                                {/* Top accent line */}
                                <div className={`absolute top-0 left-0 right-0 h-1 ${item.color} opacity-0 group-hover:opacity-100 transition-opacity`} />

                                <div className={`w-14 h-14 flex items-center justify-center rounded-xl ${item.color}/10 text-white mb-4`}>
                                    <i className={`${item.icon} text-2xl ${item.color.replace('bg-', 'text-')}`} />
                                </div>
                                <h4 className="font-bold text-lg mb-2 text-gray-900">{item.title}</h4>
                                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>

                                {/* Hover glow */}
                                <div className={`absolute -bottom-10 -right-10 w-32 h-32 ${item.color} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`} />
                            </motion.div>
                        ))}
                    </motion.div>
                </div>

                {/* WHY BUSINESSES LOVE RCS */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-12 rounded-3xl relative overflow-hidden"
                >
                    {/* Decorative elements */}
                    <motion.div
                        className="absolute top-0 right-0 w-40 h-40 bg-blue-300/20 rounded-full blur-2xl"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 6, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute bottom-0 left-0 w-40 h-40 bg-purple-300/20 rounded-full blur-2xl"
                        animate={{ scale: [1.2, 1, 1.2] }}
                        transition={{ duration: 6, repeat: Infinity }}
                    />

                    <div className="relative z-10">
                        <div className="text-center mb-10">
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#daecfe] text-[#2563eb] text-sm font-semibold mb-4">
                                <i className="fas fa-heart" />
                                Loved by Businesses
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                                Why Businesses Love RCS
                            </h2>
                        </div>

                        <motion.div
                            variants={containerVariants}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="grid md:grid-cols-3 gap-6"
                        >
                            {whyBusiness.map((item, i) => (
                                <motion.div
                                    key={i}
                                    variants={itemVariants}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                    className="bg-white/80 backdrop-blur p-6 rounded-xl shadow-md hover:shadow-xl transition-all border border-white/60"
                                >
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center text-white text-sm">
                                            <i className="fas fa-check" />
                                        </div>
                                        <h4 className="font-bold text-lg text-gray-900">{item}</h4>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </div>
                </motion.div>

                {/* USE CASES */}
                <div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#daecfe] text-[#2563eb] text-sm font-semibold mb-4">
                            <i className="fas fa-briefcase" />
                            Industry Applications
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                            Use Cases
                        </h2>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid md:grid-cols-4 gap-6"
                    >
                        {useCases.map((item, i) => (
                            <motion.div
                                key={i}
                                variants={itemVariants}
                                whileHover={{ y: -8, scale: 1.03 }}
                                className="group relative p-8 rounded-2xl bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all overflow-hidden"
                            >
                                {/* Gradient bg on hover */}
                                <div className="absolute inset-0 bg-blue-400 cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                <div className="relative z-10 flex flex-col items-center text-center group-hover:text-white transition-colors">
                                    <motion.div
                                        whileHover={{ rotate: 360 }}
                                        transition={{ duration: 0.6 }}
                                        className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl mb-4 group-hover:bg-white/20 group-hover:text-white transition-colors"
                                    >
                                        <i className={item.icon} />
                                    </motion.div>
                                    <h4 className="font-bold text-lg">{item.name}</h4>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>



            </div>
        </section>
    );
}


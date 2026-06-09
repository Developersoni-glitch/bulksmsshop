import { motion } from "framer-motion";

export default function FeaturesGrid() {
    const features = [
        { icon: "fas fa-bolt", title: "Lightning Delivery", desc: "99.9% inbox rate • 1M+/min speed" },
        { icon: "fas fa-envelope-open-text", title: "Bulk Sending", desc: "Target millions with smart segmentation" },
        { icon: "fas fa-magic", title: "Drag-Drop Builder", desc: "No-code editor • Live previews" },
        { icon: "fas fa-robot", title: "Smart Automation", desc: "Triggers, workflows & A/B testing" },
        { icon: "fas fa-chart-line", title: "Real-Time Analytics", desc: "Opens, clicks, revenue tracking" },
        { icon: "fas fa-user-friends", title: "Dynamic Personalization", desc: "First name, products, behavior-based" },
        { icon: "fas fa-layer-group", title: "500+ Templates", desc: "Responsive • eCom, newsletters & more" },
        { icon: "fas fa-shield-alt", title: "Spam Protection", desc: "Warmup • Blacklist monitoring" },
        { icon: "fas fa-sync-alt", title: "List Cleaning", desc: "Remove bounces • Verify emails" },
        { icon: "fas fa-globe", title: "Global ESP", desc: "100+ countries • Multilingual" },
        { icon: "fas fa-plug", title: "100+ Integrations", desc: "Shopify, Woo, CRM, Zapier & more" },
        { icon: "fas fa-headset", title: "24/7 Support", desc: "Priority help • Custom onboarding" }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Email Features</h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">Everything you need to scale email marketing</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 25px 50px -12px rgba(0, 0,0, 0.25)"
                            }}
                            transition={{ duration: 0.4 }}
                            viewport={{ once: true, margin: "-100px" }}
                            className="group p-8 rounded-3xl bg-gradient-to-br from-white to-gray-50/50 border border-gray-100 hover:border-purple-200 hover:bg-purple-50 cursor-pointer relative overflow-hidden hover:shadow-2xl transition-all duration-500"
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 to-pink-500/5 transform group-hover:scale-150 transition-transform duration-700 -z-10"></div>
                            <i className={`${item.icon} text-4xl md:text-5xl group-hover:text-purple-600 text-purple-500 mb-6 relative z-10 transition-all duration-300 group-hover:scale-110`}></i>
                            <h3 className="text-xl md:text-2xl font-bold mb-4 relative z-10 group-hover:text-gray-900 text-gray-900">{item.title}</h3>
                            <p className="text-gray-600 text-base md:text-lg relative z-10 leading-relaxed">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}


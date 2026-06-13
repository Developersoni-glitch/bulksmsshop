import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";

export default function ECommerceWebsiteDesignDevelopmentServices() {

    const services = [
        {
            icon: "fas fa-shopping-cart",
            title: "Custom E-Commerce Store",
            desc: "Fully customized online store tailored to your brand and business goals."
        },
        {
            icon: "fas fa-credit-card",
            title: "Secure Payment Gateway",
            desc: "Integrate Razorpay, Stripe, PayPal & more for smooth transactions."
        },
        {
            icon: "fas fa-box",
            title: "Inventory Management",
            desc: "Manage products, stock, and orders efficiently with smart systems."
        },
        {
            icon: "fas fa-mobile-alt",
            title: "Mobile Optimized",
            desc: "Responsive design that works perfectly on mobile & tablets."
        },
        {
            icon: "fas fa-search",
            title: "SEO Optimized",
            desc: "Rank higher on Google and drive organic traffic to your store."
        },
        {
            icon: "fas fa-chart-line",
            title: "Conversion Focused",
            desc: "UI/UX designed to maximize sales and customer engagement."
        }
    ];

    return (
        <PageLayout title="E-Commerce Website Design & Development - BULK SMS SHOP">

            {/* HERO */}
            <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-600 text-white text-center">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">
                    Build Powerful E-Commerce Websites 🛒
                </h1>
                <p className="max-w-3xl mx-auto text-lg opacity-90">
                    Launch, scale and grow your online business with modern, high-converting e-commerce solutions.
                </p>
            </section>

            {/* SERVICES */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">

                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Our E-Commerce Solutions
                        </h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            Everything you need to build, manage, and grow your online store.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">

                        {services.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative p-6 rounded-3xl bg-white border shadow-md hover:shadow-2xl transition overflow-hidden"
                            >
                                {/* Hover Gradient */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-500 opacity-0 group-hover:opacity-100 transition duration-300"></div>

                                <div className="relative z-10 text-center">

                                    <i className={`${item.icon} text-3xl text-blue-600 mb-4 group-hover:text-white`}></i>

                                    <h3 className="text-xl font-semibold mb-3 text-gray-900 group-hover:text-white">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm group-hover:text-white/90">
                                        {item.desc}
                                    </p>

                                </div>
                            </motion.div>
                        ))}

                    </div>

                </div>
            </section>

            {/* STATS */}
            <section className="py-20 bg-blue-50">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-6 text-center">

                    {[
                        { number: "500+", label: "Stores Built" },
                        { number: "1M+", label: "Products Sold" },
                        { number: "99.9%", label: "Uptime" },
                        { number: "24/7", label: "Support" }
                    ].map((item, i) => (
                        <div key={i} className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
                            <h3 className="text-3xl font-bold text-blue-600 mb-2">{item.number}</h3>
                            <p className="text-gray-600 text-sm">{item.label}</p>
                        </div>
                    ))}

                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-blue-600 text-white text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Ready to Launch Your Store? 🚀
                </h2>

                <p className="mb-8">
                    Let’s build your high-converting e-commerce platform today.
                </p>

                <div className="flex justify-center gap-4 flex-wrap">

                    <button className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold shadow hover:scale-105 transition">
                        Get Started
                    </button>

                    <button className="px-8 py-3 border border-white rounded-xl hover:bg-white hover:text-blue-600 transition">
                        Talk to Expert
                    </button>

                </div>
            </section>

        </PageLayout>
    );
}
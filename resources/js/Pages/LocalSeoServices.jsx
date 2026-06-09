import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function LocalSeoServices() {

    const features = [
        {
            icon: "fas fa-map-marker-alt",
            title: "Google Business Optimization",
            desc: "Optimize your Google Business Profile to rank higher in local searches."
        },
        {
            icon: "fas fa-search-location",
            title: "Local Keyword Targeting",
            desc: "Rank for geo-targeted keywords that bring real local customers."
        },
        {
            icon: "fas fa-star",
            title: "Review Management",
            desc: "Boost trust with positive reviews and reputation management."
        },
        {
            icon: "fas fa-link",
            title: "Local Citations",
            desc: "Build strong business listings across directories for better authority."
        },
        {
            icon: "fas fa-mobile-alt",
            title: "Mobile Optimization",
            desc: "Ensure your website is fast and mobile-friendly for local users."
        },
        {
            icon: "fas fa-chart-line",
            title: "Performance Tracking",
            desc: "Track rankings, traffic, and conversions with real-time analytics."
        }
    ];

    const steps = [
        "Audit Your Business",
        "Keyword Research",
        "Optimize Listings",
        "Build Citations",
        "Track & Improve"
    ];

    return (
        <PageLayout title="Local SEO Services">

            {/* HERO */}
            <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

                    {/* LEFT */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Rank #1 in Your Area with <span className="text-blue-600">Local SEO</span>
                        </h1>

                        <p className="text-gray-600 text-lg mb-8">
                            Get more calls, visits, and customers by dominating local search results with proven SEO strategies.
                        </p>

                        <div className="flex gap-4">
                            <button className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
                                Get Free Audit
                            </button>

                            <button className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition">
                                View Plans
                            </button>
                        </div>
                    </motion.div>

                    {/* RIGHT MAP STYLE CARD */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="bg-white p-6 rounded-3xl shadow-2xl border max-w-sm mx-auto">
                            <h3 className="font-semibold mb-4">Your Business</h3>

                            <div className="bg-blue-50 p-4 rounded-xl mb-3">
                                <p className="text-sm">⭐ 4.8 Rating</p>
                                <p className="text-sm">📍 Delhi, India</p>
                            </div>

                            <div className="space-y-2 text-sm">
                                <div className="bg-gray-100 p-2 rounded">#1 Local Ranking</div>
                                <div className="bg-gray-100 p-2 rounded">+120% Traffic</div>
                                <div className="bg-gray-100 p-2 rounded">+80% Calls</div>
                            </div>
                        </div>
                    </motion.div>

                </div>
            </section>


            {/* FEATURES */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">
                        Powerful Local SEO Features
                    </h2>
                    <p className="text-gray-600 mt-3">
                        Everything you need to dominate local search results
                    </p>
                </div>

                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
                    {features.map((item, i) => (
                        <div key={i}
                            className="p-6 rounded-2xl bg-gray-50 hover:bg-blue-600 hover:text-white transition duration-300 shadow group cursor-pointer"
                        >
                            <i className={`${item.icon} text-3xl mb-4 text-blue-600 group-hover:text-white`}></i>
                            <h3 className="text-lg font-semibold mb-2">
                                {item.title}
                            </h3>
                            <p className="text-sm text-gray-600 group-hover:text-white">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>


            {/* PROCESS */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 text-center mb-12">
                    <h2 className="text-3xl font-bold text-gray-900">
                        How It Works
                    </h2>
                </div>

                <div className="flex flex-wrap justify-center gap-6">
                    {steps.map((step, i) => (
                        <div key={i}
                            className="px-6 py-3 bg-white rounded-full shadow hover:bg-blue-600 hover:text-white transition cursor-pointer"
                        >
                            {i + 1}. {step}
                        </div>
                    ))}
                </div>
            </section>


            {/* STATS */}
            <section className="py-20 bg-blue-600 text-white">
                <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10 text-center">

                    <div>
                        <h2 className="text-4xl font-bold">3X</h2>
                        <p className="mt-2">More Leads</p>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold">#1</h2>
                        <p className="mt-2">Local Rankings</p>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold">90%</h2>
                        <p className="mt-2">Customer Growth</p>
                    </div>

                </div>
            </section>


            {/* CTA */}
            <section className="py-20 bg-white text-center">
                <h2 className="text-3xl font-bold mb-6">
                    Ready to Grow Locally? 🚀
                </h2>

                <p className="text-gray-600 mb-8">
                    Start ranking higher and get more customers today
                </p>

                <button className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow">
                    Get Started Now
                </button>
            </section>

        </PageLayout>
    );
}
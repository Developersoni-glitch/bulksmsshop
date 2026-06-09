import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import { FaShoppingCart, FaChartLine, FaUsers, FaTags } from "react-icons/fa";

export default function RetailMarketing() {

    const services = [
        {
            icon: <FaShoppingCart />,
            title: "Sales Optimization",
            desc: "Increase in-store & online sales with targeted campaigns."
        },
        {
            icon: <FaChartLine />,
            title: "Data-Driven Strategy",
            desc: "Use analytics to drive smarter retail decisions."
        },
        {
            icon: <FaUsers />,
            title: "Customer Engagement",
            desc: "Build loyalty with personalized marketing experiences."
        },
        {
            icon: <FaTags />,
            title: "Offer Campaigns",
            desc: "Run discounts & promotions to boost conversions."
        }
    ];

    return (
        <PageLayout title="Retail Marketing">

            {/* HERO */}
            <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-white text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Retail <span className="text-blue-600">Marketing Solutions</span>
                </h1>

                <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>

                <p className="text-gray-600 max-w-2xl mx-auto">
                    Boost foot traffic, increase sales, and build strong customer relationships
                    with powerful retail marketing strategies.
                </p>
            </section>


            {/* FEATURES */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">

                    {services.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                            className="group p-6 rounded-2xl border bg-gray-50 hover:bg-blue-600 hover:text-white transition duration-300 shadow hover:shadow-xl text-center"
                        >
                            <div className="text-3xl mb-4 group-hover:scale-110 transition">
                                {item.icon}
                            </div>

                            <h3 className="text-lg font-semibold mb-2">
                                {item.title}
                            </h3>

                            <p className="text-sm opacity-80">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}

                </div>
            </section>


            {/* STATS SECTION 🔥 */}
            <section className="py-20 bg-blue-50">
                <div className="max-w-7xl mx-auto px-4 text-center">

                    <h2 className="text-3xl font-bold mb-10">
                        Proven Results 📊
                    </h2>

                    <div className="grid md:grid-cols-4 gap-6">

                        {[
                            { num: "500+", label: "Retail Clients" },
                            { num: "2M+", label: "Customers Reached" },
                            { num: "300%", label: "Sales Growth" },
                            { num: "24/7", label: "Support" }
                        ].map((item, i) => (
                            <div key={i} className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
                                <h3 className="text-blue-600 font-bold text-3xl mb-2">
                                    {item.num}
                                </h3>
                                <p className="text-gray-600 text-sm">{item.label}</p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* PROCESS */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">

                    <h2 className="text-3xl font-bold mb-10">
                        Our Retail Strategy 🚀
                    </h2>

                    <div className="grid md:grid-cols-4 gap-6">

                        {["Market Analysis", "Campaign Planning", "Execution", "Growth Tracking"].map((step, i) => (
                            <div key={i} className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
                                <h3 className="text-blue-600 font-bold text-xl mb-2">
                                    {i + 1}
                                </h3>
                                <p className="text-gray-600 text-sm">{step}</p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* CTA 🔥 */}
            <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center">

                <h2 className="text-3xl font-bold mb-4">
                    Ready to Boost Your Retail Sales? 🛒
                </h2>

                <p className="mb-8">
                    Let’s create powerful campaigns that drive customers & increase revenue.
                </p>

                <div className="flex justify-center gap-4 flex-wrap">
                    <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition">
                        Get Started
                    </button>

                    <button className="px-8 py-3 border border-white rounded-lg hover:bg-white hover:text-blue-600 transition">
                        Contact Us
                    </button>
                </div>

            </section>

        </PageLayout>
    );
}
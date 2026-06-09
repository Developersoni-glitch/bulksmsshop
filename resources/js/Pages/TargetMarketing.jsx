import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import { FaBullseye, FaUserCheck, FaChartPie, FaBrain } from "react-icons/fa";

export default function TargetMarketing() {

    const features = [
        {
            icon: <FaBullseye />,
            title: "Precise Targeting",
            desc: "Reach the right audience at the right time with laser-focused campaigns."
        },
        {
            icon: <FaUserCheck />,
            title: "Customer Segmentation",
            desc: "Divide audiences based on behavior, interests & demographics."
        },
        {
            icon: <FaChartPie />,
            title: "Data Insights",
            desc: "Make smarter decisions using real-time analytics & insights."
        },
        {
            icon: <FaBrain />,
            title: "AI Personalization",
            desc: "Deliver personalized experiences that increase engagement."
        }
    ];

    return (
        <PageLayout title="Target Marketing">

            {/* HERO */}
            <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-white text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Smart <span className="text-blue-600">Target Marketing</span>
                </h1>

                <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>

                <p className="text-gray-600 max-w-2xl mx-auto">
                    Deliver personalized campaigns using powerful segmentation and data-driven strategies
                    to maximize conversions and ROI.
                </p>
            </section>


            {/* FEATURES GRID */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">

                    {features.map((item, index) => (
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


            {/* HOW IT WORKS */}
            <section className="py-20 bg-blue-50">
                <div className="max-w-7xl mx-auto px-4 text-center">

                    <h2 className="text-3xl font-bold mb-10">
                        How It Works ⚡
                    </h2>

                    <div className="grid md:grid-cols-4 gap-6">

                        {["Audience Research", "Segmentation", "Campaign Launch", "Optimization"].map((step, i) => (
                            <div key={i} className="p-6 bg-white rounded-xl shadow hover:shadow-lg transition">
                                <h3 className="text-blue-600 font-bold text-xl mb-2">
                                    {i + 1}
                                </h3>
                                <p className="text-gray-600 text-sm">{step}</p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* STATS */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 text-center">

                    <h2 className="text-3xl font-bold mb-10">
                        Results That Matter 📊
                    </h2>

                    <div className="grid md:grid-cols-4 gap-6">

                        {[
                            { num: "95%", label: "Target Accuracy" },
                            { num: "3X", label: "Conversion Rate" },
                            { num: "70%", label: "Cost Reduction" },
                            { num: "24/7", label: "Optimization" }
                        ].map((item, i) => (
                            <div key={i} className="p-6 bg-gray-50 rounded-xl shadow hover:shadow-lg transition">
                                <h3 className="text-blue-600 font-bold text-3xl mb-2">
                                    {item.num}
                                </h3>
                                <p className="text-gray-600 text-sm">{item.label}</p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* CTA */}
            <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center">

                <h2 className="text-3xl font-bold mb-4">
                    Ready to Target Smarter? 🎯
                </h2>

                <p className="mb-8">
                    Let’s create personalized campaigns that actually convert.
                </p>

                <div className="flex justify-center gap-4 flex-wrap">
                    <button className="px-8 py-3 bg-white text-blue-600 rounded-lg hover:bg-gray-100 transition">
                        Get Started
                    </button>

                    <button className="px-8 py-3 border border-white rounded-lg hover:bg-white hover:text-blue-600 transition">
                        Talk to Expert
                    </button>
                </div>

            </section>

        </PageLayout>
    );
}
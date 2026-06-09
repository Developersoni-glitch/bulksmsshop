import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import { FaCode, FaMobileAlt, FaRocket, FaCheckCircle } from "react-icons/fa";

export default function SketchToHtmlConversionServices() {

    const services = [
        {
            icon: <FaCode />,
            title: "Pixel Perfect Coding",
            desc: "Convert Sketch designs into clean, semantic and pixel-perfect HTML code."
        },
        {
            icon: <FaMobileAlt />,
            title: "Responsive Design",
            desc: "Fully mobile-friendly layouts that work smoothly on all devices."
        },
        {
            icon: <FaRocket />,
            title: "Fast Performance",
            desc: "Optimized code for faster loading and better user experience."
        },
        {
            icon: <FaCheckCircle />,
            title: "Cross Browser",
            desc: "Compatible with Chrome, Firefox, Safari & all modern browsers."
        },
    ];

    return (
        <PageLayout title="Sketch to HTML Conversion">

            {/* HERO SECTION */}
            <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-white text-center">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Sketch to <span className="text-blue-600">HTML Conversion</span>
                </h1>

                <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>

                <p className="text-gray-600 max-w-2xl mx-auto">
                    Transform your Sketch designs into high-quality, responsive, and fast-loading HTML websites.
                </p>
            </section>


            {/* FEATURES GRID */}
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


            {/* PROCESS SECTION */}
            <section className="py-20 bg-blue-50">
                <div className="max-w-7xl mx-auto px-4 text-center">

                    <h2 className="text-3xl font-bold mb-10">
                        Our Process 🚀
                    </h2>

                    <div className="grid md:grid-cols-4 gap-6">

                        {["Design Review", "HTML Coding", "Testing", "Delivery"].map((step, i) => (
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


            {/* CTA SECTION */}
            <section className="py-20 bg-white text-center">
                <h2 className="text-3xl font-bold mb-4">
                    Ready to Convert Your Design? 🎯
                </h2>

                <p className="text-gray-600 mb-8">
                    Let’s turn your Sketch file into a fully functional website.
                </p>

                <div className="flex justify-center gap-4 flex-wrap">
                    <button className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                        Get Started
                    </button>

                    <button className="px-8 py-3 border rounded-lg hover:bg-gray-100 transition">
                        Contact Us
                    </button>
                </div>
            </section>

        </PageLayout>
    );
}
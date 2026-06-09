import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function PsdToHtmlConversionServices() {

    const services = [
        {
            icon: "fas fa-layer-group",
            title: "Pixel Perfect Design",
            desc: "Convert PSD designs into pixel-perfect HTML with exact spacing, fonts, and layout."
        },
        {
            icon: "fas fa-code",
            title: "Clean Code",
            desc: "Well-structured, semantic and SEO-friendly HTML/CSS code for better performance."
        },
        {
            icon: "fas fa-mobile-alt",
            title: "Responsive Design",
            desc: "Fully responsive across all devices — mobile, tablet, and desktop."
        },
        {
            icon: "fas fa-bolt",
            title: "Fast Loading",
            desc: "Optimized code ensuring lightning-fast loading speed and performance."
        },
        {
            icon: "fas fa-globe",
            title: "Cross Browser",
            desc: "Works perfectly on Chrome, Firefox, Safari, Edge and all modern browsers."
        },
        {
            icon: "fas fa-headset",
            title: "Support",
            desc: "Dedicated support team to help you anytime during and after delivery."
        }
    ];

    return (
        <PageLayout title="PSD to HTML Conversion">

            <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-white">

                <div className="max-w-7xl mx-auto px-4">

                    {/* HEADER */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            PSD to <span className="text-blue-600">HTML Conversion</span>
                        </h1>

                        <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>

                        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            We convert your PSD designs into high-quality, responsive, and pixel-perfect HTML websites with clean and optimized code.
                        </p>
                    </div>

                    {/* SERVICES GRID */}
                    <div className="grid md:grid-cols-3 gap-8">

                        {services.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative p-6 rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
                            >

                                {/* HOVER BG */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-500 opacity-0 group-hover:opacity-100 transition duration-300"></div>

                                <div className="relative z-10 text-center">

                                    {/* ICON */}
                                    <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xl group-hover:bg-white group-hover:text-blue-600 transition">
                                        <i className={item.icon}></i>
                                    </div>

                                    {/* TITLE */}
                                    <h3 className="text-xl font-semibold mb-3 text-gray-900 group-hover:text-white transition">
                                        {item.title}
                                    </h3>

                                    {/* DESC */}
                                    <p className="text-gray-600 text-sm leading-relaxed group-hover:text-white/90 transition">
                                        {item.desc}
                                    </p>

                                </div>

                            </motion.div>
                        ))}

                    </div>

                    {/* EXTRA SECTION */}
                    <div className="mt-20 grid md:grid-cols-2 gap-10 items-center">

                        {/* LEFT */}
                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                Why Choose Our PSD to HTML Service?
                            </h2>

                            <p className="text-gray-600 mb-6">
                                We deliver high-quality frontend code with best practices, ensuring scalability,
                                responsiveness, and top performance for your website.
                            </p>

                            <ul className="space-y-3 text-gray-700">
                                <li>✔ 100% Hand-coded HTML/CSS</li>
                                <li>✔ SEO Friendly Structure</li>
                                <li>✔ W3C Validated Code</li>
                                <li>✔ Bootstrap / Tailwind Support</li>
                                <li>✔ Fast Delivery</li>
                            </ul>
                        </div>

                        {/* RIGHT */}
                        <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-xl">
                            <h3 className="text-2xl font-bold mb-4">
                                Ready to Convert Your Design?
                            </h3>

                            <p className="mb-6">
                                Let’s turn your PSD into a fully functional, responsive website today.
                            </p>

                            <button className="px-6 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition">
                                Get Started
                            </button>
                        </div>

                    </div>

                </div>

            </section>

        </PageLayout>
    );
}
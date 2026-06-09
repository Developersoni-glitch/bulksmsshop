import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function PsdToWordpressConversionServices() {

    const features = [
        {
            icon: "fab fa-wordpress",
            title: "Custom WP Themes",
            desc: "Convert PSD into fully functional custom WordPress themes."
        },
        {
            icon: "fas fa-cogs",
            title: "Easy Admin Panel",
            desc: "User-friendly dashboard to manage content without coding."
        },
        {
            icon: "fas fa-plug",
            title: "Plugin Integration",
            desc: "Integrate powerful plugins for SEO, security & performance."
        },
        {
            icon: "fas fa-mobile-alt",
            title: "Responsive Design",
            desc: "Mobile-friendly layouts that work on all devices."
        },
        {
            icon: "fas fa-tachometer-alt",
            title: "Optimized Speed",
            desc: "Fast loading WordPress websites with optimized assets."
        },
        {
            icon: "fas fa-shield-alt",
            title: "Secure & Scalable",
            desc: "Secure code with scalability for future growth."
        }
    ];

    return (
        <PageLayout title="PSD to WordPress Conversion">

            <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-white">

                <div className="max-w-7xl mx-auto px-4">

                    {/* HEADER */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            PSD to <span className="text-blue-600">WordPress Conversion</span>
                        </h1>

                        <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>

                        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            Turn your PSD designs into dynamic, fully manageable WordPress websites
                            with custom themes, plugins, and powerful admin controls.
                        </p>
                    </div>

                    {/* FEATURES */}
                    <div className="grid md:grid-cols-3 gap-8">

                        {features.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative p-6 rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
                            >

                                {/* HOVER */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-500 opacity-0 group-hover:opacity-100 transition duration-300"></div>

                                <div className="relative z-10 text-center">

                                    {/* ICON */}
                                    <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-xl group-hover:bg-white transition">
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

                    {/* PROCESS */}
                    <div className="mt-24">

                        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                            Our WordPress Development Process
                        </h2>

                        <div className="grid md:grid-cols-4 gap-6 text-center">

                            {[
                                "PSD Analysis",
                                "Theme Development",
                                "Plugin Setup",
                                "Testing & Launch"
                            ].map((step, index) => (
                                <div key={index} className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
                                    <div className="text-blue-600 font-bold text-xl mb-2">
                                        {index + 1}
                                    </div>
                                    <p className="text-gray-700">{step}</p>
                                </div>
                            ))}

                        </div>

                    </div>

                    {/* WHY SECTION */}
                    <div className="mt-24 grid md:grid-cols-2 gap-10 items-center">

                        <div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                Why Choose Our WordPress Service?
                            </h2>

                            <p className="text-gray-600 mb-6">
                                We create powerful WordPress websites that are easy to manage,
                                scalable, and optimized for performance and SEO.
                            </p>

                            <ul className="space-y-3 text-gray-700">
                                <li>✔ Custom Theme Development</li>
                                <li>✔ SEO Optimized Structure</li>
                                <li>✔ Easy Content Management</li>
                                <li>✔ Plugin & API Integration</li>
                                <li>✔ Ongoing Support</li>
                            </ul>
                        </div>

                        <div className="bg-blue-600 text-white p-8 rounded-3xl shadow-xl">
                            <h3 className="text-2xl font-bold mb-4">
                                Launch Your WordPress Site 🚀
                            </h3>

                            <p className="mb-6">
                                Let’s build a powerful, flexible and scalable website for your business.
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
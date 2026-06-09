import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function PsdToHtml5ConversionServices() {

    const features = [
        {
            icon: "fas fa-code",
            title: "Semantic HTML5",
            desc: "Clean and meaningful HTML5 tags for better SEO and structure."
        },
        {
            icon: "fas fa-magic",
            title: "CSS3 Animations",
            desc: "Smooth transitions, hover effects and modern UI animations."
        },
        {
            icon: "fas fa-mobile-alt",
            title: "Fully Responsive",
            desc: "Optimized layouts for mobile, tablet, and desktop devices."
        },
        {
            icon: "fas fa-tachometer-alt",
            title: "High Performance",
            desc: "Lightweight and optimized code for fast loading speed."
        },
        {
            icon: "fas fa-search",
            title: "SEO Friendly",
            desc: "Search engine optimized structure for better rankings."
        },
        {
            icon: "fas fa-shield-alt",
            title: "Clean & Secure",
            desc: "W3C validated, secure and scalable code architecture."
        }
    ];

    return (
        <PageLayout title="PSD to HTML5 Conversion">

            <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-white">

                <div className="max-w-7xl mx-auto px-4">

                    {/* HEADER */}
                    <div className="text-center mb-16">
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            PSD to <span className="text-blue-600">HTML5 Conversion</span>
                        </h1>

                        <div className="w-24 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>

                        <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                            Transform your PSD designs into modern HTML5 websites using semantic structure,
                            CSS3 animations, and optimized performance techniques.
                        </p>
                    </div>

                    {/* FEATURE CARDS */}
                    <div className="grid md:grid-cols-3 gap-8">

                        {features.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group relative p-6 rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden"
                            >

                                {/* HOVER GRADIENT */}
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

                    {/* TECH STACK SECTION 🔥 */}
                    <div className="mt-24 text-center">

                        <h2 className="text-3xl font-bold text-gray-900 mb-10">
                            Technologies We Use
                        </h2>

                        <div className="flex flex-wrap justify-center gap-6">

                            {["HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind"].map((tech, index) => (
                                <div
                                    key={index}
                                    className="px-6 py-3 bg-white border rounded-xl shadow hover:shadow-lg transition text-gray-700 font-medium"
                                >
                                    {tech}
                                </div>
                            ))}

                        </div>

                    </div>

                    {/* PROCESS SECTION */}
                    <div className="mt-24 grid md:grid-cols-4 gap-6 text-center">

                        {[
                            "PSD Review",
                            "HTML5 Structuring",
                            "Styling & Animation",
                            "Testing & Delivery"
                        ].map((step, index) => (
                            <div key={index} className="p-6 bg-white rounded-2xl shadow hover:shadow-lg transition">
                                <div className="text-blue-600 font-bold text-xl mb-2">
                                    {index + 1}
                                </div>
                                <p className="text-gray-700">{step}</p>
                            </div>
                        ))}

                    </div>

                    {/* CTA SECTION */}
                    <div className="mt-24 bg-blue-600 text-white p-10 rounded-3xl text-center shadow-xl">

                        <h2 className="text-3xl font-bold mb-4">
                            Ready to Convert Your PSD into HTML5?
                        </h2>

                        <p className="mb-6 text-white/90">
                            Get a modern, fast and responsive website built with latest HTML5 standards.
                        </p>

                        <div className="flex justify-center gap-4 flex-wrap">

                            <button className="px-8 py-3 bg-white text-blue-600 rounded-xl font-semibold hover:bg-gray-100 transition">
                                Get Started
                            </button>

                            <button className="px-8 py-3 border border-white rounded-xl hover:bg-white hover:text-blue-600 transition">
                                View Samples
                            </button>

                        </div>

                    </div>

                </div>

            </section>

        </PageLayout>
    );
}
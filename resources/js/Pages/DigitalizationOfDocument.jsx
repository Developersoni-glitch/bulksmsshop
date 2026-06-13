import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";

export default function DigitalizationOfDocument() {

    const services = [
        {
            icon: "fas fa-file-alt",
            title: "Document Scanning",
            desc: "Convert physical documents into high-quality digital formats with accuracy."
        },
        {
            icon: "fas fa-search",
            title: "OCR Technology",
            desc: "Extract text from images & PDFs with advanced OCR automation."
        },
        {
            icon: "fas fa-cloud-upload-alt",
            title: "Cloud Storage",
            desc: "Secure cloud-based storage for easy access anytime, anywhere."
        },
        {
            icon: "fas fa-lock",
            title: "Data Security",
            desc: "Advanced encryption to keep your documents safe and protected."
        },
        {
            icon: "fas fa-sync-alt",
            title: "Workflow Automation",
            desc: "Automate document processing and approvals efficiently."
        },
        {
            icon: "fas fa-database",
            title: "Data Management",
            desc: "Organize, search & manage documents seamlessly."
        }
    ];

    return (
        <PageLayout title="Digitalization of Document - BULK SMS SHOP">

            {/* HERO SECTION */}
            <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50">

                <div className="max-w-7xl mx-auto px-4 text-center">

                    <motion.h1
                        initial={{ opacity: 0, y: -30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold text-gray-900 mb-6"
                    >
                        Smart <span className="text-blue-600">Document Digitalization</span>
                    </motion.h1>

                    <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-8">
                        Transform paper into powerful digital assets with OCR, cloud storage,
                        and automated workflows — faster, smarter, and secure.
                    </p>

                    <div className="flex justify-center gap-4 flex-wrap">
                        <button className="px-8 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition">
                            Get Started 🚀
                        </button>
                        <button className="px-8 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition">
                            View Demo
                        </button>
                    </div>

                </div>

            </section>

            {/* SERVICES */}
            <section className="py-20 bg-white">

                <div className="max-w-7xl mx-auto px-4">

                    <div className="grid md:grid-cols-3 gap-8">

                        {services.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative p-6 rounded-3xl bg-white border border-gray-100 shadow-md hover:shadow-2xl transition overflow-hidden"
                            >

                                {/* HOVER EFFECT */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-500 opacity-0 group-hover:opacity-100 transition duration-300"></div>

                                <div className="relative z-10 text-center">

                                    <div className="text-4xl text-blue-600 mb-4 group-hover:text-white transition">
                                        <i className={item.icon}></i>
                                    </div>

                                    <h3 className="text-xl font-semibold mb-3 text-gray-900 group-hover:text-white transition">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm group-hover:text-white/90 transition">
                                        {item.desc}
                                    </p>

                                </div>

                            </motion.div>
                        ))}

                    </div>

                </div>

            </section>

            {/* STATS SECTION */}
            <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">

                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-6 text-center">

                    {[
                        { number: "10K+", label: "Documents Digitized" },
                        { number: "99%", label: "Accuracy Rate" },
                        { number: "500+", label: "Clients Served" },
                        { number: "24/7", label: "Support" }
                    ].map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 }}
                            className="p-6 bg-white/10 rounded-2xl backdrop-blur-lg"
                        >
                            <h3 className="text-3xl font-bold mb-2">{item.number}</h3>
                            <p className="text-sm">{item.label}</p>
                        </motion.div>
                    ))}

                </div>

            </section>

            {/* CTA */}
            <section className="py-20 bg-white text-center">

                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Ready to Go Paperless? 📄➡️💻
                </h2>

                <p className="text-gray-600 mb-8">
                    Start your digital transformation journey today.
                </p>

                <button className="px-10 py-4 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition">
                    Contact Us Now
                </button>

            </section>

        </PageLayout>
    );
}
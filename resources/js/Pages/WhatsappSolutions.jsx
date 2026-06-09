import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function WhatsappSolutions() {

    const features = [
        {
            icon: "fab fa-whatsapp",
            title: "Automated Messaging",
            desc: "Send instant notifications, OTPs, and updates automatically to your users."
        },
        {
            icon: "fas fa-robot",
            title: "Chatbot Integration",
            desc: "Automate customer support with AI-powered WhatsApp chatbots."
        },
        {
            icon: "fas fa-shopping-cart",
            title: "Commerce Ready",
            desc: "Sell products directly through WhatsApp with catalog & quick replies."
        },
        {
            icon: "fas fa-user-check",
            title: "Verified Business",
            desc: "Build trust with official WhatsApp verified green tick account."
        },
        {
            icon: "fas fa-bolt",
            title: "Instant Delivery",
            desc: "Reach customers instantly with high delivery & open rates."
        },
        {
            icon: "fas fa-chart-line",
            title: "Analytics",
            desc: "Track message performance and customer engagement in real-time."
        }
    ];

    return (
        <PageLayout title="WhatsApp Solutions">

            {/* HERO SECTION */}
            <section className="py-20 bg-gradient-to-br from-white via-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10 items-center">

                    {/* LEFT */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                            Power Your Business with <span className="text-blue-600">WhatsApp API</span>
                        </h1>

                        <p className="text-gray-600 text-lg mb-8">
                            Engage customers where they are most active. Automate conversations,
                            boost sales, and deliver real-time support using WhatsApp Business API.
                        </p>

                        <div className="flex gap-4">
                            <button className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition">
                                Get Started
                            </button>

                            <button className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition">
                                Book Demo
                            </button>
                        </div>
                    </motion.div>

                    {/* RIGHT WHATSAPP UI CARD */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="bg-white p-6 rounded-3xl shadow-2xl border w-full max-w-sm mx-auto">

                            <div className="flex items-center gap-3 mb-4">
                                <i className="fab fa-whatsapp text-green-500 text-2xl"></i>
                                <h3 className="font-semibold">Business Chat</h3>
                            </div>

                            <div className="space-y-3 text-sm">
                                <div className="bg-gray-100 p-3 rounded-lg">
                                    Hello 👋 How can we help you?
                                </div>

                                <div className="bg-blue-600 text-white p-3 rounded-lg ml-auto w-fit">
                                    I want to know about pricing
                                </div>

                                <div className="bg-gray-100 p-3 rounded-lg">
                                    Sure! Click below 👇
                                </div>

                                <button className="w-full mt-2 py-2 bg-blue-600 text-white rounded-lg">
                                    View Plans
                                </button>
                            </div>

                        </div>
                    </motion.div>

                </div>
            </section>


            {/* FEATURES SECTION */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">

                    <div className="text-center mb-14">
                        <h2 className="text-3xl font-bold text-gray-900">
                            Powerful WhatsApp Features
                        </h2>
                        <p className="text-gray-600 mt-4">
                            Everything you need to scale your business communication
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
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

                </div>
            </section>


            {/* STATS SECTION */}
            <section className="py-20 bg-blue-600 text-white">
                <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-3 gap-10 text-center">

                    <div>
                        <h2 className="text-4xl font-bold">98%</h2>
                        <p className="mt-2">Open Rate</p>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold">5X</h2>
                        <p className="mt-2">Higher Engagement</p>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold">Instant</h2>
                        <p className="mt-2">Message Delivery</p>
                    </div>

                </div>
            </section>


            {/* CTA SECTION */}
            <section className="py-20 bg-white text-center">
                <h2 className="text-3xl font-bold mb-6">
                    Ready to Grow with WhatsApp?
                </h2>

                <p className="text-gray-600 mb-8">
                    Start engaging your customers like never before 🚀
                </p>

                <button className="px-8 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow">
                    Start Now
                </button>
            </section>

        </PageLayout>
    );
}
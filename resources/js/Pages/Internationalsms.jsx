import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import {
    Globe2,
    Send,
    ShieldCheck,
    BellRing,
    BarChart3,
    CheckCircle2,
    ArrowRight,
    Smartphone,
    Zap,
    Users,
    Clock3,
    Sparkles,
    RefreshCw,
    ClipboardList,
    User,
    Calendar,
    Link,
    Flag


} from "lucide-react";




export default function InternationalSMS() {

    const services=[
        {
            icon: <Globe2 size={28} />,
            title: "Worldwide SMS Connectivity",
            desc: "Send SMS globally with premium international routing and instant delivery.",
            color:
                "from-cyan-500 to-blue-600 bg-gradient-to-r border-cyan-100 bg-cyan-50",
        },

        {
            icon: <ShieldCheck size={28} />,
            title: "Secure Communication",
            desc: "Enterprise-grade infrastructure with reliable and encrypted messaging.",
            color:
                "from-green-500 to-emerald-600 bg-gradient-to-r border-green-100 bg-green-50",
        },

        {
            icon: <BellRing size={28} />,
            title: "Instant SMS Delivery",
            desc: "Deliver OTPs, alerts, reminders and notifications globally in real-time.",
            color:
                "from-pink-500 to-purple-600 bg-gradient-to-r border-pink-100 bg-pink-50",
        },
    ];

    const features=[
        {
            icon: <Globe2 size={24} />,
            title: "Global Coverage",
            desc: "Reach customers in more than 200 countries worldwide through reliable SMS routes."
        },
        {
            icon: <Zap size={24} />,
            title: "Reliable Routing",
            desc: "High-quality routing ensures fast and dependable message delivery."
        },
        {
            icon: <Globe2 size={24} />,
            title: "International Reach",
            desc: "Connect with overseas customers and expand your business globally."
        },
        {
            icon: <RefreshCw size={24} />,
            title: "Consistency",
            desc: "Stable performance and uninterrupted messaging services for businesses."
        },
        {
            icon: <BarChart3 size={24} />,
            title: "Delivery Confidence",
            desc: "Advanced monitoring systems provide high delivery success rates."
        },
        {
            icon: <ShieldCheck size={24} />,
            title: "Secure Platform",
            desc: "Enterprise-grade security protects your campaigns and customer data."
        },
        {
            icon: <BarChart3 size={24} />,
            title: "Real-Time Analytics",
            desc: "Track campaign performance with live analytics and delivery insights."
        },
        {
            icon: <ClipboardList size={24} />,
            title: "Campaign Reporting",
            desc: "Get daily and weekly reports to measure campaign effectiveness."
        },
        {
            icon: <User size={24} />,
            title: "Message Personalization",
            desc: "Send customized messages tailored to individual recipients."
        },
        {
            icon: <Users size={24} />,
            title: "Group Management",
            desc: "Create and manage contact groups for targeted campaigns."
        },
        {
            icon: <Calendar size={24} />,
            title: "Scheduled Messaging",
            desc: "Schedule SMS campaigns in advance for automated delivery."
        },
        {
            icon: <Link size={24} />,
            title: "Easy API Integration",
            desc: "Integrate International SMS services into websites, apps, and software."
        }
    ];


    return (
        <PageLayout>

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-white py-24 ">

                {/* BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    <motion.div
                        animate={{
                            x: [0, 120, 0],
                            y: [0, 60, 0],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-cyan-200/40 rounded-full blur-[120px]"
                    />

                    <motion.div
                        animate={{
                            x: [0, -120, 0],
                            y: [0, -60, 0],
                        }}
                        transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[120px]"
                    />

                    {/* WAVE */}
                    <motion.div
                        animate={{
                            x: [0, 50, 0],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="absolute bottom-0 left-0 w-full opacity-20"
                    >
                        <svg
                            viewBox="0 0 1440 320"
                            className="w-full"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fill="url(#waveGradient)"
                                fillOpacity="1"
                                d="M0,160L60,149.3C120,139,240,117,360,117.3C480,117,600,139,720,149.3C840,160,960,160,1080,149.3C1200,139,1320,117,1380,106.7L1440,96L1440,320L0,320Z"
                            ></path>

                            <defs>
                                <linearGradient id="waveGradient">
                                    <stop stopColor="#06b6d4" />
                                    <stop offset="1" stopColor="#2563eb" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </motion.div>

                    {/* GRID */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:70px_70px]"></div>

                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                        >

                            <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">
                                <Sparkles size={18} />
                                International SMS Provider
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">
                                Powerful
                                <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                                    International SMS
                                </span>
                            </h1>

                            <p className="text-gray-600 text-lg leading-relaxed mt-3 max-w-2xl">
                                International SMS is the best way to send and receive instant , reliable communication from your overseas clients.
                                We send International SMS to countries world wide. SMS knows no bound and neither should you. International SMS and global reach using dedicated number and alpha tags on time and secured.
                            </p>

                        </motion.div>

                        {/* RIGHT */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            className="relative"
                        >

                            <div className="relative bg-white border border-gray-200 rounded-[40px] p-10 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

                                <div className="absolute top-0 right-0 w-60 h-60 bg-cyan-200/40 rounded-full blur-3xl"></div>

                                <div className="relative z-10 space-y-6">

                                    {services.map((item, index) => (
                                        <motion.div
                                            key={index}
                                            whileHover={{ scale: 1.03 }}
                                            className={`flex items-center gap-4 rounded-2xl p-5 border ${item.color.split(" ")[3]} ${item.color.split(" ")[4]}`}
                                        >

                                            <div
                                                className={`w-14 h-14 rounded-2xl ${item.color
                                                    .split(" ")
                                                    .slice(0, 3)
                                                    .join(" ")} flex items-center justify-center text-white shadow-lg`}
                                            >
                                                {item.icon}
                                            </div>

                                            <div>
                                                <h4 className="text-gray-900 font-bold text-lg">
                                                    {item.title}
                                                </h4>

                                                <p className="text-gray-500 text-sm">
                                                    {item.desc}
                                                </p>
                                            </div>

                                        </motion.div>
                                    ))}

                                </div>

                            </div>

                        </motion.div>

                    </div>

                </div>

            </section>


            {/* Features */}
            <section className="py-24 bg-gray-50">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center">

                        <h2 className="text-4xl lg:text-6xl font-black text-gray-900">
                            Features Of{" "}
                            <span className="text-blue-600">
                                International SMS
                            </span>
                        </h2>

                        <p className="text-gray-600 mt-3 max-w-4xl text-sm md:text-base mx-auto leading-relaxed">
                            Bulk SMS Shop provides a reliable International SMS service that helps you connect with your global customers instantly.
                            Our high-quality routes ensure fast delivery across countries with maximum uptime and minimum latency.
                            Easy API integration allows seamless connection with your applications, CRM, or software.
                            You also get real-time delivery reports, detailed analytics, and daily/weekly tracking to monitor campaign performance effectively.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

                        {features.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index*0.1 }}
                                viewport={{ once: true }}
                                className="group relative bg-white rounded-3xl border border-gray-200 p-8 shadow-lg overflow-hidden
                                  hover:-translate-y-3 hover:border-blue-200
                                  hover:shadow-[0_20px_60px_rgba(59,130,246,0.20)]
                                  transition-all duration-500"
                            >
                                {/* Hover Gradient */}
                                <div className="absolute top-0 left-0 w-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:w-full transition-all duration-500"></div>

                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg mb-6">
                                    {item.icon}
                                    {/* <Zap size={24} /> */}

                                </div>

                                <h3 className="text-2xl font-black text-gray-900">
                                    {item.title}
                                </h3>

                                <p className="text-gray-600 mt-4 leading-relaxed ">
                                    {item.desc}
                                </p>

                            </motion.div>
                        ))}

                    </div>

                </div>

            </section>


            {/* Supported Countries */}
            <section className="py-20 bg-white">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center">

                        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-cyan-50 text-cyan-700 font-medium">
                            <Flag size={16} />
                            Global Coverage
                        </span>

                        <h2 className="mt-6 text-4xl lg:text-6xl font-black text-gray-900">
                            Top Countries We Support
                        </h2>

                        <p className="mt-4 text-gray-600 max-w-3xl mx-auto">
                            Reach customers across the globe with our reliable International SMS network.
                        </p>

                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mt-16">

                        {[
                            "Philippines",
                            "USA",
                            "UAE",
                            "China",
                            "Afghanistan",
                            "Singapore",
                            "Nigeria",
                            "Qatar",
                            "Thailand",
                            "Canada",
                            "Russia",
                            "Saudi Arabia",
                            "Oman",
                            "Germany",
                            "Indonesia",
                            "Latvia",
                            "United Kingdom",
                            "India",
                            "Bangladesh",
                            "Bahrain",
                            "Kuwait",
                            "Nepal",
                            "Malaysia",
                            "Australia",
                            "Italy",
                            "South Africa",
                            "Spain",
                            "Poland",
                        ].map((country, index) => (
                            <div
                                key={index}
                                className="bg-gray-50 border border-gray-200 rounded-2xl p-5 text-center font-semibold text-gray-700 hover:border-cyan-300 hover:shadow-lg transition-all duration-300"
                            >
                                {country}
                            </div>
                        ))}

                    </div>

                </div>

            </section>



        </PageLayout>
    );
}

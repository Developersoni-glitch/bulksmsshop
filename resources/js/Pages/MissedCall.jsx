import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import {
    ArrowRight,
    CheckCircle2,
    PhoneCall,
    Headphones,
    Globe2,
    ShieldCheck,
    Users,
    Clock3,
    BadgeHelp,
    Zap,
    Sparkles,
    BarChart3,
} from "lucide-react";

import { Link } from "@inertiajs/react";

export default function MissedCall() {

    const services=[
        {
            icon: <PhoneCall size={28} />,
            title: "Lead Generation",
            desc: "Capture customer interest instantly through missed call campaigns.",
            color:
                "from-cyan-500 to-blue-600 bg-gradient-to-r border-cyan-100 bg-cyan-50",
        },

        {
            icon: <Headphones size={28} />,
            title: "Automated SMS & IVR",
            desc: "Send instant SMS responses and IVR messages after every missed call.",
            color:
                "from-green-500 to-emerald-600 bg-gradient-to-r border-green-100 bg-green-50",
        },

        {
            icon: <ShieldCheck size={28} />,
            title: "CRM & API Integration",
            desc: "Integrate missed call data directly with CRM and business applications.",
            color:
                "from-pink-500 to-purple-600 bg-gradient-to-r border-pink-100 bg-pink-50",
        },
    ];

    const features=[
        {
            icon: <PhoneCall size={30} />,
            title: "Real Time Lead Capture",
            desc: "Automatically capture customer information whenever a missed call is received.",
        },

        {
            icon: <Headphones size={30} />,
            title: "Automated Customer Engagement",
            desc: "Trigger auto-reply SMS, welcome messages, callbacks and IVR responses.",
        },

        {
            icon: <BarChart3 size={30} />,
            title: "Reports & Analytics",
            desc: "Monitor campaign performance with detailed reports and customer activity tracking.",
        },
    ];

    const stats=[
             {
            icon: <Zap size={30} />,
            number: 99,
            suffix: "%",
            label: "Service Availability",
            color: "text-blue-500",
            border: "border-blue-100",
        },
        {
            icon: <Users size={30} />,
            number: 10000,
            suffix: "+",
            label: "Leads Generated",
            color: "text-cyan-500",
            border: "border-cyan-100",
        },

        {
            icon: <Clock3 size={30} />,
            number: 24,
            suffix: "/7",
            label: "Support Available",
            color: "text-yellow-500",
            border: "border-yellow-100",
        },

        {
            icon: <Globe2 size={30} />,
            number: 190,
            suffix: "+",
            label: "Network Covered",
            color: "text-green-500",
            border: "border-green-100",
        },
    ];

    const benefits=[
        "Enhance Leads",
        "Campaign & Lead Generation",
        "Timely Call Reports",
        // "Automated SMS",
        "24×7 Support",
        "API Integration",
        "Missed Call Data Management",
        "Auto Reply SMS",
        // "Welcome SMS",
        "Number Of Choice",
    ];

    return (
        <PageLayout title="Missed Call">

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-white py-24 lg:py-32">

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
                                Missed Call Service Provider
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">
                                Track Your
                                <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                                    Missed Calls

                                </span>
                            </h1>

                            <p className="text-gray-600 text-lg leading-relaxed mt-8 max-w-2xl">
                                A Missed Call Service enables businesses to easily engage with customers
                                while enhancing lead generation and campaign effectiveness. It helps
                                organizations capture customer interest instantly without any cost to the caller.
                            </p>

                            <p className="text-gray-500 text-lg leading-relaxed mt-5">
                                The service can be integrated with leading CRM platforms and automated
                                workflows. Customers simply give a missed call, and the system can trigger
                                auto-reply SMS, IVR messages, callbacks, and lead management processes in
                                real time.
                            </p>



                        </motion.div>

                        {/* RIGHT */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            className="relative flex justify-center"
                        >
                            {/* Background Glow */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl"></div>
                            </div>

                            {/* Mobile Mockup */}
                            <div className="relative z-10 w-[340px] rounded-[40px] border border-gray-200 bg-white p-5 shadow-[0_25px_80px_rgba(0,0,0,0.12)]">

                                {/* Top */}
                                <div className="flex items-center justify-between border-b pb-4">
                                    <div>
                                        <p className="text-xs text-gray-500">Missed Call Dashboard</p>
                                        <h3 className="font-bold text-gray-900">Live Activity</h3>
                                    </div>

                                    <div className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></div>
                                </div>

                                {/* Main Stats */}
                                <div className="mt-6 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 p-6 text-white">
                                    <p className="text-sm opacity-90">Today's Leads</p>
                                    <h2 className="mt-2 text-4xl font-black">1,248</h2>

                                    <div className="mt-4 flex items-center gap-2 text-sm">
                                        <Zap size={16} />
                                        <span>+28% Growth Today</span>
                                    </div>
                                </div>

                                {/* Activities */}
                                <div className="mt-5 space-y-4">

                                    <div className="flex items-center justify-between rounded-2xl bg-gray-50 p-4">
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                New Missed Call
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Lead Captured Successfully
                                            </p>
                                        </div>

                                        <PhoneCall className="text-cyan-500" />
                                    </div>

                                    <div className="flex items-center justify-between rounded-2xl bg-gray-50 p-4">
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                Auto SMS Sent
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Welcome Message Delivered
                                            </p>
                                        </div>

                                        <CheckCircle2 className="text-green-500" />
                                    </div>

                                    <div className="flex items-center justify-between rounded-2xl bg-gray-50 p-4">
                                        <div>
                                            <p className="font-semibold text-gray-900">
                                                CRM Updated
                                            </p>
                                            <p className="text-sm text-gray-500">
                                                Customer Added Automatically
                                            </p>
                                        </div>

                                        <ShieldCheck className="text-blue-500" />
                                    </div>

                                </div>
                            </div>

                            {/* Floating Cards */}
                            <motion.div
                                animate={{ y: [-10, 10, -10] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="absolute -left-6 top-20 rounded-2xl bg-white px-4 py-3 shadow-xl"
                            >
                                <p className="text-xs text-gray-500">Leads Today</p>
                                <h4 className="font-bold text-cyan-600">+523</h4>
                            </motion.div>

                            <motion.div
                                animate={{ y: [10, -10, 10] }}
                                transition={{ repeat: Infinity, duration: 4 }}
                                className="absolute -right-6 bottom-20 rounded-2xl bg-white px-4 py-3 shadow-xl"
                            >
                                <p className="text-xs text-gray-500">SMS Sent</p>
                                <h4 className="font-bold text-green-600">2.4K</h4>
                            </motion.div>
                        </motion.div>

                    </div>

                </div>

            </section>

            {/* STATS */}
            {/* <section className="py-20 bg-gray-50">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

                        {stats.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index*0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -8 }}
                                className={`bg-white border ${item.border} rounded-3xl p-8 text-center shadow-lg`}
                            >

                                <motion.div
                                    animate={{
                                        y: [0, -5, 0],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                    className={`${item.color} flex justify-center mb-4`}
                                >
                                    {item.icon}
                                </motion.div>

                                <h3 className="text-4xl font-black text-gray-900">

                                    <CountUp
                                        end={item.number}
                                        duration={3}
                                        decimals={item.number%1!==0? 1:0}
                                    />

                                    {item.suffix}

                                </h3>

                                <p className="text-gray-500 mt-2">
                                    {item.label}
                                </p>

                            </motion.div>
                        ))}

                    </div>

                </div>

            </section> */}

            {/* ABOUT CONTENT */}
            <section className="py-24 bg-white">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >

                            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-5 py-2 rounded-full text-blue-700 text-sm font-semibold mb-6">
                                <Sparkles size={18} />
                                Why Choose Us
                            </div>

                            <h2 className="text-4xl lg:text-4xl font-black text-gray-900 leading-tight">
                                Powerful <span className="text-blue-600">
                                    Missed Call Solutions
                                </span>
                            </h2>

                            <p className="text-gray-600 text-lg leading-relaxed mt-2">
                                Missed Call Service is one of the fastest and most effective lead generation
                                tools used by businesses across India. Customers can express interest simply
                                by giving a missed call, while businesses receive real-time data, automated
                                responses and actionable insights for customer engagement.
                            </p>

                            <div className="space-y-5 mt-10">

                                {benefits.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index*0.1 }}
                                        viewport={{ once: true }}
                                        className="flex items-center gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100"
                                    >

                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white">
                                            <CheckCircle2 size={20} />
                                        </div>

                                        <span className="text-gray-800 font-semibold">
                                            {item}
                                        </span>

                                    </motion.div>
                                ))}

                            </div>

                        </motion.div>

                        {/* RIGHT */}
                        <div className="grid gap-6">

                            {features.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index*0.15 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -6 }}
                                    className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-lg"
                                >

                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center mb-6 shadow-lg">
                                        {item.icon}
                                    </div>

                                    <h3 className="text-2xl font-black text-gray-900 mb-4">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {item.desc}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                    </div>

                </div>

            </section>


        </PageLayout>
    );
}

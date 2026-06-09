import React, { useEffect, useState } from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import {
    Megaphone,
    TrendingUp,
    SearchCode,
    Users,
    Rocket,
    Headphones,
    BarChart3,
    Target,
    BadgeDollarSign,
    CheckCircle2,
    ArrowRight,
} from "lucide-react";
import { Link } from "@inertiajs/react";

const services=[
    {
        icon: <Megaphone size={26} />,
        title: "Paid Ads Strategy",
        content:
            "High-converting Google Ads campaigns tailored to your business goals and audience targeting.",
    },
    {
        icon: <TrendingUp size={26} />,
        title: "Performance Tracking",
        content:
            "Real-time analytics and campaign optimization to maximize ROI, leads, and conversions.",
    },
    {
        icon: <SearchCode size={26} />,
        title: "Keyword Bidding",
        content:
            "Smart bidding strategies focused on high-performing keywords and quality traffic acquisition.",
    },
    {
        icon: <Users size={26} />,
        title: "Audience Targeting",
        content:
            "Reach the right customers with advanced audience segmentation and behavioral targeting.",
    },
    {
        icon: <Rocket size={26} />,
        title: "Fast Results",
        content:
            "Generate instant visibility, website traffic, and customer engagement with paid campaigns.",
    },
    {
        icon: <Headphones size={26} />,
        title: "24/7 Support",
        content:
            "Dedicated SEM experts available for campaign monitoring, optimization, and support.",
    },
];

const process=[
    {
        icon: <Target size={24} />,
        title: "Campaign Planning",
    },
    {
        icon: <SearchCode size={24} />,
        title: "Keyword Research",
    },
    {
        icon: <Megaphone size={24} />,
        title: "Ad Creation",
    },
    {
        icon: <BarChart3 size={24} />,
        title: "Performance Tracking",
    },
    {
        icon: <TrendingUp size={24} />,
        title: "ROI Optimization",
    },
];

function Counter({ end, suffix="", duration=2000 }) {
    const [count, setCount]=useState(0);

    useEffect(() => {
        let start=0;

        const increment=end/(duration/16);

        const timer=setInterval(() => {
            start+=increment;

            if (start>=end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [end, duration]);

    return (
        <h3 className="text-4xl font-black text-cyan-600">
            {count}
            {suffix}
        </h3>
    );
}

export default function SemServices() {
    return (
        <PageLayout title="SEM Services">

            <div className="relative overflow-hidden bg-white text-gray-900">

                {/* BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    <motion.div
                        animate={{
                            x: [0, 120, 0],
                            y: [0, 80, 0],
                        }}
                        transition={{
                            duration: 14,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-cyan-400/30 blur-[120px]"
                    />

                    <motion.div
                        animate={{
                            x: [0, -120, 0],
                            y: [0, -60, 0],
                        }}
                        transition={{
                            duration: 16,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-blue-400/30 blur-[120px]"
                    />

                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

                </div>

                {/* HERO */}
                <section className="relative z-10 px-4 pt-32 pb-24">

                    <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >

                            <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-700 backdrop-blur-xl">
                                Search Engine Marketing
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                                Smart
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    SEM
                                </span>
                                <br />
                                Services
                            </h1>

                            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">
                                Drive targeted traffic, increase conversions,
                                and scale your business faster with powerful
                                Search Engine Marketing campaigns.
                            </p>

                            {/* BUTTONS */}
                            <div className="mt-10 flex flex-wrap gap-4">

                                <Link
                                    href="/contact-us"
                                    className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-105"
                                >
                                    Start Campaign
                                </Link>

                                {/* <a
                                    href="/schedule-a-demo"
                                    className="rounded-2xl border border-black/10 bg-white px-8 py-4 font-semibold text-gray-800 transition-all duration-300 hover:border-cyan-500 hover:text-cyan-600"
                                >
                                    Talk to Expert
                                </a> */}

                            </div>

                            {/* STATS */}
                            <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">

                                <div>
                                    <Counter end={250} suffix="%" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Traffic Growth
                                    </p>
                                </div>

                                <div>
                                    <Counter end={180} suffix="+" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Active Campaigns
                                    </p>
                                </div>

                                <div>
                                    <Counter end={95} suffix="%" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        ROI Success
                                    </p>
                                </div>

                                <div>
                                    <Counter end={24} suffix="/7" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Expert Support
                                    </p>
                                </div>

                            </div>

                        </motion.div>

                        {/* RIGHT */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7 }}
                            className="relative"
                        >

                            <div className="relative overflow-hidden rounded-[36px] border border-black/5 bg-white p-4 shadow-[0_20px_80px_rgba(0,0,0,0.12)]">

                                <img
                                    src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1400&auto=format&fit=crop"
                                    alt="SEM Services"
                                    className="h-full w-full rounded-[28px] object-cover"
                                />

                            </div>

                            {/* FLOAT CARD */}
                            <motion.div
                                animate={{
                                    y: [0, -12, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute -bottom-8 -left-8 hidden rounded-3xl border border-black/5 bg-white p-5 shadow-2xl md:block"
                            >

                                <div className="flex items-center gap-4">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                                        <BadgeDollarSign size={26} />
                                    </div>

                                    <div>
                                        <h4 className="text-lg font-bold">
                                            High ROI Ads
                                        </h4>

                                        <p className="text-sm text-gray-500">
                                            Smart Paid Campaigns
                                        </p>
                                    </div>

                                </div>

                            </motion.div>

                        </motion.div>

                    </div>

                </section>

                {/* FEATURES */}
                <section className="relative z-10 px-4 pb-24">

                    <div className="mx-auto max-w-7xl">

                        <div className="mb-16 text-center">

                            <h2 className="text-5xl font-black">
                                SEM Service
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Features
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Powerful SEM strategies designed to maximize
                                clicks, leads, conversions, and business growth.
                            </p>

                        </div>

                        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                            {services.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index*0.08,
                                    }}
                                    whileHover={{
                                        y: -10,
                                    }}
                                    className="group relative overflow-hidden rounded-[32px] border border-black/5 bg-white/70 p-8 shadow-[0_10px_60px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-all duration-500 hover:border-cyan-500/20"
                                >

                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/40 to-blue-100/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
                                        {item.icon}
                                    </div>

                                    <h3 className="relative z-10 mt-6 text-2xl font-bold">
                                        {item.title}
                                    </h3>

                                    <p className="relative z-10 mt-4 text-[15px] leading-7 text-gray-600">
                                        {item.content}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                    </div>

                </section>

                {/* PROCESS */}
                <section className="relative z-10 px-4 pb-24">

                    <div className="mx-auto max-w-7xl rounded-[40px] border border-black/5 bg-gradient-to-r from-cyan-50 to-blue-50 p-10 shadow-[0_10px_60px_rgba(0,0,0,0.08)]">

                        <div className="text-center">

                            <h2 className="text-5xl font-black">
                                Our SEM
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Process
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Data-driven campaign workflow designed for
                                performance, conversions, and scalable growth.
                            </p>

                        </div>

                        <div className="mt-14 grid gap-6 md:grid-cols-5">

                            {process.map((item, index) => (
                                <motion.div
                                    key={index}
                                    whileHover={{ y: -8 }}
                                    className="group rounded-3xl bg-white p-6 text-center shadow-lg transition-all duration-300 hover:shadow-2xl"
                                >

                                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                                        {item.icon}
                                    </div>

                                    <h3 className="mt-5 text-lg font-bold text-gray-900">
                                        {item.title}
                                    </h3>

                                </motion.div>
                            ))}

                        </div>

                    </div>

                </section>

                {/* CTA */}
                {/* <section className="relative z-10 px-4 pb-28">

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="mx-auto max-w-7xl overflow-hidden rounded-[40px] bg-gradient-to-r from-cyan-600 to-blue-700 p-14 text-white shadow-[0_20px_80px_rgba(0,0,0,0.15)]"
                    >

                        <div className="grid items-center gap-10 lg:grid-cols-2">

                            <div>

                                <h2 className="text-5xl font-black leading-tight">
                                    Ready to Scale
                                    <br />
                                    Your Business?
                                </h2>

                                <p className="mt-6 max-w-2xl text-lg leading-8 text-cyan-50">
                                    Launch high-performance SEM campaigns and
                                    start generating more leads, sales, and ROI.
                                </p>

                            </div>

                            <div className="flex flex-wrap gap-5 lg:justify-end">

                                <a
                                    href="/contact-us"
                                    className="rounded-2xl bg-white px-8 py-4 font-semibold text-cyan-700 transition hover:scale-105"
                                >
                                    Start SEM Campaign
                                </a>

                                <a
                                    href="/schedule-a-demo"
                                    className="rounded-2xl border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-cyan-700"
                                >
                                    Schedule Consultation
                                </a>

                            </div>

                        </div>

                    </motion.div>

                </section> */}

            </div>

        </PageLayout>
    );
}

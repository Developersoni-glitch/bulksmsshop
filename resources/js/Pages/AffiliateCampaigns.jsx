import React, { useEffect, useState } from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import {
    Handshake,
    Users,
    TrendingUp,
    BadgeDollarSign,
    Globe,
    BarChart3,
    Megaphone,
    CheckCircle2,
    Target,
    BriefcaseBusiness,
} from "lucide-react";
import { Link } from "@inertiajs/react";

const features=[
    {
        icon: <Handshake size={24} />,
        title: "Affiliate Partnerships",
        content:
            "Build strong affiliate partnerships and promote products or services through performance-driven marketing campaigns.",
    },
    {
        icon: <BadgeDollarSign size={24} />,
        title: "Performance Based Earnings",
        content:
            "Earn through CPA, CPL, revenue sharing, and conversion-based affiliate campaign models with optimized targeting.",
    },
    {
        icon: <Users size={24} />,
        title: "Audience Targeting",
        content:
            "Reach highly targeted audiences using advanced segmentation, behavioral insights, and customer engagement strategies.",
    },
    {
        icon: <TrendingUp size={24} />,
        title: "Higher Conversions",
        content:
            "Maximize campaign performance with conversion-focused affiliate marketing solutions and smart optimization.",
    },
    {
        icon: <Megaphone size={24} />,
        title: "Multi Channel Promotion",
        content:
            "Promote campaigns across SMS, email, social media, WhatsApp, websites, and digital advertising platforms.",
    },
    {
        icon: <BarChart3 size={24} />,
        title: "Real-Time Tracking",
        content:
            "Monitor clicks, leads, conversions, traffic sources, and campaign performance through live reporting dashboards.",
    },
    {
        icon: <Globe size={24} />,
        title: "Global Reach",
        content:
            "Expand your affiliate campaigns worldwide with scalable infrastructure and international audience reach.",
    },
    {
        icon: <CheckCircle2 size={24} />,
        title: "Trusted Campaign Solutions",
        content:
            "Reliable affiliate campaign management solutions trusted by businesses, marketers, and agencies.",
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

export default function AffiliateCampaigns() {
    return (
        <PageLayout title="Affiliate Campaigns - BULK SMS SHOP">

            <div className="relative overflow-hidden bg-white text-gray-900">

                {/* BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    {/* BLUR */}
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

                    {/* FLOATING CIRCLES */}
                    <motion.div
                        animate={{
                            y: [0, -30, 0],
                            x: [0, 20, 0],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute left-[20%] top-[30%] h-24 w-24 rounded-full bg-cyan-400/20 blur-3xl"
                    />

                    <motion.div
                        animate={{
                            y: [0, 40, 0],
                            x: [0, -20, 0],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute right-[15%] top-[20%] h-32 w-32 rounded-full bg-blue-400/20 blur-3xl"
                    />

                    {/* GRID */}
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
                                Smart Affiliate Marketing
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                                Affiliate
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Campaigns
                                </span>
                            </h1>

                            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">
                                Powerful affiliate campaign solutions designed
                                to boost traffic, generate leads, increase
                                conversions, and maximize business growth
                                through performance marketing.
                            </p>

                            {/* BUTTONS */}
                            <div className="mt-10 flex flex-wrap gap-4">

                                <Link
                                    href="/contact-us"
                                    className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-105"
                                >
                                    Get Started
                                </Link>

                                {/* <a
                                    href="/schedule-a-demo"
                                    className="rounded-2xl border border-black/10 bg-white px-8 py-4 font-semibold text-gray-800 transition-all duration-300 hover:border-cyan-500 hover:text-cyan-600"
                                >
                                    Schedule Demo
                                </a> */}

                            </div>

                            {/* STATS */}
                            {/* <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">

                                <div>
                                    <Counter end={500} suffix="+" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Campaigns
                                    </p>
                                </div>

                                <div>
                                    <Counter end={50} suffix="K+" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Leads Generated
                                    </p>
                                </div>

                                <div>
                                    <Counter end={99} suffix="%" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Success Rate
                                    </p>
                                </div>

                                <div>
                                    <Counter end={24} suffix="/7" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Support
                                    </p>
                                </div>

                            </div> */}

                        </motion.div>

                        {/* RIGHT */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7 }}
                            className="relative"
                        >

                            {/* IMAGE */}
                            <div className="relative overflow-hidden rounded-[36px] border border-black/5 bg-white p-4 shadow-[0_20px_80px_rgba(0,0,0,0.12)]">

                                <img
                                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop"
                                    alt="Affiliate Campaigns"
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
                                        <BriefcaseBusiness size={26} />
                                    </div>

                                    <div>
                                        <h4 className="text-lg font-bold">
                                            Performance Marketing
                                        </h4>

                                        <p className="text-sm text-gray-500">
                                            Smart Affiliate Solutions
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

                        {/* HEADING */}
                        <div className="mb-16 text-center">

                            <h2 className="text-5xl font-black">
                                Affiliate Campaign
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Features
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Advanced affiliate marketing solutions designed
                                for brands, agencies, startups, and enterprises.
                            </p>

                        </div>

                        {/* GRID */}
                        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

                            {features.map((item, index) => (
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

                                    {/* GLOW */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/40 to-blue-100/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                    {/* ICON */}
                                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
                                        {item.icon}
                                    </div>

                                    {/* TITLE */}
                                    <h3 className="relative z-10 mt-6 text-2xl font-bold">
                                        {item.title}
                                    </h3>

                                    {/* TEXT */}
                                    <p className="relative z-10 mt-4 text-[15px] leading-7 text-gray-600">
                                        {item.content}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                        {/* BOTTOM */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="mt-24 rounded-[40px] border border-black/5 bg-gradient-to-r from-cyan-50 to-blue-50 p-10 shadow-[0_10px_60px_rgba(0,0,0,0.08)]"
                        >

                            <div className="grid items-center gap-10 lg:grid-cols-2">

                                <div>

                                    <h2 className="text-4xl font-black leading-tight">
                                        Grow Your Business With
                                        <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                            {" "}
                                            Affiliate Marketing
                                        </span>
                                    </h2>

                                    <p className="mt-6 text-lg leading-8 text-gray-600">
                                        Reach new audiences, increase customer
                                        engagement, and scale your business
                                        through high-performance affiliate
                                        campaigns and smart digital promotion.
                                    </p>

                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">

                                    <div className="rounded-3xl bg-white p-6 shadow-lg">

                                        <Target
                                            className="text-cyan-600"
                                            size={40}
                                        />

                                        <h3 className="mt-4 text-xl font-bold">
                                            Smart Targeting
                                        </h3>

                                        <p className="mt-2 text-gray-600">
                                            Reach the right audience with
                                            precision campaign targeting.
                                        </p>

                                    </div>

                                    <div className="rounded-3xl bg-white p-6 shadow-lg">

                                        <TrendingUp
                                            className="text-blue-600"
                                            size={40}
                                        />

                                        <h3 className="mt-4 text-xl font-bold">
                                            Higher ROI
                                        </h3>

                                        <p className="mt-2 text-gray-600">
                                            Increase conversions and maximize
                                            campaign profitability.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </motion.div>

                    </div>

                </section>

            </div>

        </PageLayout>
    );
}

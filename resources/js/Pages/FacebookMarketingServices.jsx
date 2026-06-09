import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import {
    Target,
    BarChart3,
    Users,
    MessageCircleMore,
    BadgeDollarSign,
    CheckCircle2,
    Rocket,
    Globe,
    MousePointerClick,
    TrendingUp,
    ShieldCheck,
} from "lucide-react";

import {

    FaFacebookF,

} from "react-icons/fa";


import { Link } from "@inertiajs/react";

const features=[
    {
        icon: <FaFacebookF size={26} />,
        title: "Facebook Ads Management",
        content:
            "High-converting Facebook ad campaigns designed to generate quality leads, sales, engagement, and strong brand awareness.",
    },
    {
        icon: <Target size={26} />,
        title: "Advanced Audience Targeting",
        content:
            "Target the right audience using interests, demographics, locations, devices, and user behavior for better conversion rates.",
    },
    {
        icon: <BarChart3 size={26} />,
        title: "Performance Analytics",
        content:
            "Track campaign performance, conversions, clicks, engagement, and ROI with detailed real-time reporting.",
    },
    {
        icon: <Users size={26} />,
        title: "Brand Growth",
        content:
            "Increase followers, page engagement, customer trust, and online visibility with strategic Facebook marketing.",
    },
    {
        icon: <MessageCircleMore size={26} />,
        title: "Lead Generation",
        content:
            "Generate high-quality leads through Facebook Lead Ads, Messenger campaigns, and optimized conversion funnels.",
    },
    {
        icon: <BadgeDollarSign size={26} />,
        title: "Cost Effective Campaigns",
        content:
            "Maximize ROI with optimized ad spending, smart bidding strategies, and performance-focused marketing campaigns.",
    },
    {
        icon: <MousePointerClick size={26} />,
        title: "High CTR Creatives",
        content:
            "Scroll-stopping ad creatives and compelling copywriting designed to improve click-through and engagement rates.",
    },
    {
        icon: <ShieldCheck size={26} />,
        title: "Trusted Marketing Solutions",
        content:
            "Reliable Facebook advertising solutions trusted by startups, enterprises, agencies, and growing brands.",
    },
];

const stats=[
    { number: 10, suffix: "M+", label: "Audience Reached" },
    { number: 1200, suffix: "+", label: "Campaigns Managed" },
    { number: 300, suffix: "%", label: "ROI Growth" },
    { number: 24, suffix: "/7", label: "Support Available" },
];

const process=[
    {
        icon: <Target size={24} />,
        title: "Audience Research",
    },
    {
        icon: <Rocket size={24} />,
        title: "Campaign Launch",
    },
    {
        icon: <TrendingUp size={24} />,
        title: "Optimization",
    },
    {
        icon: <BarChart3 size={24} />,
        title: "Performance Tracking",
    },
    {
        icon: <CheckCircle2 size={24} />,
        title: "Scaling Results",
    },
];




export default function FacebookMarketingServices() {
    return (
        <PageLayout title="Facebook Marketing Services">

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
                        className="absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-blue-400/30 blur-[120px]"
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
                        className="absolute -right-40 bottom-0 h-[500px] w-[500px] rounded-full bg-cyan-400/30 blur-[120px]"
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

                            <span className="inline-flex items-center rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-700 backdrop-blur-xl">
                                Social Media Advertising Solution
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                                Facebook
                                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                                    {" "}
                                    Marketing
                                </span>
                                <br />
                                Services
                            </h1>

                            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">
                                Scale your business with powerful Facebook
                                advertising strategies designed to generate
                                quality leads, increase conversions, boost
                                engagement, and maximize ROI.
                            </p>

                            {/* BUTTONS */}
                            <div className="mt-10 flex flex-wrap gap-4">

                                <Link
                                    href="/contact-us"
                                    className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-105"
                                >
                                    Start Campaign
                                </Link>

                                {/* <a
                                    href="/schedule-a-demo"
                                    className="rounded-2xl border border-black/10 bg-white px-8 py-4 font-semibold text-gray-800 transition-all duration-300 hover:border-blue-500 hover:text-blue-600"
                                >
                                    Talk to Expert
                                </a> */}

                            </div>

                            {/* STATS */}
                            <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">

                                {stats.map((item, index) => (
                                    <div key={index}>
                                        <h3 className="text-4xl font-black text-blue-600">
                                            <CountUp
                                                end={item.number}
                                                duration={2.5}
                                                suffix={item.suffix}
                                            />
                                        </h3>

                                        <p className="mt-2 text-sm text-gray-600">
                                            {item.label}
                                        </p>
                                    </div>
                                ))}

                            </div>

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
                                    src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1200&auto=format&fit=crop"
                                    alt="Facebook Marketing"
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

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                                        <FaFacebookF size={26} />
                                    </div>

                                    <div>
                                        <h4 className="text-lg font-bold">
                                            High ROI Campaigns
                                        </h4>

                                        <p className="text-sm text-gray-500">
                                            Smart Facebook Advertising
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
                                Facebook Marketing
                                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                                    {" "}
                                    Features
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Complete Facebook advertising and marketing
                                solutions for businesses, startups, agencies,
                                and growing brands.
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
                                    className="group relative overflow-hidden rounded-[32px] border border-black/5 bg-white/70 p-8 shadow-[0_10px_60px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-all duration-500 hover:border-blue-500/20"
                                >

                                    <div className="absolute inset-0 bg-gradient-to-br from-blue-100/40 to-cyan-100/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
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

                        {/* PROCESS */}
                        <div className="mt-24">

                            <div className="text-center">

                                <h2 className="text-5xl font-black">
                                    Our Marketing
                                    <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                                        {" "}
                                        Process
                                    </span>
                                </h2>

                                <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                    A proven strategy designed to maximize
                                    reach, engagement, conversions, and business growth.
                                </p>

                            </div>

                            <div className="mt-14 grid gap-6 md:grid-cols-5">

                                {process.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -8 }}
                                        className="rounded-3xl bg-white p-6 text-center shadow-lg"
                                    >

                                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white">
                                            {item.icon}
                                        </div>

                                        <h3 className="mt-5 text-lg font-bold">
                                            {item.title}
                                        </h3>

                                    </motion.div>
                                ))}

                            </div>

                        </div>

                        {/* CTA */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="mt-24 rounded-[40px] border border-black/5 bg-gradient-to-r from-blue-50 to-cyan-50 p-10 shadow-[0_10px_60px_rgba(0,0,0,0.08)]"
                        >

                            <div className="grid items-center gap-10 lg:grid-cols-2">

                                <div>

                                    <h2 className="text-4xl font-black leading-tight">
                                        Ready to Grow Your
                                        <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                                            {" "}
                                            Business?
                                        </span>
                                    </h2>

                                    <p className="mt-6 text-lg leading-8 text-gray-600">
                                        Launch powerful Facebook advertising
                                        campaigns that generate leads, sales,
                                        brand awareness, and long-term growth.
                                    </p>

                                </div>

                                <div className="flex flex-wrap gap-4 lg:justify-end">

                                    <Link
                                        href="/contact-us"
                                        className="rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-8 py-4 font-semibold text-white shadow-lg transition hover:scale-105"
                                    >
                                        Get Started
                                    </Link>


                                </div>

                            </div>

                        </motion.div>

                    </div>

                </section>

            </div>

        </PageLayout>
    );
}

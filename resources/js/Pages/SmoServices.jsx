import React, { useEffect, useState } from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import {
    Share2,
    Image,
    BarChart3,
    Target,
    Rocket,
    MessageCircle,
    TrendingUp,
    ArrowRight,
} from "lucide-react";

import {
    FaInstagram,
    FaFacebookF,
    FaYoutube,
    FaLinkedinIn,
} from "react-icons/fa";

import { Link } from "@inertiajs/react";

const services=[
    {
        icon: <Share2 size={26} />,
        title: "Social Media Strategy",
        desc: "Custom SMO strategies designed to increase visibility, engagement, and brand awareness across all major platforms.",
    },
    {
        icon: <Image size={26} />,
        title: "Creative Content",
        desc: "Eye-catching creatives, reels, stories, and social posts crafted to attract and engage your audience.",
    },
    {
        icon: <BarChart3 size={26} />,
        title: "Analytics & Insights",
        desc: "Track audience engagement, campaign performance, impressions, and social growth with real-time analytics.",
    },
    {
        icon: <Target size={26} />,
        title: "Audience Targeting",
        desc: "Reach the right audience through smart targeting, hashtags, trends, and platform-specific optimization.",
    },
    {
        icon: <Rocket size={26} />,
        title: "Growth Optimization",
        desc: "Increase followers, boost engagement, and improve brand authority organically with advanced SMO techniques.",
    },
    {
        icon: <MessageCircle size={26} />,
        title: "Community Management",
        desc: "Build strong customer relationships through audience interaction, response management, and engagement.",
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

export default function SmoServices() {
    return (
        <PageLayout title="SMO Services">

            <div className="relative overflow-hidden bg-white text-gray-900">

                {/* BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    {/* BLUR EFFECT */}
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
                                Social Media Optimization
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                                Powerful
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    SMO
                                </span>
                                <br />
                                Services
                            </h1>

                            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">
                                Build brand awareness, increase engagement,
                                and grow your social media presence with
                                result-driven Social Media Optimization services.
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
                            <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">

                                <div>
                                    <Counter end={500} suffix="+" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Campaigns
                                    </p>
                                </div>

                                <div>
                                    <Counter end={1} suffix="M+" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Audience Reach
                                    </p>
                                </div>

                                <div>
                                    <Counter end={300} suffix="%" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Engagement
                                    </p>
                                </div>

                                <div>
                                    <Counter end={24} suffix="/7" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Support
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

                            {/* MAIN CARD */}
                            <div className="relative overflow-hidden rounded-[36px] border border-black/5 bg-white p-8 shadow-[0_20px_80px_rgba(0,0,0,0.12)]">

                                <div className="grid grid-cols-2 gap-5">

                                    <div className="rounded-3xl bg-gradient-to-r from-pink-500 to-orange-500 p-6 text-white shadow-xl">
                                        <FaInstagram size={38} />

                                        <h3 className="mt-6 text-2xl font-bold">
                                            Instagram
                                        </h3>

                                        <p className="mt-2 text-sm text-white/80">
                                            Reels & Engagement
                                        </p>
                                    </div>

                                    <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-cyan-500 p-6 text-white shadow-xl">
                                        <FaFacebookF size={38} />

                                        <h3 className="mt-6 text-2xl font-bold">
                                            Facebook
                                        </h3>

                                        <p className="mt-2 text-sm text-white/80">
                                            Brand Reach
                                        </p>
                                    </div>

                                    <div className="rounded-3xl bg-gradient-to-r from-red-500 to-orange-500 p-6 text-white shadow-xl">
                                        <FaYoutube size={38} />

                                        <h3 className="mt-6 text-2xl font-bold">
                                            YouTube
                                        </h3>

                                        <p className="mt-2 text-sm text-white/80">
                                            Video Marketing
                                        </p>
                                    </div>

                                    <div className="rounded-3xl bg-gradient-to-r from-sky-500 to-blue-700 p-6 text-white shadow-xl">
                                        <FaLinkedinIn size={38} />

                                        <h3 className="mt-6 text-2xl font-bold">
                                            LinkedIn
                                        </h3>

                                        <p className="mt-2 text-sm text-white/80">
                                            Business Growth
                                        </p>
                                    </div>

                                </div>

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
                                className="absolute -bottom-14 -left-8 hidden rounded-3xl border border-black/5 bg-white p-5 shadow-2xl md:block"
                            >

                                <div className="flex items-center gap-4">

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white">
                                        <TrendingUp size={26} />
                                    </div>

                                    <div>
                                        <h4 className="text-lg font-bold">
                                            Social Growth
                                        </h4>

                                        <p className="text-sm text-gray-500">
                                            Organic Reach Boost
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
                                SMO Service
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Features
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Powerful social media optimization solutions
                                designed to grow your online visibility and engagement.
                            </p>

                        </div>

                        {/* CARDS */}
                        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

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

                                    {/* DESC */}
                                    <p className="relative z-10 mt-4 text-[15px] leading-7 text-gray-600">
                                        {item.desc}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                        {/* CTA */}
                        {/* <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="mt-24 rounded-[40px] border border-black/5 bg-gradient-to-r from-cyan-50 to-blue-50 p-10 shadow-[0_10px_60px_rgba(0,0,0,0.08)]"
                        >

                            <div className="grid items-center gap-10 lg:grid-cols-2">

                                <div>

                                    <h2 className="text-4xl font-black leading-tight">
                                        Ready to Grow
                                        <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                            {" "}
                                            Socially?
                                        </span>
                                    </h2>

                                    <p className="mt-6 text-lg leading-8 text-gray-600">
                                        Build a strong online presence, connect
                                        with your audience, and increase engagement
                                        with strategic SMO campaigns.
                                    </p>

                                </div>

                                <div className="flex flex-wrap gap-4 lg:justify-end">

                                    <a
                                        href="/contact-us"
                                        className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white shadow-xl transition hover:scale-105"
                                    >
                                        Start Growing
                                        <ArrowRight size={18} />
                                    </a>

                                    <a
                                        href="/schedule-a-demo"
                                        className="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-8 py-4 font-semibold text-gray-800 transition hover:border-cyan-500 hover:text-cyan-600"
                                    >
                                        Talk to Expert
                                    </a>

                                </div>

                            </div>

                        </motion.div> */}

                    </div>

                </section>

            </div>

        </PageLayout>
    );
}

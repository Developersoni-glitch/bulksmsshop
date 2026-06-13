import React, { useEffect, useState } from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import {
    Search,
    Tags,
    Link2,
    Zap,
    Smartphone,
    BarChart3,
    ShoppingBag,
    Globe2,
    CheckCircle2,
    ArrowRight,
    FileSearch,
    Wrench,
    LayoutDashboard,
    TrendingUp,
} from "lucide-react";
import { Link } from "@inertiajs/react";

const features=[
    {
        icon: <Search size={26} />,
        title: "Product SEO",
        content:
            "Optimize product titles, descriptions, schema markup, and keywords to improve rankings and visibility.",
    },
    {
        icon: <Tags size={26} />,
        title: "Category Optimization",
        content:
            "Rank high-value category pages and improve search traffic with strategic keyword targeting.",
    },
    {
        icon: <Link2 size={26} />,
        title: "Internal Linking",
        content:
            "Create smart linking structures that improve crawlability and distribute SEO authority.",
    },
    {
        icon: <Zap size={26} />,
        title: "Speed Optimization",
        content:
            "Improve Core Web Vitals and page speed for better user experience and conversion rates.",
    },
    {
        icon: <Smartphone size={26} />,
        title: "Mobile SEO",
        content:
            "Deliver seamless shopping experiences with fully optimized mobile-friendly storefronts.",
    },
    {
        icon: <BarChart3 size={26} />,
        title: "SEO Analytics",
        content:
            "Track rankings, traffic, conversions, and customer behavior with real-time reporting.",
    },
];

const process=[
    {
        icon: <FileSearch size={26} />,
        title: "Store Audit",
    },
    {
        icon: <Search size={26} />,
        title: "Keyword Research",
    },
    {
        icon: <Wrench size={26} />,
        title: "Technical SEO",
    },
    {
        icon: <LayoutDashboard size={26} />,
        title: "On-Page Optimization",
    },
    {
        icon: <TrendingUp size={26} />,
        title: "Growth Tracking",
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

export default function ECommerceSeo() {
    return (
        <PageLayout title="E-Commerce SEO - BULK SMS SHOP">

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

                    {/* FLOATING */}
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
                                E-Commerce Growth Solution
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight md:text-6xl">
                                Smart
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    E-Commerce
                                </span>
                                <br />
                                SEO Services
                            </h1>

                            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">
                                Boost traffic, improve product visibility, and
                                increase sales with result-driven SEO strategies
                                built for modern online stores and marketplaces.
                            </p>

                            {/* BUTTONS */}
                            <div className="mt-10 flex flex-wrap gap-4">

                                <Link
                                    href="/contact-us"
                                    className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 font-semibold text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)] transition-all duration-300 hover:scale-105"
                                >
                                    Get Free Audit
                                </Link>

                                {/* <a
                                    href="/schedule-a-demo"
                                    className="rounded-2xl border border-black/10 bg-white px-8 py-4 font-semibold text-gray-800 transition-all duration-300 hover:border-cyan-500 hover:text-cyan-600"
                                >
                                    View Strategy
                                </a> */}

                            </div>

                            {/* STATS */}
                            <div className="mt-14 grid grid-cols-2 gap-6 md:grid-cols-4">

                                <div>
                                    <Counter end={150} suffix="%" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Traffic Growth
                                    </p>
                                </div>

                                <div>
                                    <Counter end={80} suffix="%" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Sales Increase
                                    </p>
                                </div>

                                <div>
                                    <Counter end={500} suffix="+" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        Stores Optimized
                                    </p>
                                </div>

                                <div>
                                    <Counter end={24} suffix="/7" />

                                    <p className="mt-2 text-sm text-gray-600">
                                        SEO Support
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

                            {/* IMAGE */}
                            <div className="relative overflow-hidden rounded-[36px] border border-black/5 bg-white p-4 shadow-[0_20px_80px_rgba(0,0,0,0.12)]">

                                <img
                                    src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1400&auto=format&fit=crop"
                                    alt="E-Commerce SEO"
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
                                        <ShoppingBag size={26} />
                                    </div>

                                    <div>
                                        <h4 className="text-lg font-bold">
                                            Higher Conversions
                                        </h4>

                                        <p className="text-sm text-gray-500">
                                            SEO Driven Sales Growth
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
                                E-Commerce SEO
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Features
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Powerful SEO solutions designed to improve
                                rankings, traffic, customer engagement, and
                                online store performance.
                            </p>

                        </div>

                        {/* GRID */}
                        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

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

                    </div>

                </section>

                {/* PROCESS */}
                <section className="relative z-10 px-4 pb-24">

                    <div className="mx-auto max-w-7xl rounded-[40px] border border-black/5 bg-gradient-to-r from-cyan-50 to-blue-50 p-10 shadow-[0_10px_60px_rgba(0,0,0,0.08)]">

                        <div className="text-center">

                            <h2 className="text-5xl font-black">
                                Our SEO
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Process
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                A structured SEO workflow designed to scale your
                                store visibility and revenue consistently.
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
                                    Ready to Grow
                                    <br />
                                    Your Online Store?
                                </h2>

                                <p className="mt-6 max-w-2xl text-lg leading-8 text-cyan-50">
                                    Improve rankings, increase traffic, and
                                    generate more sales with professional
                                    E-Commerce SEO strategies.
                                </p>

                            </div>

                            <div className="flex flex-wrap gap-5 lg:justify-end">

                                <Link
                                    href="/contact"
                                    className="rounded-2xl bg-white px-8 py-4 font-semibold text-cyan-700 transition hover:scale-105"
                                >
                                    Start SEO Growth
                                </Link>

                                <Link
                                    href="/schedule-a-demo"
                                    className="rounded-2xl border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white hover:text-cyan-700"
                                >
                                    Schedule Consultation
                                </Link>

                            </div>

                        </div>

                    </motion.div>

                </section> */}

            </div>

        </PageLayout>
    );
}

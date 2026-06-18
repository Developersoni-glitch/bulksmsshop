import React, { useEffect, useState } from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import {
    Mail,
    ShieldCheck,
    Zap,
    Globe,
    Server,
    BarChart3,
    Lock,
    CheckCircle2,
} from "lucide-react";

const features=[
    {
        icon: <Mail size={24} />,
        title: "SMTP Mail",
        content:
            "Send transactional and promotional emails instantly with high-speed SMTP infrastructure designed for reliability and large-scale delivery.",
    },
    {
        icon: <ShieldCheck size={24} />,
        title: "Secure Email Delivery",
        content:
            "Advanced security layers, spam protection, and authenticated email delivery ensure safe and trusted communication.",
    },
    {
        icon: <Zap size={24} />,
        title: "Fast Delivery",
        content:
            "Experience lightning-fast email dispatch with optimized SMTP servers and intelligent routing systems.",
    },
    {
        icon: <Globe size={24} />,
        title: "Global Reach",
        content:
            "Deliver emails worldwide with high inbox placement and international email support.",
    },
    {
        icon: <Server size={24} />,
        title: "Dedicated SMTP",
        content:
            "Get dedicated SMTP servers with scalable infrastructure suitable for startups, enterprises, and agencies.",
    },
    {
        icon: <BarChart3 size={24} />,
        title: "Real-Time Analytics",
        content:
            "Track email opens, clicks, delivery reports, bounce reports, and campaign performance in real time.",
    },
    {
        icon: <Lock size={24} />,
        title: "Data Protection",
        content:
            "Your customer data and email campaigns remain encrypted and protected with enterprise-grade security.",
    },
    {
        icon: <CheckCircle2 size={24} />,
        title: "99.9% Uptime",
        content:
            "Reliable cloud-based SMTP infrastructure with maximum uptime and uninterrupted performance.",
    },
];

function Counter({ end, suffix="" }) {
    const [count, setCount]=useState(0);

    useEffect(() => {
        let start=0;

        const duration=2000;
        const increment=end/(duration/20);

        const timer=setInterval(() => {
            start+=increment;

            if (start>=end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 20);

        return () => clearInterval(timer);
    }, [end]);

    return (
        <h3 className="text-4xl font-black text-cyan-600">
            {count}
            {suffix}
        </h3>
    );
}

export default function SmtpMailSolution() {
    return (
        <PageLayout >

            <div className="relative overflow-hidden bg-white text-gray-900">

                {/* BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    {/* BIG BLUR */}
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
                <section className="relative z-10 px-4 pt-24 pb-20">

                    <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-700 backdrop-blur-xl">
                                Enterprise SMTP Solution
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight md:text-6xl">
                                Smart &
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}Secure
                                </span>
                                <br />
                                SMTP Mail
                            </h1>

                            <p className="mt-4 max-w-2xl text-lg leading-8 text-gray-600 text-justify hyphens-auto">
                                The simple mail transfer protocol

                                Is used for mail transmission. Mail servers and other message transfer agents use SMTP service to send and receive mail messages.


                            </p>

                            <p className="mt-2 max-w-2xl text-lg leading-8 text-gray-600 text-justify hyphens-auto">
                                E-mail delivery reach more customers instantly with our high deliverability.

                                You can get your username & password in minutes. No complicated configurations.
                            </p>



                        </motion.div>

                        {/* RIGHT */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.7 }}
                            className="relative"
                        >

                            {/* MAIN IMAGE */}
                            <div className="relative overflow-hidden rounded-[36px] border border-black/5 bg-white p-4 shadow-[0_20px_80px_rgba(0,0,0,0.12)]">

                                <img
                                    src="/assets/img/smtp-mail.png"
                                    alt="SMTP Mail"
                                    className="h-full w-full rounded-[28px] object-cover"
                                    onError={(e) => {
                                        e.target.src=
                                            "https://images.unsplash.com/photo-1557200134-90327ee9fafa?q=80&w=1200&auto=format&fit=crop";
                                    }}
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
                                        <Mail size={26} />
                                    </div>

                                    <div>
                                        <h4 className="text-lg font-bold">
                                            High Delivery
                                        </h4>

                                        <p className="text-sm text-gray-500">
                                            Secure SMTP Infrastructure
                                        </p>
                                    </div>

                                </div>

                            </motion.div>

                        </motion.div>

                    </div>

                </section>

                {/* FEATURES */}
                <section className="relative z-10 px-4 py-24">

                    <div className="mx-auto max-w-7xl">

                        <div className="mb-16 text-center">

                            <h2 className="text-5xl font-black">
                                SMTP Mail
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Features
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Powerful email delivery infrastructure designed
                                for businesses, enterprises, marketers, and
                                communication platforms.
                            </p>

                        </div>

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
                                    <h3 className="relative z-10 mt-6 text-xl font-bold">
                                        {item.title}
                                    </h3>

                                    {/* CONTENT */}
                                    <p className="relative z-10 mt-2 text-[15px] leading-7 text-gray-600 text-justify hyphens-auto">
                                        {item.content}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                    </div>

                </section>


                {/* SMTP BENEFITS SECTION */}
                <section className="relative z-10 px-4 pb-24">
                    <div className="mx-auto max-w-7xl">

                        <div className="rounded-[40px] border border-cyan-100 bg-gradient-to-br from-cyan-50 to-blue-50 p-8 md:p-12 shadow-[0_10px_60px_rgba(0,0,0,0.08)]">

                            <div className="max-w-7xl">

                                <p className="mt-8 text-lg leading-8 text-gray-600 text-justify hyphens-auto">
                                    Get sure your email always gets delivered. We make sure prevent delivery of spam messages, understands bounce messages. Use your dedicated ip address to increase your sender reputation.
                                </p>


                                <p className="mt-5 text-lg leading-8 text-gray-600 text-justify hyphens-auto">
                                    Our smtp services send your emails using secured connections. You can check all the reports on your own computer. Integrate your existing subscriber data seamlessly into our services. Save your valuable time and effort and start sending out campaigns in no time with smtp services at Bulk SMS shop.

                                    Integrate & start sending instantly. No complicated configuration / setting. Our smart hosting offers outbound filtering. Get real time statistics, analytics and logs.
                                </p>

                                <p className="mt-5 text-lg leading-8 text-gray-600 text-justify hyphens-auto">
                                    Trust us and grow your e-mail programmer with safe data. We have expertise to optimize your programmer, troubleshoot and resolve issues. Drive useful outcomes. Leveraging automation to get maximum outcome

                                    From an e-mail market campaigns.

                                    Choose e-mail marketing and get more everyday. Improve your inbox placement for worry free sending at bulksmsshop.com
                                </p>

                            </div>

                        </div>

                    </div>
                </section>

            </div>

        </PageLayout>
    );
}

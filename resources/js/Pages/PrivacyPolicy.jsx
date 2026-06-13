import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import {
    Shield,
    Lock,
    Database,
    Eye,
    UserCheck,
    Globe,
    BellRing,
} from "lucide-react";

const sections=[
    {
        icon: <Shield size={24} />,
        title: "Information Collection",
        content:
            "We may collect personal information including name, email address, phone number, billing details, and account-related data when users register or interact with our services.",
    },
    {
        icon: <Lock size={24} />,
        title: "Data Security",
        content:
            "We implement industry-standard security measures to protect your information from unauthorized access, misuse, disclosure, or alteration.",
    },
    {
        icon: <Database size={24} />,
        title: "Usage of Information",
        content:
            "Collected information is used to provide services, improve platform performance, process payments, deliver communication services, and enhance customer support.",
    },
    {
        icon: <Eye size={24} />,
        title: "Third Party Disclosure",
        content:
            "We do not sell or rent personal information to third parties. Information may only be shared when required by law, telecom regulations, or trusted service providers.",
    },
    {
        icon: <UserCheck size={24} />,
        title: "User Responsibility",
        content:
            "Users are responsible for maintaining the confidentiality of their account credentials and ensuring secure access to their accounts.",
    },
    {
        icon: <Globe size={24} />,
        title: "Cookies & Analytics",
        content:
            "Our platform may use cookies and analytics tools to enhance browsing experience, monitor traffic, and improve service quality.",
    },
    {
        icon: <BellRing size={24} />,
        title: "Policy Updates",
        content:
            "We reserve the right to modify or update this Privacy Policy at any time. Continued use of services after changes indicates acceptance of the updated policy.",
    },
];

export default function PrivacyPolicy() {
    return (
        <PageLayout title="Privacy Policy - BULK SMS SHOP">

            <div className="relative overflow-hidden bg-white text-gray-900">

                {/* BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    {/* LARGE BLUR EFFECTS */}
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

                    {/* TOP WAVE */}
                    <motion.div
                        animate={{
                            x: [0, 60, 0],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute top-0 left-0 w-full opacity-20"
                    >
                        <svg
                            viewBox="0 0 1440 320"
                            className="w-full rotate-180"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fill="url(#topWave)"
                                d="M0,128L80,144C160,160,320,192,480,192C640,192,800,160,960,138.7C1120,117,1280,107,1360,101.3L1440,96L1440,0L0,0Z"
                            />

                            <defs>
                                <linearGradient id="topWave">
                                    <stop stopColor="#06b6d4" />
                                    <stop offset="1" stopColor="#2563eb" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </motion.div>

                </div>

                {/* HERO */}
                <section className="relative z-10 px-4 pt-32 pb-10">

                    <div className="mx-auto max-w-6xl text-center">

                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >

                            <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-700 backdrop-blur-xl">
                                Data Protection & Privacy
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight text-gray-900 md:text-7xl">
                                Privacy
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Policy
                                </span>
                            </h1>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Your privacy matters to us. This Privacy Policy
                                explains how G Tech Web Marketing Pvt. Ltd.
                                collects, uses, stores, and protects your
                                information while using our communication and
                                digital services.
                            </p>

                        </motion.div>

                    </div>

                </section>

                {/* CONTENT */}
                <section className="relative z-10 px-4 py-24">

                    <div className="mx-auto max-w-7xl">

                        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                            {sections.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index*0.1,
                                    }}
                                    whileHover={{
                                        y: -10,
                                        scale: 1.02,
                                    }}
                                    className="group relative overflow-hidden rounded-[32px] border border-black/5 bg-white/70 p-8 backdrop-blur-2xl shadow-[0_10px_60px_rgba(0,0,0,0.08)] transition-all duration-500 hover:border-cyan-500/20 hover:bg-white"
                                >

                                    {/* HOVER GLOW */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/40 to-blue-100/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                    {/* ICON */}
                                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
                                        {item.icon}
                                    </div>

                                    {/* TITLE */}
                                    <h3 className="relative z-10 mt-6 text-2xl font-bold text-gray-900">
                                        {item.title}
                                    </h3>

                                    {/* TEXT */}
                                    <p className="relative z-10 mt-4 text-[15px] leading-7 text-gray-600">
                                        {item.content}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                        {/* NOTICE SECTION */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="relative mt-20 overflow-hidden rounded-[40px] border border-black/5 bg-gradient-to-r from-cyan-50 to-blue-50 p-10 shadow-[0_10px_60px_rgba(0,0,0,0.08)]"
                        >

                            {/* INNER GLOW */}
                            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-cyan-300/20 blur-[100px]" />

                            <h2 className="relative z-10 text-4xl font-black text-gray-900">
                                Your Privacy Matters
                            </h2>

                            <p className="relative z-10 mt-6 text-lg leading-8 text-gray-600">
                                We are committed to protecting customer data and
                                maintaining transparency in how information is
                                handled. By using our services, you consent to
                                the collection and use of information as
                                described in this Privacy Policy.
                            </p>

                            <div className="relative z-10 mt-10 flex flex-wrap gap-4">

                                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-700">
                                    Secure Platform
                                </div>

                                <div className="rounded-2xl border border-blue-400/20 bg-blue-400/10 px-5 py-3 text-sm font-semibold text-blue-700">
                                    Encrypted Data
                                </div>

                                <div className="rounded-2xl border border-green-400/20 bg-green-400/10 px-5 py-3 text-sm font-semibold text-green-700">
                                    Trusted Services
                                </div>

                            </div>

                        </motion.div>

                    </div>

                </section>

            </div>

        </PageLayout>
    );
}

import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import {
    ShieldCheck,
    FileText,
    AlertTriangle,
    Lock,
    CreditCard,
    RefreshCcw,
    CheckCircle2,
} from "lucide-react";

const sections=[
    {
        icon: <ShieldCheck size={24} />,
        title: "Acceptable Usage",
        content:
            "Users must use our services only for lawful purposes. Any misuse, spam activity, fraud, abusive behavior, or unauthorized content transmission is strictly prohibited.",
    },
    {
        icon: <FileText size={24} />,
        title: "Subscriber Responsibilities",
        content:
            "Subscribers are fully responsible for all messages, campaigns, and data shared through our platform. Users must ensure compliance with all applicable telecom and IT regulations.",
    },
    {
        icon: <Lock size={24} />,
        title: "Security & Privacy",
        content:
            "Unauthorized access, hacking attempts, phishing, malware distribution, or security violations are strictly forbidden and may result in account termination.",
    },
    {
        icon: <AlertTriangle size={24} />,
        title: "SMS Policy",
        content:
            "Sending unsolicited promotional messages or using fake sender IDs is prohibited. Users must comply with TRAI regulations and applicable messaging standards.",
    },
    {
        icon: <CreditCard size={24} />,
        title: "Billing & Payments",
        content:
            "All pricing is subject to change without prior notice. Taxes and telecom charges may apply as per government regulations.",
    },
    {
        icon: <RefreshCcw size={24} />,
        title: "Refund Policy",
        content:
            "We encourage users to test services before purchasing. Refunds are generally not provided once services are activated unless approved by the company.",
    },
    {
        icon: <CheckCircle2 size={24} />,
        title: "Service Validity",
        content:
            "All services are valid for a maximum of 365 days. Expired accounts may lose access to messages, logs, and remaining credits as per telecom policies.",
    },
];

export default function TermsConditions() {
    return (
        <PageLayout title="Terms & Conditions">

            <div className="relative overflow-hidden bg-white text-gray-900">

                {/* PREMIUM BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    {/* BIG BLUR CIRCLES */}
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

                    {/* FLOATING LIGHT */}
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
                        className="absolute left-[20%] top-[30%] h-20 w-20 rounded-full bg-cyan-400/20 blur-3xl"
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

                    {/* GRADIENT MESH */}
                    <div className="absolute right-0 top-0 h-[450px] w-[450px] bg-gradient-to-bl from-cyan-200/40 to-transparent blur-3xl" />

                    <div className="absolute bottom-0 left-0 h-[450px] w-[450px] bg-gradient-to-tr from-blue-200/40 to-transparent blur-3xl" />

                    {/* GRID */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

                    {/* MESH LINES */}
                    <svg
                        className="absolute inset-0 h-full w-full opacity-[0.06]"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <defs>
                            <pattern
                                id="pattern"
                                width="60"
                                height="60"
                                patternUnits="userSpaceOnUse"
                            >
                                <path
                                    d="M 60 0 L 0 0 0 60"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                />
                            </pattern>
                        </defs>

                        <rect
                            width="100%"
                            height="100%"
                            fill="url(#pattern)"
                        />
                    </svg>

                </div>

                {/* HERO */}
                <section className="relative z-10 px-4 pt-32">

                    <div className="mx-auto max-w-6xl text-center">

                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >

                            <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-700 backdrop-blur-xl">
                                Legal Information
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                                Terms &
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Conditions
                                </span>
                            </h1>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                These Terms & Conditions govern the use of our
                                services, messaging platform, digital
                                communication tools, and all related products
                                provided by G Tech Web Marketing Pvt. Ltd.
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
                                    }}
                                    className="group relative overflow-hidden rounded-[32px] border border-black/5 bg-white/70 p-8 backdrop-blur-2xl shadow-[0_10px_60px_rgba(0,0,0,0.08)] transition-all duration-500 hover:border-cyan-500/20 hover:bg-white"
                                >

                                    {/* GLOW */}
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

                        {/* IMPORTANT NOTICE */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="mt-20 rounded-[40px] border border-black/5 bg-gradient-to-r from-cyan-50 to-blue-50 p-10 shadow-[0_10px_60px_rgba(0,0,0,0.08)]"
                        >

                            <h2 className="text-4xl font-black text-gray-900">
                                Important Notice
                            </h2>

                            <p className="mt-6 text-lg leading-8 text-gray-600">
                                By using our services, you acknowledge and agree
                                to comply with all applicable telecom
                                regulations, messaging guidelines, and company
                                policies. Any misuse of the platform may result
                                in suspension or permanent termination of
                                services without prior notice.
                            </p>

                            <div className="mt-10 flex flex-wrap gap-4">

                                <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-700">
                                    TRAI Compliant
                                </div>

                                <div className="rounded-2xl border border-blue-400/20 bg-blue-400/10 px-5 py-3 text-sm font-semibold text-blue-700">
                                    Secure Messaging
                                </div>

                                <div className="rounded-2xl border border-green-400/20 bg-green-400/10 px-5 py-3 text-sm font-semibold text-green-700">
                                    Data Protection
                                </div>

                            </div>

                        </motion.div>

                    </div>

                </section>

            </div>

        </PageLayout>
    );
}

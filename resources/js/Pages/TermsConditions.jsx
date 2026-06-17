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

const sections = [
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

const termsFullContent = [
    {
        title: "Terms Overview",
        content:
            "The Terms & Conditions specifies the actions permitted by Company to its users of our services, including SMS and other services which may be introduced in future. Company reserves the right to modify the policy at any time. All subscribers must follow acceptable usage policies as updated from time to time."
    },
    {
        title: "Illegal Use",
        content:
            "Company services may only be used for lawful purposes. Transmission or storage of illegal, copyrighted, defamatory, obscene, or unauthorized material is strictly prohibited."
    },
    {
        title: "Subscriber Conduct",
        content:
            "Subscribers must not transmit unlawful, abusive, threatening, defamatory, obscene, or infringing content. Any misuse or spam activity is strictly prohibited. Users are responsible for all content shared via the platform."
    },
    {
        title: "System & Network Security",
        content:
            "Unauthorized access, hacking attempts, scanning, interference, viruses, or system abuse is strictly prohibited. Such actions may lead to legal consequences and account termination."
    },
    {
        title: "Indemnification",
        content:
            "Subscribers agree to indemnify and hold harmless the Company from any claims, damages, or legal issues arising from misuse of services."
    },
    {
        title: "SMS Policy",
        content:
            "Unsolicited SMS, spam messages, fake sender IDs, and violation of TRAI rules are strictly prohibited. Users must comply with IT Act 2000 and telecom regulations."
    },
    {
        title: "Service Responsibility",
        content:
            "Company is not responsible for delivery delays, message failures, internet issues, server problems, or external network interruptions."
    },
    {
        title: "Cost & Billing Policy",
        content:
            "Users are charged per SMS as per agreed rates plus applicable taxes. Billing is based on SMS delivery reports. GST and telecom charges may apply."
    },
    {
        title: "Refund Policy",
        content:
            "No refund is provided once services are activated unless approved by the Company. Approved refunds may take 60–90 days after request."
    },
    {
        title: "Account Validity",
        content:
            "All services are valid for 365 days. After expiry, services, logs, and credits will be permanently deactivated."
    },
    {
        title: "Termination Policy",
        content:
            "Company reserves the right to suspend or terminate accounts for violation of terms, spam activity, or illegal usage without prior notice."
    },
    {
        title: "Legal Compliance",
        content:
            "Users must comply with all applicable Indian laws, TRAI regulations, and IT Act 2000. Any violation is solely the user's responsibility."
    }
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
                <section className="relative z-10 px-4 pt-24">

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
                                These Terms & Conditions govern the purchase and use of our Bulk SMS services. By accessing or using our messaging platform, communication tools, and related services, you agree to comply with the terms outlined herein.
                            </p>

                        </motion.div>

                    </div>

                </section>

                {/* FULL TERMS CONTENT */}
                <section className="mt-20 grid gap-8 md:grid-cols-2 max-w-7xl mx-auto">

                    {termsFullContent.map((item, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="rounded-[28px] border border-black/5 bg-white/70 p-8 shadow-lg backdrop-blur-xl mb-8"
                        >
                            <h3 className="text-xl font-bold text-gray-900">
                                {item.title}
                            </h3>

                            <p className="mt-4 text-[15px] leading-7 text-gray-600">
                                {item.content}
                            </p>
                        </motion.div>
                    ))}

                </section>

            </div>

        </PageLayout>
    );
}

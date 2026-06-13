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

const sections = [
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
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(56, 56, 56, 0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />

                    {/* TOP WAVE */}
                    {/* <motion.div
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
                    </motion.div> */}

                </div>

                {/* HERO */}
                <section className="relative z-10 px-4 pt-32">

                    <div className="mx-auto max-w-7xl text-center">

                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}

                        >

                            {/* BADGE */}
                            <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-700 backdrop-blur-xl">
                                Data Protection & Privacy
                            </span>

                            {/* TITLE */}
                            <h1 className="mt-6 text-5xl font-black leading-tight text-gray-900 md:text-7xl">
                                Privacy
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}Policy
                                </span>
                            </h1>

                            {/* DESCRIPTION BOX */}
                            <div className="mt-3 p-8 ">

                                <p className="text-gray-700 text-[15px] leading-8 text-center">
                                    As a process of this business, users/members are required to share personal details for registration and account activation with BULKSMSSHOP. We may collect personal information and documents for service delivery and account management.

                                    <br /><br />

                                    We update users via SMS or email regarding account activity, TRAI notices, and operator updates. Our team may access accounts for support, delivery checks, and accounting purposes.

                                    <br /><br />

                                    Users can request updates via email at <b>info@bulksmsshop.in</b>. We use security measures to protect user data and prevent unauthorized access.

                                    <br /><br />

                                    Users must report any suspicious activity immediately. This Privacy Policy may be updated anytime without prior notice, so users should review it regularly.
                                </p>

                            </div>

                        </motion.div>

                    </div>

                </section>


                {/* LEGAL & POLICY CONTENT */}
                <section className="relative z-10 px-4 py-20">

                    <div className="mx-auto max-w-7xl space-y-10">


                        {/* REFUND POLICY */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="rounded-[30px] border border-black/5 bg-gradient-to-r from-cyan-50 to-blue-50 p-10 "
                        >
                            <h2 className="text-3xl font-black text-gray-900">
                                Refund & Cancellation Policy
                            </h2>

                            <p className="mt-6 text-gray-700 leading-8 text-[15px]">
                                Before starting any relationship with us we advise you to test our services. We do not offer any refund once the transaction has been completed unless agreed by the Company. If approved, refunds will be processed within 60–90 days. Deduction includes monthly fee (pro-rata), SMS charges, and 15% processing charges.
                            </p>
                        </motion.div>

                        {/* LEGAL INFO */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="rounded-[30px] border border-black/5 bg-gradient-to-r from-cyan-50 to-blue-50 p-10 "

                        >
                            <h2 className="text-3xl font-black text-gray-900">
                                Company Legal Information
                            </h2>

                            <div className="mt-6 space-y-2 text-gray-700 text-[15px] leading-7">
                                <p><b>Company:</b> GTECH WEB MARKETING PRIVATE LIMITED</p>
                                <p><b>CIN:</b> U72300DL2009PTC197279</p>
                                <p><b>Year of Incorporation:</b> 2009</p>
                                <p><b>PAN:</b> AADCG6248E</p>
                                <p><b>GST:</b> 07AADCG6248E2ZO</p>
                                <p><b>MSME:</b> DL11D0010592</p>
                                <p><b>Telemarketer ID:</b> 110200001281 (SMS DEALS INC.)</p>
                            </div>
                        </motion.div>

                    </div>

                </section>

            </div>

        </PageLayout>
    );
}

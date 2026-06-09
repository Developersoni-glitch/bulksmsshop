import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import {
    Globe,
    ShieldCheck,
    Layers3,
    FileText,
    Briefcase,
    MapPinned,
    Info,
    Link2,
} from "lucide-react";

const sitemapSections=[
    {
        icon: <Layers3 size={24} />,
        title: "Our Services",
        links: [
            "Promotional SMS",
            "Transactional SMS",
            "Voice SMS",
            "WhatsApp API",
            "International SMS",
            "SMTP Mail Solution",
            "Long Code / Short Code",
            "Web Development",
        ],
    },
    {
        icon: <FileText size={24} />,
        title: "Policy Pages",
        links: [
            "Terms & Conditions",
            "Privacy Policy",
            "Refund Policy",
            "Disclaimer",
            "TRAI Regulation",
            "Downloads",
            "Sitemap",
        ],
    },
    {
        icon: <Briefcase size={24} />,
        title: "Company Pages",
        links: [
            "About Us",
            "Contact Us",
            "FAQ",
            "Blog",
            "Careers",
            "Developer API",
            "Reseller Program",
        ],
    },
    {
        icon: <MapPinned size={24} />,
        title: "Service Locations",
        links: [
            "Delhi",
            "Gurgaon",
            "Noida",
            "Mumbai",
            "Pune",
            "Jaipur",
            "Hyderabad",
            "Bangalore",
        ],
    },
    {
        icon: <Globe size={24} />,
        title: "Business Solutions",
        links: [
            "Healthcare SMS",
            "Education SMS",
            "Real Estate SMS",
            "Banking SMS",
            "Ecommerce SMS",
            "Retail SMS",
            "Travel SMS",
            "Hotel SMS",
        ],
    },
    {
        icon: <ShieldCheck size={24} />,
        title: "Important Information",
        links: [
            "Bulk SMS API",
            "Group SMS",
            "Corporate SMS",
            "Transactional SMS Guide",
            "Promotional SMS Guide",
            "SMS Gateway",
            "Bulk SMS India",
        ],
    },
];

export default function Sitemap() {
    return (
        <PageLayout title="Sitemap">

            <div className="relative overflow-hidden bg-white text-gray-900">

                {/* BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    {/* BLUR CIRCLES */}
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

                    {/* FLOATING CIRCLE */}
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
                                fill="url(#waveGradient)"
                                d="M0,128L80,144C160,160,320,192,480,192C640,192,800,160,960,138.7C1120,117,1280,107,1360,101.3L1440,96L1440,0L0,0Z"
                            />

                            <defs>
                                <linearGradient id="waveGradient">
                                    <stop stopColor="#06b6d4" />
                                    <stop offset="1" stopColor="#2563eb" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </motion.div>

                </div>

                {/* HERO */}
                <section className="relative z-10 px-4 pt-32 pb-16">

                    <div className="mx-auto max-w-6xl text-center">

                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >

                            <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-700 backdrop-blur-xl">
                                Website Navigation
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight text-gray-900 md:text-7xl">
                                Website
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Sitemap
                                </span>
                            </h1>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Explore all important pages, services, company
                                information, legal policies, and communication
                                solutions offered by G Tech Web Marketing Pvt.
                                Ltd.
                            </p>

                        </motion.div>

                    </div>

                </section>

                {/* CONTENT */}
                <section className="relative z-10 px-4 pb-24">

                    <div className="mx-auto max-w-7xl">

                        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                            {sitemapSections.map((section, index) => (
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

                                    {/* HOVER GLOW */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/40 to-blue-100/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                    {/* ICON */}
                                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
                                        {section.icon}
                                    </div>

                                    {/* TITLE */}
                                    <h2 className="relative z-10 mt-6 text-2xl font-bold text-gray-900">
                                        {section.title}
                                    </h2>

                                    {/* LINKS */}
                                    <ul className="relative z-10 mt-6 space-y-4">

                                        {section.links.map((link, idx) => (
                                            <li key={idx}>
                                                <a
                                                    href="#"
                                                    className="group/link flex items-center gap-3 text-[15px] font-medium text-gray-600 transition-all duration-300 hover:text-cyan-700"
                                                >

                                                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-50 transition-all duration-300 group-hover/link:bg-cyan-500">
                                                        <Link2
                                                            size={14}
                                                            className="text-cyan-600 group-hover/link:text-white"
                                                        />
                                                    </div>

                                                    {link}

                                                </a>
                                            </li>
                                        ))}

                                    </ul>

                                </motion.div>
                            ))}

                        </div>

                        {/* INFO BOX */}
                        <motion.div
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="relative mt-20 overflow-hidden rounded-[40px] border border-black/5 bg-gradient-to-r from-cyan-50 to-blue-50 p-10 shadow-[0_10px_60px_rgba(0,0,0,0.08)]"
                        >

                            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-cyan-300/20 blur-[100px]" />

                            <div className="relative z-10 flex items-start gap-5">

                                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg">
                                    <Info size={28} />
                                </div>

                                <div>
                                    <h2 className="text-4xl font-black text-gray-900">
                                        Quick Access Navigation
                                    </h2>

                                    <p className="mt-5 max-w-4xl text-lg leading-8 text-gray-600">
                                        This sitemap is designed to help users
                                        easily navigate through all service
                                        pages, support resources, policy pages,
                                        and business communication solutions
                                        available on our platform.
                                    </p>

                                    <div className="mt-8 flex flex-wrap gap-4">

                                        <div className="rounded-2xl border border-cyan-400/20 bg-cyan-400/10 px-5 py-3 text-sm font-semibold text-cyan-700">
                                            Easy Navigation
                                        </div>

                                        <div className="rounded-2xl border border-blue-400/20 bg-blue-400/10 px-5 py-3 text-sm font-semibold text-blue-700">
                                            Organized Structure
                                        </div>

                                        <div className="rounded-2xl border border-green-400/20 bg-green-400/10 px-5 py-3 text-sm font-semibold text-green-700">
                                            Responsive Design
                                        </div>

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

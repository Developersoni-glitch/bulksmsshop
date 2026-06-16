import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import {
    PhoneCall,
    Globe,
    Headphones,
    BarChart3,
    ShieldCheck,
    Workflow,
    PhoneForwarded,
    CheckCircle2,
    Users,
    Wallet, 
} from "lucide-react";
import { Link } from "@inertiajs/react";

const features = [
    {
        icon: <PhoneCall size={24} />,
        title: "Smart Call Management",
        content:
            "Manage all incoming business calls professionally with advanced routing, call tracking, call recording, and intelligent forwarding systems.",
    },
    {
        icon: <Globe size={24} />,
        title: "Global Virtual Presence",
        content:
            "Create a local business presence in multiple cities and countries using virtual numbers without setting up physical offices.",
    },
    {
        icon: <Headphones size={24} />,
        title: "24/7 Customer Support",
        content:
            "Deliver seamless customer communication with round-the-clock call accessibility and support availability.",
    },
    {
        icon: <BarChart3 size={24} />,
        title: "Call Analytics & Reports",
        content:
            "Track call performance with detailed reports, customer interaction logs, monitoring tools, and performance insights.",
    },
    {
        icon: <Workflow size={24} />,
        title: "IVR & Call Routing",
        content:
            "Use automated IVR systems and smart routing to connect callers with the right department instantly.",
    },
    {
        icon: <PhoneForwarded size={24} />,
        title: "Call Forwarding",
        content:
            "Forward calls to any mobile or landline number worldwide and never miss important customer communication.",
    },
    {
        icon: <ShieldCheck size={24} />,
        title: "Secure & Reliable",
        content:
            "Built with secure telecom infrastructure to ensure stable connectivity, privacy, and uninterrupted communication.",
    },

    {
        icon: <Users size={24} />,
        title: "Multi-Agent Connectivity",
        content:
            "Connect multiple agents and departments on a single virtual number, ensuring efficient call handling and improved customer experience.",
    },
    {
        icon: <Wallet size={24} />,
        title: "Cost Effective Communication",
        content:
            "Reduce communication costs with affordable virtual number solutions while maintaining professional and reliable customer interactions.",
    },
];

// const plans=[
//     {
//         duration: "1 Month",
//         price: "₹2000",
//         gst: "₹2360 Inclusive GST",
//     },
//     {
//         duration: "3 Months",
//         price: "₹1667",
//         gst: "₹5900 Inclusive GST",
//     },
//     {
//         duration: "6 Months",
//         price: "₹1500",
//         gst: "₹10620 Inclusive GST",
//     },
//     {
//         duration: "12 Months",
//         price: "₹1333",
//         gst: "₹18880 Inclusive GST",
//     },
// ];

export default function VirtualNumber() {
    return (
        <PageLayout title="Virtual Number">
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
                            duration: 15,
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
                            duration: 18,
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
                            duration: 10,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute left-[15%] top-[20%] h-24 w-24 rounded-full bg-cyan-400/20 blur-3xl"
                    />

                    <motion.div
                        animate={{
                            y: [0, 40, 0],
                            x: [0, -20, 0],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute right-[10%] top-[30%] h-32 w-32 rounded-full bg-blue-400/20 blur-3xl"
                    />

                    {/* GRID */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:80px_80px]" />
                </div>

                {/* HERO */}
                <section className="relative z-10 px-4 pt-20">
                    <div className="mx-auto max-w-7xl">
                        <div className="grid items-center gap-14 lg:grid-cols-2">
                            {/* LEFT */}
                            <motion.div
                                initial={{ opacity: 0, x: -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                            >
                                <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-medium text-cyan-700">
                                    Business Communication Solution
                                </span>

                                <h1 className="mt-6 text-5xl font-black leading-tight text-gray-900 md:text-7xl">
                                    Virtual
                                    <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                        {" "}
                                        Number
                                    </span>
                                </h1>

                                <p className="mt-8 text-lg leading-8 text-gray-600">
                                    A virtual phone number has no physical phone line associated with it. Grow your business with the help of virtual phone number. Calls from virtual phone number can be made from anywhere worldwide. By activating virtual phone number for your business you can create the impression that your business has locations in all of the world’s top markets which will add to your brand and prestige.
                                </p>

                                <p className="mt-8 text-lg leading-8 text-gray-600">
                                    Managing business phone calls from your personal phone number can become very unprofessional this is why many new and established business owners use virtual phone number. Whether you run a small business website or E-Commerce houses with virtual phone number for your customers you can grow your business.
                                </p>
                            </motion.div>

                            {/* RIGHT */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="relative"
                            >
                                <div className="relative overflow-hidden rounded-[36px] border border-white/30 bg-white/70 p-4 shadow-[0_20px_80px_rgba(0,0,0,0.12)] backdrop-blur-xl">
                                    <img
                                        src="https://images.unsplash.com/photo-1556740749-887f6717d7e4"
                                        alt="Virtual Number"
                                        className="h-full w-full rounded-[28px] object-cover"
                                    />
                                </div>

                                {/* FLOAT CARD */}
                                <motion.div
                                    animate={{
                                        y: [0, -10, 0],
                                    }}
                                    transition={{
                                        duration: 4,
                                        repeat: Infinity,
                                        ease: "easeInOut",
                                    }}
                                    className="absolute -bottom-6 -left-6 hidden rounded-3xl border border-white/50 bg-white/80 px-6 py-5 shadow-2xl backdrop-blur-xl md:block"
                                >
                                    <p className="text-sm text-gray-500">
                                        Active Support
                                    </p>

                                    <h4 className="mt-1 text-2xl font-black text-cyan-600">
                                        24×7
                                    </h4>
                                </motion.div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* FEATURES */}
                <section className="relative z-10 px-4 py-24">
                    <div className="mx-auto max-w-7xl">
                        <div className="text-center">
                            <h2 className="text-4xl font-black text-gray-900 md:text-5xl">
                                Powerful Features
                            </h2>

                            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-600">
                                Virtual numbers come with advanced communication
                                tools designed to improve customer interaction,
                                support handling, and business productivity.
                            </p>
                        </div>

                        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                            {features.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.08,
                                    }}
                                    whileHover={{
                                        y: -10,
                                    }}
                                    className="group relative overflow-hidden rounded-[32px] border border-black/5 bg-white/70 p-8 shadow-[0_10px_60px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-all duration-500 hover:border-cyan-500/20"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-100/40 to-blue-100/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg">
                                        {item.icon}
                                    </div>

                                    <h3 className="relative z-10 mt-6 text-2xl font-bold text-gray-900">
                                        {item.title}
                                    </h3>

                                    <p className="relative z-10 mt-2 text-[15px] leading-7 text-gray-600">
                                        {item.content}
                                    </p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>



                {/* PREMIUM PRODUCT CTA MODAL */}
                <div className="mx-auto  mb-24 w-full max-w-4xl mx-auto rounded-3xl border border-white/30 bg-gradient-to-br from-white/90 to-white/70 p-8 shadow-2xl backdrop-blur-2xl md:flex md:items-center md:justify-between">

                    {/* TEXT */}
                    <div className="text-center md:text-left">
                        <p className="text-xs font-semibold uppercase tracking-wider text-cyan-600">
                            Limited Time Offer
                        </p>

                        <h3 className="mt-2 text-2xl font-extrabold text-gray-900 md:text-3xl">
                            Get Premium Virtual Number
                        </h3>

                        <p className="mt-2 text-sm text-gray-600">
                            Instant activation • Global coverage • 24×7 Business support
                        </p>
                    </div>

                    {/* CTA BUTTON */}
                    <div className="mt-6 flex justify-center md:mt-0">
                         <a href="https://wa.me/9999107492"
                    target="_blank"
                    rel="noopener noreferrer"
                           
                            className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 px-9 py-4 text-sm font-semibold text-white shadow-[0_10px_40px_rgba(0,120,255,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_15px_60px_rgba(0,120,255,0.55)]"
                        >
                            {/* ICON */}
                           <PhoneCall size={18} className="relative z-10 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />

                            {/* TEXT */}
                            <span className="relative z-10 tracking-wide">
                                Get Now
                            </span>

                            {/* SHINE EFFECT */}
                            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-white/0 via-white/25 to-white/0 transition-transform duration-700 group-hover:translate-x-full"></span>

                            {/* GLOW DOT */}
                            <span className="absolute -top-10 left-1/2 h-20 w-20 -translate-x-1/2 rounded-full bg-white/20 blur-2xl opacity-0 transition group-hover:opacity-100"></span>
                        </a>
                    </div>
                </div>
            </div>

        </PageLayout>
    );
}

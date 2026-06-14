import React, { useEffect, useState } from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";

import {
    MessageCircle,
    ShieldCheck,
    Globe,
    Zap,
    BarChart3,
    Users,
    Smartphone,
    CheckCircle2,
    Bot,
    Headphones,
    ChevronDown
} from "lucide-react";
import { Link } from "@inertiajs/react";


const benefits=[
    {
        title: "Easy Integration",
        desc: "Seamlessly integrate with your business applications to automate customer engagement and support.",
    },
    {
        title: "Pay Per Delivery",
        desc: "Pay only when messages are successfully delivered to customers.",
    },
    {
        title: "Rich Media Messaging",
        desc: "Send Images, Videos, PDFs, Documents and Interactive Messages.",
    },
    {
        title: "High Open Rate",
        desc: "Reach customers instantly with industry-leading engagement rates.",
    },
];

const features=[
    {
        icon: <MessageCircle size={24} />,
        title: "Official WhatsApp API",
        content:
            "Connect customers with the official WhatsApp Business API platform for secure and scalable communication.",
    },
    {
        icon: <Zap size={24} />,
        title: "Instant Messaging",
        content:
            "Send real-time notifications, OTPs, alerts, reminders, and promotional campaigns instantly.",
    },
    {
        icon: <ShieldCheck size={24} />,
        title: "Secure Communication",
        content:
            "Enterprise-grade encrypted messaging infrastructure with reliable and secure delivery.",
    },
    {
        icon: <Globe size={24} />,
        title: "Global Reach",
        content:
            "Connect with customers worldwide using verified WhatsApp communication channels.",
    },
    {
        icon: <BarChart3 size={24} />,
        title: "Analytics & Reports",
        content:
            "Track message delivery, engagement, clicks, read rates, and customer responses in real time.",
    },
    {
        icon: <Users size={24} />,
        title: "Customer Engagement",
        content:
            "Boost engagement with personalized conversations, automation, and interactive messaging.",
    },
    {
        icon: <Smartphone size={24} />,
        title: "Multi Device Access",
        content:
            "Manage customer conversations efficiently across devices and support teams.",
    },
    {
        icon: <CheckCircle2 size={24} />,
        title: "Verified Business",
        content:
            "Increase trust with verified WhatsApp business profiles and branded communication.",
    },
];


const useCases=[
    "OTP Verification",
    "Order Updates",
    "Appointment Reminders",
    "Promotional Campaigns",
    "Abandoned Cart Recovery",
    "Customer Support",
    "Lead Generation",
    "Payment Notifications",
];

const faqs=[
    {
        q: "What is WhatsApp Business API?",
        a: "WhatsApp Business API is an official solution that enables businesses to automate conversations, send notifications, provide customer support, and engage customers at scale.",
    },
    {
        q: "Can I send OTP on WhatsApp?",
        a: "Yes, approved authentication templates can be used to deliver OTPs securely through WhatsApp.",
    },
    {
        q: "Can I integrate with CRM?",
        a: "Yes, WhatsApp Business API can be integrated with CRM systems, ERP software, websites, and custom applications.",
    },
    {
        q: "Can I send bulk messages?",
        a: "Yes, businesses can send approved marketing and utility campaigns to opted-in users.",
    },
    {
        q: "Is WhatsApp API secure?",
        a: "Yes, all communications are protected with enterprise-grade security and end-to-end encryption.",
    },
];

const showcaseFeatures=[

    {
        title: "Your Logo",
        image: "assets/img/whatsapp page/logo (5).png",
        description: "Display your business logo inside WhatsApp profile."
    },
    {
        title: "Your Brand",
        image: "assets/img/whatsapp page/Brand Name.png",
        description: "Showcase your company identity and branding."
    },
    {
        title: "Get Verified",
        image: "assets/img/whatsapp page/Get Verified.png",
        description: "Build trust using verified business profiles."
    },
    {
        title: "End to End Encryption",
        image: "assets/img/whatsapp page/End to End Encryption.png",
        description: "End-to-end encrypted communication."
    },
    {
        title: "Rich Media",
        image: "assets/img/whatsapp page/Rich Media.png",
        description: "Share PDFs, videos, images and documents."
    },
    {
        title: "Pre Approved Templates",
        image: "assets/img/whatsapp page/Pre Approved Tempelate.png",
        description: "Pre-approved WhatsApp message templates."
    },
    {
        title: "CTA Buttons",
        image: "assets/img/whatsapp page/CTA Buttons.png",
        description: "Use call and website buttons for engagement."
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
        <h3 className="text-4xl font-black text-green-600">
            {count}
            {suffix}
        </h3>
    );
}

export default function WhatsAppBusinessAPI() {
    const [openFAQ, setOpenFAQ]=useState(null);
    const [activeFeature, setActiveFeature]=useState(0);
    const [isActive, setIsActive]=useState(false);

    const defaultImage="/assets/img/whatsapp page/home.png";
    const DEFAULT_INDEX=-1;

    useEffect(() => {
        let timer;

        const handleScroll=() => {
            clearTimeout(timer);

            timer=setTimeout(() => {
                setIsActive(false);
                setActiveFeature(DEFAULT_INDEX);
            }, 150); // smooth UX
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            clearTimeout(timer);
        };
    }, []);
    return (
        <PageLayout title="WhatsApp Business API">

            <div className="py-24 px-4 bg-gray-50">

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

                            <span className="inline-flex items-center rounded-full border border-green-500/20 bg-green-500/10 px-5 py-2 text-sm font-semibold text-green-700 backdrop-blur-xl">
                                Official WhatsApp Solution
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                                WhatsApp
                                <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                                    {" "}
                                    Business
                                </span>
                                <br />
                                API Solutions
                            </h1>

                            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">
                                Automate customer communication with powerful
                                WhatsApp Business API solutions for marketing,
                                support, notifications, OTPs, and customer engagement.
                            </p>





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
                                    src="https://images.unsplash.com/photo-1611746872915-64382b5c76da?q=80&w=1200&auto=format&fit=crop"
                                    alt="WhatsApp Business API"
                                    className="h-full w-full rounded-[28px] object-cover shadow-[0_20px_80px_rgba(0,0,0,0.15)]"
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

                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white">
                                        <Bot size={26} />
                                    </div>

                                    <div>
                                        <h4 className="text-lg font-bold">
                                            Smart Automation
                                        </h4>

                                        <p className="text-sm text-gray-500">
                                            WhatsApp API Integration
                                        </p>
                                    </div>

                                </div>

                            </motion.div>

                        </motion.div>

                    </div>

                </section>



                <section className="py-24 px-4">
                    <div className="max-w-7xl mx-auto">

                        <div className="text-center mb-16">
                            <h2 className="text-5xl font-black">
                                WhatsApp API Use Cases
                            </h2>
                        </div>
                        {/*
                Use Cases Section */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

                            {useCases.map((item, index) => (
                                <div
                                    key={index}
                                    className="rounded-3xl border p-6 hover:border-green-500 transition flex items-center gap-3"
                                >
                                    <CheckCircle2
                                        className="text-green-600"
                                    />

                                    <h3 className="font-semibold">
                                        {item}
                                    </h3>
                                </div>
                            ))}

                        </div>

                    </div>
                </section>

                {/* why choose section */}
                <section className="py-24 px-4 bg-gray-50">
                    <div className="max-w-7xl mx-auto">

                        <div className="text-center mb-16">
                            <h2 className="text-5xl font-black">
                                Why Choose Our
                                <span className="text-green-600"> WhatsApp API</span>
                            </h2>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {benefits.map((item, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-3xl p-8 shadow-lg"
                                >
                                    <h3 className="font-bold text-xl">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-gray-600">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>

                    </div>
                </section>



                <section className="py-24 px-4 bg-gray-50">
                    <div className="max-w-7xl mx-auto">

                        <div className="mb-16">
                            <h2 className="text-5xl font-black text-center">
                                WhatsApp API Business Profile
                            </h2>

                            <p className="text-center mt-4 text-gray-600">
                                Key Features
                            </p>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-20 items-center">

                            {/* LEFT */}
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">

                                {showcaseFeatures.map((item, index) => (
                                    <button
                                        key={index}
                                        onClick={() => {
                                            setActiveFeature(index);
                                            setIsActive(true);
                                        }}
                                        onMouseEnter={() => {
                                            setActiveFeature(index);
                                            setIsActive(true);
                                        }}
                                        disabled={item.hideButton}   // ✅ default disable
                                        className={`h-32 rounded-3xl p-4 shadow-lg transition-all duration-300
        ${item.hideButton? "opacity-50 cursor-not-allowed":""}
        ${isActive&&activeFeature===index
                                                ? "bg-green-600 text-white scale-105"
                                                :"bg-white hover:shadow-xl"
                                            }`}
                                    >
                                        <span className="font-semibold">
                                            {item.title}
                                        </span>
                                    </button>
                                ))}

                            </div>

                            {/* RIGHT */}
                            <div
                                key={activeFeature}

                                className="flex justify-center"
                            >
                                <div className="relative">

                                    {/* Mobile Frame */}
                                    <img
                                        src={
                                            activeFeature!==null&&activeFeature!==-1
                                                ? showcaseFeatures[activeFeature].image
                                                :defaultImage
                                        }
                                        alt={
                                            activeFeature!==null&&activeFeature!==-1
                                                ? showcaseFeatures[activeFeature].title
                                                :"Default Image"
                                        }
                                        className="w-full h-[600px] object-cover"
                                    />

                                </div>
                            </div>

                        </div>

                    </div>
                </section>



                {/* FEATURES */}
                <section className="relative z-10 px-4 py-24">

                    <div className="mx-auto max-w-7xl">

                        {/* HEADING */}
                        <div className="mb-16 text-center">

                            <h2 className="text-5xl font-black">
                                WhatsApp API
                                <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                                    {" "}
                                    Features
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Powerful messaging infrastructure designed for
                                customer engagement, automation, notifications,
                                and business communication.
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
                                    className="group relative overflow-hidden rounded-[32px] border border-black/5 bg-white/70 p-8 shadow-[0_10px_60px_rgba(0,0,0,0.08)] backdrop-blur-2xl transition-all duration-500 hover:border-green-500/20"
                                >

                                    {/* GLOW */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-green-100/40 to-emerald-100/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                                    {/* ICON */}
                                    <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-[0_10px_40px_rgba(0,0,0,0.15)]">
                                        {item.icon}
                                    </div>

                                    {/* TITLE */}
                                    <h3 className="relative z-10 mt-6 text-2xl font-bold">
                                        {item.title}
                                    </h3>

                                    {/* CONTENT */}
                                    <p className="relative z-10 mt-4 text-[15px] leading-7 text-gray-600">
                                        {item.content}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                        {/* BOTTOM */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="mt-24 rounded-[40px] border border-black/5 bg-gradient-to-r from-green-50 to-emerald-50 p-10 shadow-[0_10px_60px_rgba(0,0,0,0.08)]"
                        >

                            <div className="grid items-center gap-10 lg:grid-cols-2">

                                <div>

                                    <h2 className="text-4xl font-black leading-tight">
                                        Grow Customer Engagement
                                        <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                                            {" "}
                                            Faster
                                        </span>
                                    </h2>

                                    <p className="mt-6 text-lg leading-8 text-gray-600">
                                        Connect with your customers instantly
                                        using automated messaging, real-time
                                        notifications, and personalized WhatsApp
                                        communication solutions.
                                    </p>

                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">

                                    <div className="rounded-3xl bg-white p-6 shadow-lg">

                                        <Bot
                                            className="text-green-600"
                                            size={40}
                                        />

                                        <h3 className="mt-4 text-xl font-bold">
                                            Smart Automation
                                        </h3>

                                        <p className="mt-2 text-gray-600">
                                            Automated replies, chatbots, and customer workflows.
                                        </p>

                                    </div>

                                    <div className="rounded-3xl bg-white p-6 shadow-lg">

                                        <Headphones
                                            className="text-emerald-600"
                                            size={40}
                                        />

                                        <h3 className="mt-4 text-xl font-bold">
                                            Customer Support
                                        </h3>

                                        <p className="mt-2 text-gray-600">
                                            Real-time support and customer engagement solutions.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </motion.div>

                    </div>

                </section>


                <section className="py-24 px-4 bg-gray-50">
                    <div className="max-w-4xl mx-auto">

                        {/* Heading */}
                        <div className="text-center mb-14">

                            <span className="inline-block px-4 py-2 rounded-full bg-green-100 text-green-700 font-semibold text-sm">
                                FAQs
                            </span>

                            <h2 className="mt-5 text-4xl md:text-5xl font-black">
                                Frequently Asked
                                <span className="bg-gradient-to-r from-green-500 to-emerald-600 bg-clip-text text-transparent">
                                    {" "}Questions
                                </span>
                            </h2>

                            <p className="mt-5 text-lg text-gray-600">
                                Everything you need to know about WhatsApp Business API.
                            </p>

                        </div>

                        {/* FAQ Cards */}
                        <div className="space-y-5">

                            {faqs.map((faq, index) => (
                                <div
                                    key={index}
                                    className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-300"
                                >

                                    <button
                                        onClick={() => {

                                            setOpenFAQ(openFAQ===index? null:index);
                                        }}
                                        className="flex w-full items-center justify-between p-6 text-left"
                                    >
                                        <h3 className="text-lg font-semibold">
                                            {faq.q}
                                        </h3>

                                        <ChevronDown
                                            className={`transition-transform duration-300 ${openFAQ===index? "rotate-180":""
                                                }`}
                                        />
                                    </button>

                                    {openFAQ===index&&(
                                        <div>
                                            <p className="px-6 pb-6 text-gray-600 leading-7">
                                                {faq.a}
                                            </p>
                                        </div>
                                    )}

                                </div>
                            ))}

                        </div>

                    </div>
                </section>

            </div>

        </PageLayout>
    );
}

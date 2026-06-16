import React, { useEffect, useState } from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import {
    BadgeDollarSign,
    Users,
    ShieldCheck,
    TrendingUp,
    Target,
    BarChart3,
    PhoneCall,
    CheckCircle2,
    Building2,
    BriefcaseBusiness,
} from "lucide-react";

const features=[
    {
        icon: <Target size={24} />,
        title: "High Quality Leads",
        content:
            "Generate verified and targeted BFSI leads with advanced audience segmentation and optimized campaign strategies.",
    },
    {
        icon: <BadgeDollarSign size={24} />,
        title: "CPA & CPL Campaigns",
        content:
            "Performance-driven CPA and CPL campaigns designed to maximize conversions and reduce acquisition costs.",
    },
    {
        icon: <Users size={24} />,
        title: "Customer Acquisition",
        content:
            "Reach potential customers across finance, insurance, banking, loans, and investment sectors with precision targeting.",
    },
    {
        icon: <ShieldCheck size={24} />,
        title: "Verified Data",
        content:
            "Access quality-checked and validated customer data for better campaign performance and higher ROI.",
    },
    {
        icon: <TrendingUp size={24} />,
        title: "Performance Marketing",
        content:
            "Run scalable lead generation campaigns with measurable results, tracking, and optimization support.",
    },
    {
        icon: <BarChart3 size={24} />,
        title: "Real-Time Analytics",
        content:
            "Track leads, conversions, clicks, campaign performance, and customer engagement through smart dashboards.",
    },
    {
        icon: <PhoneCall size={24} />,
        title: "Multi Channel Reach",
        content:
            "Engage users via SMS, email, WhatsApp, voice calls, and digital advertising for maximum lead conversion.",
    },
    {
        icon: <CheckCircle2 size={24} />,
        title: "Trusted Solutions",
        content:
            "Reliable BFSI marketing solutions trusted by agencies, enterprises, and financial brands across industries.",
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

export default function LeadGenerationBFSI() {
    return (
        <PageLayout>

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
                <section className="relative z-10 px-4 pt-24 pb-24">

                    <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >

                            <span className="inline-flex items-center rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm font-semibold text-cyan-700 backdrop-blur-xl">
                                BFSI Performance Marketing
                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight md:text-7xl">
                                Lead Generation
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    BFSI CPA / CPL
                                </span>


                            </h1>

                            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-600">
                                Gage your business to new heights through end to end lead generation.Get high quality leads and increase your business eligibility.
                                At bulk sms shop we keep in mind your need, interests for BFSI (banking financial services and insurance solutions) digitally for best results.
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
                                    src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop"
                                    alt=""
                                    className="w-full rounded-[28px]"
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
                                        <BriefcaseBusiness size={26} />
                                    </div>

                                    <div>
                                        <h4 className="text-lg font-bold">
                                            High Conversion
                                        </h4>

                                        <p className="text-sm text-gray-500">
                                            Smart Lead Campaigns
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

                        {/* HEADING */}
                        <div className="mb-16 text-center">

                            <h2 className="text-5xl font-black">
                                BFSI Lead Generation
                                <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                    {" "}
                                    Features
                                </span>
                            </h2>

                            <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600">
                                Advanced CPA and CPL lead generation solutions
                                for finance, banking, insurance, investment,
                                and lending businesses.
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


                        {/* HOW IT WORKS */}
                        <section className="relative z-10 px-4 pt-32">
                            <div className="mx-auto max-w-7xl">

                                <div className="max-w-7xl mx-auto text-center">

                                    <h2 className="text-5xl font-black text-gray-900">
                                        How It
                                        <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                            {" "}Works
                                        </span>
                                    </h2>

                                    <p className="mt-8 text-lg leading-8 text-gray-600 ">
                                        We ensure lead quality feedback through affiliated campaigns. Our team with your team together set metrics and standard based on agreed level of leads through right approach. At bulk sms shop we are skilled in working on organizations that sells b2b products & services.

                                        We generate leads through CPA/ CPL and drive web traffic

                                        Cost per acquisition: in affiliate marketing the lead action can be making a purchase, getting a quote, watching a video or filling out a form.


                                    </p>

                                    <p className="mt-3 text-lg leading-8 text-gray-600">
                                        CPA is a financial metric used to measure the revenue impact of a marketing campaign.

                                        Ad network will give customer the option of choosing between cpa/cpc(cost per click),

                                        Most of the time CPA is preferred by marketers as in this you are paying for a direct result.
                                    </p>

                                </div>


                            </div>
                        </section>

                        {/* BOTTOM SECTION */}
                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                            className="mt-24 rounded-[40px] border border-black/5 bg-gradient-to-r from-cyan-50 to-blue-50 p-10 shadow-[0_10px_60px_rgba(0,0,0,0.08)]"
                        >

                            <div className="grid items-center gap-10 lg:grid-cols-2">

                                <div>

                                    <h2 className="text-4xl font-black leading-tight">
                                        Grow Your BFSI Business
                                        <span className="bg-gradient-to-r from-cyan-600 to-blue-700 bg-clip-text text-transparent">
                                            {" "}
                                            Faster
                                        </span>
                                    </h2>

                                    <p className="mt-6 text-lg leading-8 text-gray-600">
                                        Scale your financial campaigns with
                                        high-quality customer acquisition,
                                        verified lead generation, and
                                        performance-based marketing solutions.
                                    </p>

                                </div>

                                <div className="grid gap-5 sm:grid-cols-2">

                                    <div className="rounded-3xl bg-white p-6 shadow-lg">
                                        <Building2 className="text-cyan-600" size={40} />

                                        <h3 className="mt-4 text-xl font-bold">
                                            Banking Leads
                                        </h3>

                                        <p className="mt-2 text-gray-600">
                                            Loan, credit card, and savings account campaigns.
                                        </p>
                                    </div>

                                    <div className="rounded-3xl bg-white p-6 shadow-lg">
                                        <ShieldCheck className="text-blue-600" size={40} />

                                        <h3 className="mt-4 text-xl font-bold">
                                            Insurance Leads
                                        </h3>

                                        <p className="mt-2 text-gray-600">
                                            Health, life, and vehicle insurance lead generation.
                                        </p>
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

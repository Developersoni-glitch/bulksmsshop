import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import {
    Globe2,
    Send,
    ShieldCheck,
    BarChart3,
    CheckCircle2,
    Zap,
    Users,
    Clock3,
    Sparkles,
    RefreshCw,
    ClipboardList,
    User,
    Calendar,

    Building2,
    GraduationCap,
    HeartPulse,
    Landmark,
    ShoppingCart,
    Plane


} from "lucide-react";



export default function LeadGeneration() {

    const services=[
        {
            icon: <Users size={28} />,
            title: "Qualified Lead Generation",
            desc: "Get verified and high-intent prospects for your business growth.",
            color:
                "from-cyan-500 to-blue-600 bg-gradient-to-r border-cyan-100 bg-cyan-50",
        },
        {
            icon: <BarChart3 size={28} />,
            title: "Audience Targeting",
            desc: "Reach the right customers through behavior and interest-based targeting.",
            color:
                "from-green-500 to-emerald-600 bg-gradient-to-r border-green-100 bg-green-50",
        },
        {
            icon: <Zap size={28} />,
            title: "Fast Conversions",
            desc: "Generate sales-ready leads through optimized acquisition channels.",
            color:
                "from-pink-500 to-purple-600 bg-gradient-to-r border-pink-100 bg-pink-50",
        },

    ];

    const features=[
        {
            icon: <Users size={24} />,
            title: "Verified Leads",
            desc: "Receive quality leads that match your target audience and business goals."
        },
        {
            icon: <BarChart3 size={24} />,
            title: "Market Research",
            desc: "Identify customer behavior and opportunities through detailed market analysis."
        },
        {
            icon: <User size={24} />,
            title: "Audience Segmentation",
            desc: "Target specific customer groups based on demographics and interests."
        },
        {
            icon: <ShieldCheck size={24} />,
            title: "Lead Qualification",
            desc: "Filter and prioritize leads with higher chances of conversion."
        },
        {
            icon: <Globe2 size={24} />,
            title: "Multi Channel Reach",
            desc: "Generate leads through social media, content marketing, SMS and paid ads."
        },
        {
            icon: <Zap size={24} />,
            title: "Fast Lead Delivery",
            desc: "Get prospects delivered quickly to your sales team."
        },
        {
            icon: <ClipboardList size={24} />,
            title: "Campaign Monitoring",
            desc: "Track performance and optimize campaigns for better results."
        },
        {
            icon: <RefreshCw size={24} />,
            title: "Continuous Optimization",
            desc: "Improve lead quality through ongoing testing and analysis."
        },
        {
            icon: <Users size={24} />,
            title: "B2B & B2C Leads",
            desc: "Lead generation solutions for both businesses and consumers."
        },
        {
            icon: <Calendar size={24} />,
            title: "Scheduled Campaigns",
            desc: "Plan and execute campaigns at the right time for maximum impact."
        },
        {
            icon: <Send size={24} />,
            title: "CPA / CPL Campaigns",
            desc: "Performance-based campaigns focused on acquisitions and leads."
        },
        {
            icon: <CheckCircle2 size={24} />,
            title: "High Conversion Focus",
            desc: "Strategies designed to maximize ROI and sales opportunities."
        }
    ];


    const stats=[
        {
            icon: <Users size={30} />,
            number: 10000,
            suffix: "+",
            label: "Qualified Leads",
            color: "text-cyan-500",
            border: "border-cyan-100",
        },
        {
            icon: <BarChart3 size={30} />,
            number: 500,
            suffix: "+",
            label: "Campaigns Managed",
            color: "text-blue-500",
            border: "border-blue-100",
        },
        {
            icon: <Zap size={30} />,
            number: 95,
            suffix: "%",
            label: "Lead Quality",
            color: "text-yellow-500",
            border: "border-yellow-100",
        },
        {
            icon: <Clock3 size={30} />,
            number: 24,
            suffix: "/7",
            label: "Support",
            color: "text-green-500",
            border: "border-green-100",
        },
    ];


    return (
        <PageLayout>

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-white py-20">

                {/* BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    <motion.div
                        animate={{
                            x: [0, 120, 0],
                            y: [0, 60, 0],
                        }}
                        transition={{
                            duration: 12,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-cyan-200/40 rounded-full blur-[120px]"
                    />

                    <motion.div
                        animate={{
                            x: [0, -120, 0],
                            y: [0, -60, 0],
                        }}
                        transition={{
                            duration: 15,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[120px]"
                    />

                    {/* WAVE */}
                    <motion.div
                        animate={{
                            x: [0, 50, 0],
                        }}
                        transition={{
                            duration: 10,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                        className="absolute bottom-0 left-0 w-full opacity-20"
                    >
                        <svg
                            viewBox="0 0 1440 320"
                            className="w-full"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                fill="url(#waveGradient)"
                                fillOpacity="1"
                                d="M0,160L60,149.3C120,139,240,117,360,117.3C480,117,600,139,720,149.3C840,160,960,160,1080,149.3C1200,139,1320,117,1380,106.7L1440,96L1440,320L0,320Z"
                            ></path>

                            <defs>
                                <linearGradient id="waveGradient">
                                    <stop stopColor="#06b6d4" />
                                    <stop offset="1" stopColor="#2563eb" />
                                </linearGradient>
                            </defs>
                        </svg>
                    </motion.div>

                    {/* GRID */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:70px_70px]"></div>

                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                        >

                            <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">
                                <Sparkles size={18} />
                                Performance Driven Marketing
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">
                                Generate More <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                                    Qualified Leads
                                </span>
                            </h1>

                            <p className="text-gray-600 text-lg leading-relaxed mt-4 max-w-2xl text-justify hyphens-auto">
                                We help businesses attract, nurture and convert high-quality
                                prospects into paying customers through advanced lead generation
                                campaigns.
                            </p>

                        </motion.div>


                        {/* RIGHT IMAGE */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="hidden lg:flex justify-center"
                        >
                            <img
                                src="/assets/img/leadgeneration_image.png"
                                alt="Lead Generation"
                                className="w-full max-w-xl object-contain"
                            />
                        </motion.div>

                    </div>
                </div>

            </section>



            <section className="py-20 bg-white">

                <div className="max-w-7xl mx-auto px-4">

                    <div className="text-center mb-16">

                        <h2 className="text-5xl font-black text-gray-900">
                            Industries We Serve
                        </h2>

                        <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
                            We help businesses across multiple industries generate
                            high-quality leads and increase customer acquisition.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-6">

                        {[
                            {
                                title: "Real Estate",
                                icon: <Building2 size={32} />
                            },
                            {
                                title: "Education",
                                icon: <GraduationCap size={32} />
                            },
                            {
                                title: "Healthcare",
                                icon: <HeartPulse size={32} />
                            },
                            {
                                title: "Finance",
                                icon: <Landmark size={32} />
                            },
                            {
                                title: "E-Commerce",
                                icon: <ShoppingCart size={32} />
                            },
                            {
                                title: "Travel",
                                icon: <Plane size={32} />
                            }
                        ].map((industry, index) => (

                            <div
                                key={index}
                                className="group bg-gray-50 border border-gray-100 rounded-3xl p-8 text-center hover:bg-blue-600 hover:border-blue-600 hover:-translate-y-2 transition-all duration-300 shadow-sm hover:shadow-xl"
                            >

                                <div className="flex justify-center mb-5 text-blue-600 group-hover:text-white transition-colors duration-300">
                                    {industry.icon}
                                </div>

                                <h3 className="font-bold text-gray-800 group-hover:text-white transition-colors duration-300">
                                    {industry.title}
                                </h3>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* Features */}
            <section className="py-24 bg-gray-50">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center">

                        <h2 className="text-4xl lg:text-5xl font-black text-gray-900">

                            Why Choose Our <span className="text-blue-600">
                                Lead Generation Services
                            </span>

                        </h2>

                        <p className="text-gray-600 mt-4 max-w-4xl mx-auto text-sm md:text-base leading-relaxed">
                            We help businesses generate verified and conversion-focused leads through
                            data-driven marketing campaigns. Our approach combines audience targeting,
                            campaign management, lead nurturing, and real-time analytics to ensure
                            consistent growth and measurable results.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

                        {features.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index*0.1 }}
                                viewport={{ once: true }}
                                className="group relative bg-white rounded-3xl border border-gray-200 p-8 shadow-lg overflow-hidden
                    hover:-translate-y-3 hover:border-blue-200
                    hover:shadow-[0_20px_60px_rgba(59,130,246,0.20)]
                    transition-all duration-500"
                            >
                                {/* Hover Gradient */}
                                <div className="absolute top-0 left-0 w-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:w-full transition-all duration-500"></div>

                                <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg mb-6">
                                    {item.icon}
                                    {/* <Zap size={24} /> */}

                                </div>

                                <h3 className="text-2xl font-black text-gray-900">
                                    {item.title}
                                </h3>

                                <p className="text-gray-600 mt-1 leading-relaxed text-justify hyphens-auto">
                                    {item.desc}
                                </p>

                            </motion.div>
                        ))}

                    </div>

                </div>

            </section>
        </PageLayout>
    );
}

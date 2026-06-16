import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import {
    ArrowRight,
    CheckCircle2,
    PhoneCall,
    Headphones,
    Globe2,
    ShieldCheck,
    Users,
    Clock3,
    BadgeHelp,
    Zap,
    Sparkles,
    BarChart3,
} from "lucide-react";

import { Link } from "@inertiajs/react";

export default function TollFreeNumber() {

    const services=[
        {
            icon: <PhoneCall size={28} />,
            title: "Cloud Toll Free Number",
            desc: "Professional toll free solutions for businesses with nationwide accessibility.",
            color:
                "from-cyan-500 to-blue-600 bg-gradient-to-r border-cyan-100 bg-cyan-50",
        },

        {
            icon: <Headphones size={28} />,
            title: "IVR & Call Routing",
            desc: "Advanced IVR system, smart call routing and virtual receptionist services.",
            color:
                "from-green-500 to-emerald-600 bg-gradient-to-r border-green-100 bg-green-50",
        },

        {
            icon: <ShieldCheck size={28} />,
            title: "Secure Voice Infrastructure",
            desc: "Reliable cloud telephony platform with enterprise-grade connectivity.",
            color:
                "from-pink-500 to-purple-600 bg-gradient-to-r border-pink-100 bg-pink-50",
        },
    ];

    const features=[
        {
            icon: <PhoneCall size={30} />,
            title: "24x7 Customer Support",
            desc: "Provide uninterrupted customer communication with dedicated toll free number services.",
        },

        {
            icon: <Headphones size={30} />,
            title: "Smart Call Management",
            desc: "Advanced IVR, call forwarding, voicemail and cloud telephony solutions.",
        },

        {
            icon: <BarChart3 size={30} />,
            title: "Analytics Dashboard",
            desc: "Monitor call performance, recordings and customer interaction reports in real time.",
        },
    ];



    const benefits=[
        "Cloud Toll Free Number",
        "Advanced IVR Integration",
        "Call Forwarding Solutions",
        "Virtual Receptionist",
        "Call Recording Facility",
        "Real-Time Analytics Dashboard",
    ];

    return (
        <PageLayout>

            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-white py-24">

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

                    <div className="grid lg:grid-cols-2 gap-16">

                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">
                                <Sparkles size={18} />
                                Toll Free Number Provider
                            </div>

                            <h1 className="text-4xl md:text-[48px] font-black text-gray-900 leading-tight">
                                Smart <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                                    Toll Free Number
                                </span>
                            </h1>

                            <p className="text-gray-600 text-lg leading-relaxed mt-4 max-w-2xl">
                                We at bulk SMS shop provides best Toll free number services. Toll free number service is provided to enhance business. This service allows customers to contact your business for free.


                            </p>

                            <p className="text-gray-600 text-lg leading-relaxed mt-3 max-w-2xl">
                                A toll free number is a telephone number that does not cost the person making the call. The recipient of the call usually a business or customer care pays for the call received.it is beneficial for long distance call as customers can reach to a business that are not in their local area or nearby.


                            </p>


                            {/* <div className="mt-5">
        <h3 className="font-bold text-xl text-gray-900 mb-3">
            We Provide:
        </h3>

        <ul className="grid sm:grid-cols-2 gap-3 font-medium leading-relaxed text-gray-500">
            <li>✓ Premium 1800 Numbers</li>
            <li>✓ Flexible Plans</li>
            <li>✓ Quick Setup</li>
            <li>✓ HD Call Quality</li>
            <li>✓ Dedicated Support</li>
            <li>✓ Call Tracking</li>
            <li>✓ Multi-Level IVR Systems</li>
            <li>✓ Real-Time Call Routing</li>
        </ul>
    </div>

    <p className="text-gray-500 text-lg leading-relaxed mt-5">
       At bulk SMS shop we provide you intelligent network with easy to remember series to the enterprises.
       You can use our Toll free number service to enhance your customers free number service to enhance your customer service by always staying in touch with them. It helps businesses to maximize the call volume, drive better sales and improve retention rate.
    </p>

    <p className="text-gray-500 text-lg leading-relaxed mt-3">
      Toll Free Number are numbers start from 1800-0000-000 , this number is being used as same for all India and no prefix is required, this number is a complete office automation tool , as this number is cost free for those who are dialing this, this number is having an option of call forwarding to multiple operators in real times, as this number is integrated with pri-lines which are high bandwidth lines, toll free number as is free of cost so the queries are high so as the response comes on sales, this toll free solution is best for all type of businesses, as we see these numbers are majorly used for real estate companies / marketing agencies / shopping portals / placement agencies etc who are looking for high number of responses per day. We provide best solutions with best price for your requirements, for more info call us now.
    </p> */}


                        </motion.div>

                        {/* RIGHT */}
                        <motion.div
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                            className="relative"
                        >

                            <div className="relative bg-white border border-gray-200 rounded-[40px] p-10 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

                                <div className="absolute top-0 right-0 w-60 h-60 bg-cyan-200/40 rounded-full blur-3xl"></div>

                                <div className="relative z-10 space-y-6">

                                    {services.map((item, index) => (
                                        <motion.div
                                            key={index}
                                            whileHover={{ scale: 1.03 }}
                                            className={`flex items-center gap-4 rounded-2xl p-5 border ${item.color.split(" ")[3]} ${item.color.split(" ")[4]}`}
                                        >

                                            <div
                                                className={`w-14 h-14 rounded-2xl ${item.color
                                                    .split(" ")
                                                    .slice(0, 3)
                                                    .join(" ")} flex items-center justify-center text-white shadow-lg`}
                                            >
                                                {item.icon}
                                            </div>

                                            <div>
                                                <h4 className="text-gray-900 font-bold text-lg">
                                                    {item.title}
                                                </h4>

                                                <p className="text-gray-500 text-sm">
                                                    {item.desc}
                                                </p>
                                            </div>

                                        </motion.div>
                                    ))}

                                </div>

                            </div>

                        </motion.div>

                    </div>

                </div>

            </section>



            {/* ABOUT CONTENT */}
            <section className="py-24 bg-white">

                <div className="max-w-7xl mx-auto px-4 md:px-0 ">

                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >

                            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-5 py-2 rounded-full text-blue-700 text-sm font-semibold mb-6">
                                <Sparkles size={18} />
                                Why Choose Us
                            </div>

                            <h2 className="text-4xl lg:text-6xl font-black text-gray-900 leading-tight">
                                Advanced Voice
                                <span className="block text-blue-600">
                                    Communication Solutions
                                </span>
                            </h2>

                            <p className="text-gray-600 text-lg leading-relaxed mt-8">
                                Our cloud-based Toll Free Number services help businesses
                                provide better customer support, improve trust and manage
                                communication professionally.
                            </p>

                            <div className="space-y-5 mt-10">

                                {benefits.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index*0.1 }}
                                        viewport={{ once: true }}
                                        className="flex items-center gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100"
                                    >

                                        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white">
                                            <CheckCircle2 size={20} />
                                        </div>

                                        <span className="text-gray-800 font-semibold">
                                            {item}
                                        </span>

                                    </motion.div>
                                ))}

                            </div>

                        </motion.div>

                        {/* RIGHT */}
                        <div className="grid gap-6">

                            {features.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index*0.15 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -6 }}
                                    className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-lg"
                                >

                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center mb-6 shadow-lg">
                                        {item.icon}
                                    </div>

                                    <h3 className="text-2xl font-black text-gray-900 mb-4">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed">
                                        {item.desc}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                    </div>

                </div>

            </section>


            {/* TOLL FREE DETAILS */}
            <section className="pb-10 bg-gradient-to-b from-white to-cyan-50">
                <div className="max-w-7xl mx-auto px-4 md:px-0">

                    <div className="text-center mb-8">
                        <span className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold">
                            <Sparkles size={18} />
                            Toll Free Services
                        </span>

                        <h2 className="mt-6 text-4xl lg:text-5xl font-black text-gray-900">
                            1800
                            <span className="text-blue-600">  Toll Free Numbers</span>
                        </h2>

                        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
                            Enhance customer communication with intelligent toll free
                            solutions designed for businesses of all sizes.
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-1 gap-12 items-start">

                        {/* LEFT */}
                        <div>

                            <h3 className="text-2xl font-black text-gray-900 mb-6">
                                We Provide
                            </h3>

                            <div className="grid sm:grid-cols-3 gap-4">

                                {[
                                    "Flexible plans",
                                    "Quick setups",
                                    "Call quality",
                                    "Support",
                                    "Tracking",
                                    "Multi level IVR systems",
                                    "Real time routing.",
                                ].map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3 bg-white border border-gray-200 rounded-2xl p-4 shadow-sm"
                                    >
                                        <CheckCircle2
                                            size={20}
                                            className="text-green-500"
                                        />

                                        <span className="font-medium text-gray-700">
                                            {item}
                                        </span>
                                    </div>
                                ))}

                            </div>

                        </div>




                    </div>

                    {/* BOTTOM CONTENT */}
                    <div className="mt-8 bg-white rounded-[32px] border border-gray-200 p-8 lg:p-12 shadow-lg">



                        <p className="text-gray-600 leading-8 mb-6">
                            At bulk SMS shop we provide you intelligent network with easy to remember series to the enterprises.


                        </p>

                        <p className="text-gray-600 leading-8 mb-6">
                            Our Toll-Free Number service helps businesses strengthen customer support by ensuring seamless and cost-free communication for their customers. It enables organizations to handle higher call volumes efficiently, increase sales opportunities, enhance customer satisfaction, and improve customer retention.

                        </p>

                        <p className="text-gray-600 leading-8">
                            Toll Free Number are numbers start from 1800, this number is being used as same for all India and no prefix is required, this number is a complete office automation tool , as this number is cost free for those who are dialing this, this number is having an option of call forwarding to multiple operators in real times, as this number is integrated with pri-lines which are high bandwidth lines, toll free number as is free of cost so the queries are high so as the response comes on sales, this toll free solution is best for all type of businesses, as we see these numbers are majorly used for real estate companies / marketing agencies / shopping portals / placement agencies etc who are looking for high number of responses per day. We provide best solutions with best price for your requirements, for more info call us now.
                        </p>

                    </div>

                </div>
            </section>


        </PageLayout>
    );
}

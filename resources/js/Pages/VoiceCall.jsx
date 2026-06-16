import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import { Link } from "@inertiajs/react";
import CountUp from "react-countup";

import {
    PhoneCall,
    Mic,
    ShieldCheck,
    Clock3,
    Users,
    PhoneForwarded,
    Radio,
    CheckCircle2,
    ArrowRight,
    Sparkles,
    Zap,
    BarChart3,
    Headphones,
} from "lucide-react";

const services = [
    {
        icon: <PhoneCall size={28} />,
        title: "Bulk Voice Calls",
        desc: "Send bulk voice calls instantly to customers across India with fast and reliable cloud calling infrastructure.",
        color:
            "from-cyan-500 to-blue-600 bg-gradient-to-r border-cyan-100 bg-cyan-50",
    },

    {
        icon: <Mic size={28} />,
        title: "IVR Voice Solutions",
        desc: "Advanced IVR solutions for customer support, automated responses and interactive voice communication.",
        color:
            "from-green-500 to-emerald-600 bg-gradient-to-r border-green-100 bg-green-50",
    },

    {
        icon: <Radio size={28} />,
        title: "Voice Broadcasting",
        desc: "Run promotional, transactional and campaign based voice broadcasting with smart targeting features.",
        color:
            "from-pink-500 to-purple-600 bg-gradient-to-r border-pink-100 bg-pink-50",
    },
];

const features = [
    {
        icon: <PhoneForwarded size={30} />,
        title: "Cloud Based Calling",
        desc: "Secure cloud voice communication platform designed for enterprises, startups and growing businesses.",
    },

    {
        icon: <ShieldCheck size={30} />,
        title: "Secure Voice Platform",
        desc: "Enterprise-grade infrastructure with reliable and secure voice communication technology.",
    },

    {
        icon: <BarChart3 size={30} />,
        title: "Real-Time Analytics",
        desc: "Monitor call delivery, campaign performance and engagement reports with live analytics.",
    },
];

const stats = [

    {
        icon: <PhoneCall size={30} />,
        number: 100,
        suffix: "M+",
        label: "Voice Calls Delivered",
        color: "text-blue-500",
        border: "border-blue-100",
    },

    {
        icon: <Users size={30} />,
        number: 190,
        suffix: "+",
        label: "Network Coverage",
        color: "text-cyan-500",
        border: "border-cyan-100",
    },

    {
        icon: <Zap size={30} />,
        number: 99,
        suffix: "%",
        label: "Call Delivery Rate",
        color: "text-yellow-500",
        border: "border-yellow-100",
    },

    {
        icon: <Clock3 size={30} />,
        number: 24,
        suffix: "/7",
        label: "Customer Support",
        color: "text-green-500",
        border: "border-green-100",
    },
];

// const benefits=[
//     "Bulk Voice Broadcasting",
//     "Interactive IVR Solutions",
//     "Cloud Based Voice Calls",
//     "Promotional Voice Campaigns",
//     "Real-Time Voice Reports",
//     "24x7 Technical Support",
// ];

const benefits = [
    {
        title: "Auto Dialer",
        desc: "Automatically dials numbers from the uploaded campaign list."
    },
    {
        title: "Promotional Voice",
        desc: "Send promotional voice campaigns to targeted customers."
    },
    {
        title: "Transactional Voice",
        desc: "Deliver important transactional voice notifications."
    },
    {
        title: "Free Setup",
        desc: "No setup charges, pay only for the service usage."
    },
    {
        title: "Auto Redial",
        desc: "Automatically retries calls that were not answered."
    },
    {
        title: "Scheduling",
        desc: "Schedule voice campaigns for any date and time."
    },
    {
        title: "SMS Validity",
        desc: "Flexible validity options for campaigns."
    },
    {
        title: "Reports",
        desc: "Detailed delivery and call reports in real time."
    },
];
export default function VoiceCall() {
    return (
        <PageLayout title="Voice Call">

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

                    {/* GRID */}
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:70px_70px]"></div>

                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                        >

                            <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">
                                <Sparkles size={18} />
                                Cloud Voice Communication
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">
                                Powerful
                                <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                                    Voice Call
                                </span>
                                Services
                            </h1>

                            <p className="text-gray-600 text-lg leading-relaxed mt-8 max-w-2xl">
                                Our Voice Call solutions help businesses deliver automated
                                voice communication, promotional campaigns, customer alerts,
                                OTP calls and IVR based interaction using advanced cloud
                                telephony infrastructure.
                            </p>

                            <p className="text-gray-500 text-lg leading-relaxed mt-5">
                                Improve customer engagement with scalable and secure voice
                                broadcasting technology designed for enterprises, startups
                                and growing businesses.
                            </p>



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
                                                className={`w-20 h-14 rounded-2xl ${item.color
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

            {/* STATS */}
            {/* <section className="py-20 bg-gray-50">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

                        {stats.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index*0.1 }}
                                viewport={{ once: true }}
                                whileHover={{ y: -8 }}
                                className={`bg-white border ${item.border} rounded-3xl p-8 text-center shadow-lg`}
                            >

                                <motion.div
                                    animate={{
                                        y: [0, -5, 0],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                    }}
                                    className={`${item.color} flex justify-center mb-4`}
                                >
                                    {item.icon}
                                </motion.div>

                                <h3 className="text-4xl font-black text-gray-900">

                                    <CountUp
                                        end={item.number}
                                        duration={3}
                                        enableScrollSpy
                                        scrollSpyOnce
                                    />

                                    {item.suffix}

                                </h3>

                                <p className="text-gray-500 mt-2">
                                    {item.label}
                                </p>

                            </motion.div>
                        ))}

                    </div>

                </div>

            </section> */}

            {/* ABOUT */}
            <section className="py-24 bg-white">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-5 py-2 rounded-full text-blue-700 text-sm font-semibold mb-6">
                        <Sparkles size={18} />
                        Why Choose Us
                    </div>

                    <h2 className="text-4xl md:text-[55px] font-black text-gray-900 leading-tight">
                        Intelligent Voice <span className="text-blue-600">
                            Communication Platform
                        </span>
                    </h2>

                    <p className="text-gray-600 text-lg leading-relaxed mt-3">
                        Voice Calls are also known as Outbound Dialing (OBD), these are the system made dialing process. This system automatically dials call to a list of mobile users provided by the user. OBD transmited the pre-recorded audio messages in automated manner using telephony based voice calls. One can even transmit the voice in different languages using prerecorded audio message. OBD Campaign can be managed with a redialer facity for the one who is not picking up the call, one can even shedule the voice as per date and time.

                    </p>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, x: -40 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                            viewport={{ once: true }}
                        >





                            <div className="space-y-5 mt-10">

                                {benefits.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100"
                                    >

                                        <div className="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white">
                                            <CheckCircle2 size={20} />
                                        </div>

                                        <div>
                                            <h4 className="text-gray-800 font-semibold">
                                                {item.title}
                                            </h4>

                                            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                                                {item.desc}
                                            </p>
                                        </div>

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
                                    transition={{ delay: index * 0.15 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -6 }}
                                    className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-lg h-fit flex flex-col"
                                >

                                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center mb-6 shadow-lg">
                                        {item.icon}
                                    </div>

                                    <h3 className="text-2xl font-black text-gray-900 mb-4">
                                        {item.title}
                                    </h3>

                                    <p className="text-gray-600 leading-relaxed flex-1">
                                        {item.desc}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                    </div>

                </div>

            </section>



        </PageLayout>
    );
}

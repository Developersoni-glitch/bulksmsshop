import { useState } from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";

import {
    Globe2,
    Send,
    ShieldCheck,
    BellRing,
    BarChart3,
    CheckCircle2,
    ArrowRight,
    Smartphone,
    Zap,
    Users,
    Clock3,
    Sparkles,
    Target,
    Rocket,
    Briefcase
} from "lucide-react";
import CountUp from "react-countup";

import { Link } from "@inertiajs/react";

export default function About() {
    const [selectedImage, setSelectedImage] = useState(null);

    const services = [
        {
            icon: <Globe2 size={28} />,
            title: "Global Communication Network",
            desc: "Reach customers across the world with reliable and scalable messaging services.",
            color: "from-cyan-500 to-blue-600 bg-gradient-to-r border-cyan-100 bg-cyan-50",
        },

        {
            icon: <ShieldCheck size={28} />,
            title: "Secure Messaging Platform",
            desc: "Enterprise-grade infrastructure designed for safe and uninterrupted communication.",
            color: "from-green-500 to-emerald-600 bg-gradient-to-r border-green-100 bg-green-50",
        },

        {
            icon: <BellRing size={28} />,
            title: "24/7 Dedicated Support",
            desc: "Our support team is always available to assist clients and ensure smooth operations.",
            color: "from-pink-500 to-purple-600 bg-gradient-to-r border-pink-100 bg-pink-50",
        },
    ];

    const features = [
        {
            icon: <Globe2 size={30} />,
            title: "Complete Messaging Solutions",
            desc: "From Bulk SMS and OTP services to WhatsApp API, Voice Calls and Virtual Numbers, we offer comprehensive communication solutions.",
        },

        {
            icon: <ShieldCheck size={30} />,
            title: "Trusted Industry Experience",
            desc: "With years of expertise in the communication industry, we help businesses improve customer engagement and operational efficiency.",
        },

        {
            icon: <BarChart3 size={30} />,
            title: "Growth-Focused Technology",
            desc: "Our platform is built to help organizations increase reach, generate leads and strengthen customer relationships.",
        },
    ];


    const startDate = new Date("2009-12-23");
    const today = new Date();

    let yearsExperience = today.getFullYear() - startDate.getFullYear();

    const monthDiff = today.getMonth() - startDate.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < startDate.getDate())
    ) {
        yearsExperience--;
    }


    const stats = [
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
            number: 100,
            suffix: "M+",
            label: "Messages Delivered",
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
        {
            icon: <Briefcase size={30} />,
            number: yearsExperience,
            label: "Years Experience",
            suffix: "+",
            color: "text-blue-500",
            border: "border-blue-100",
        }
    ];

    const benefits = [
        {
            name: "PROMOTIONAL SMS",
            link: "/promotional-sms",
        },
        {
            name: "TRANSACTIONAL SMS",
            link: "/transactional-sms",
        },
        {
            name: "VOICE CALLS",
            link: "/voice-call",
        },
        {
            name: "VIRTUAL MOBILE NUMBER",
            link: "/virtual-number",
        },
        {
            name: "TOLL FREE NUMBER",
            link: "/toll-free-number",
        },

    ];



    return (
        <PageLayout>
            {/* HERO SECTION */}
            <section className="relative overflow-hidden bg-white py-24 ">
                {/* BG */}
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
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">
                                <Sparkles size={18} />
                                About Bulk SMS Shop
                            </div>

                            <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
                                About
                                <span className="pb-2 block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                                    Bulk SMS Shop
                                </span>
                            </h1>

                            <p className="text-gray-600 text-lg leading-relaxed mt-8 max-w-2xl">
                                Connection and Relation is the key to customer
                                acquisition. Want to build a network but worried
                                about budget constraints? Bulk SMS Shop offers
                                you affordable solutions to get your brand
                                noticed and maintain relations with your
                                customers.
                            </p>

                            <p className="text-gray-500 text-lg leading-relaxed mt-5">
                                Digital times call for digital solutions. Hence,
                                we step in to provide your business with the
                                necessary digital solutions that will help your
                                business gain the desired recognition. Our team
                                of dedicated staff offers flexible solutions to
                                suit all your needs and demands. With the vision
                                to offer utmost customer satisfaction, the team
                                works 24*7 highlighting the details a customer
                                might miss.
                            </p>

                            <p className="text-gray-500 text-lg leading-relaxed mt-5">
                                Our marketing solutions have enabled our clients
                                to acquire new customers. Transparency and
                                adherence to government policy makes us stand
                                apart. Since 2009 we have delighted many clients
                                with our innovative approach and up to date
                                messaging solutions. We aim at making every
                                business grow and flourish irrespective of its
                                size and tenure. We provide our clients with
                                both traditional and modern messaging options to
                                reach all the clients regardless of the bars. We
                                will help you in reaching new horizons for your
                                business.
                            </p>

                            <div className="flex flex-wrap gap-4 mt-10">
                                <Link
                                    href="/contact-us"
                                    className="group bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300 shadow-2xl flex items-center gap-2"
                                >
                                    Contact Us
                                    <ArrowRight
                                        size={18}
                                        className="group-hover:translate-x-1 transition-all duration-300"
                                    />
                                </Link>

                                {/* <Link
                                    href="/pricing"
                                    className="border border-gray-300 text-gray-800 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-all duration-300"
                                >
                                   Explore Services
                                </Link> */}
                            </div>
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
                                                    .join(
                                                        " ",
                                                    )} flex items-center justify-center text-white shadow-lg`}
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
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((item, i) => (
                        <motion.div
                            key={i}
                            whileHover={{ y: -8 }}
                            className={`bg-white border ${item.border} rounded-3xl p-8 text-center`}
                        >
                            <div
                                className={`flex justify-center mb-4 ${item.color}`}
                            >
                                {item.icon}
                            </div>

                            <h3 className="text-4xl font-black">
                                <CountUp
                                    end={item.number}
                                    duration={2.5}
                                    suffix={item.suffix}
                                />
                            </h3>

                            <p className="text-gray-500 mt-2">{item.label}</p>
                        </motion.div>
                    ))}
                </div>
            </section>


            {/* =========================
                OUR MISSION & VISION
            ========================= */}

            <section className="py-20 bg-gradient-to-b from-white to-slate-50">
                <div className="container mx-auto px-4">
                    {/* Section Heading */}
                    <div className="text-center mb-16">
                        <span className="inline-block px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold text-sm uppercase tracking-wider">
                            Mission & Vision
                        </span>

                        <h2 className="text-4xl lg:text-5xl font-black text-gray-900 mt-5">
                            Our Purpose & Future Goals
                        </h2>

                        <p className="text-gray-600 text-lg max-w-3xl mx-auto mt-5">
                            We are committed to helping businesses communicate
                            more effectively, connect with customers instantly,
                            and grow through innovative messaging and digital
                            marketing solutions.
                        </p>
                    </div>

                    {/* Cards */}
                    <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
                        {/* Mission Card */}
                        <div className="group bg-white rounded-3xl p-10 border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg mb-8 transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                                <Target size={38} strokeWidth={2.5} />
                            </div>

                            <h3 className="text-3xl font-black text-gray-900 mb-5">
                                Our Mission
                            </h3>

                            <p className="text-gray-600 leading-8 text-[17px]">
                                Our mission is to deliver our bulk sms and other services to as many corporate and individuals in our country with the strong service backend. Our eye is not in becoming No.1 in the industry but to manage and serve with our best to all of our users which are currently taking services from us. Our practice is to follow all of our accounts by taking regular feedback about the satisfaction of our service. Even after having the strong backend we have the clause of money refund in case of any user is facing any problem due to any downtime from our end. Our team is really working hard to achieve our mission with all of your support.
                            </p>
                        </div>

                        {/* Vision Card */}
                        <div className="group bg-white rounded-3xl p-10 border border-slate-100 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg mb-8 transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6">
                                <Rocket size={38} strokeWidth={2.5} />
                            </div>

                            <h3 className="text-3xl font-black text-gray-900 mb-5">
                                Our Vision
                            </h3>

                            <p className="mb-3 text-gray-600 leading-8 text-[17px]">
                                Our Group of Companies are having a single vision in the industry to "Deliver the Best Of Our Services" which always helps in a regular growth in business.
                            </p>

                            <ul className="space-y-4 text-gray-600 text-[17px]">
                                <li className="flex gap-3">
                                    <span className="mt-2 h-3 w-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shrink-0"></span>
                                    <span>We've been supporting WordPress since the beginning.</span>
                                </li>

                                <li className="flex gap-3">
                                    <span className="mt-2 h-3 w-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shrink-0"></span>
                                    <span>Perfect for large sites or agencies managing multiple clients.</span>
                                </li>

                                <li className="flex gap-3">
                                    <span className="mt-2 h-3 w-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shrink-0"></span>
                                    <span>Our easy-to-use control panel and API let you spend.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* ABOUT CONTENT */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                                Powerful Global
                                <span className="block text-blue-600">
                                    Messaging Platform
                                </span>
                            </h2>

                            <p className="text-gray-600 text-lg leading-relaxed mt-8">
                                Send international SMS campaigns, transactional
                                alerts, OTPs and customer notifications with
                                enterprise-grade performance and worldwide
                                connectivity.
                            </p>

                            <div className="space-y-5 mt-10">
                                {benefits.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                        viewport={{ once: true }}
                                        whileHover={{
                                            x: 8,
                                            y: -2,
                                        }}
                                    >
                                        <Link
                                            href={item.link}
                                            className="group flex items-center gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100
            hover:bg-white hover:border-cyan-200
            hover:shadow-[0_10px_30px_rgba(6,182,212,0.15)]
            transition-all duration-300"
                                        >
                                            {/* Icon */}
                                            <div
                                                className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600
                flex items-center justify-center text-white
                group-hover:scale-110 group-hover:rotate-6
                transition-all duration-300"
                                            >
                                                <CheckCircle2 size={20} />
                                            </div>

                                            {/* Text */}
                                            <span
                                                className="text-gray-800 font-semibold
                group-hover:text-blue-600
                transition-colors duration-300"
                                            >
                                                {item.name}
                                            </span>

                                            {/* Arrow */}
                                            <ArrowRight
                                                size={18}
                                                className="ml-auto text-gray-400
                group-hover:text-blue-600
                group-hover:translate-x-1
                transition-all duration-300"
                                            />
                                        </Link>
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

            {/* CERTIFICATIONS SECTION */}
            <section className="py-20 bg-gray-50" id="certificate">
                <div className="max-w-7xl mx-auto px-4">

                    {/* TITLE */}
                    <div className="text-center mb-16">
                        <p className="uppercase tracking-[0.3em] text-sm text-slate-500">
                            Our Certifications
                        </p>

                        <h2 className="mt-4 text-4xl md:text-5xl font-black">
                            Certified Excellence. Trusted Care.
                        </h2>
                    </div>

                    {/* GRID */}
                    <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
                        {[
                            "/assets/img/certificate/1.jpg",
                            "/assets/img/certificate/2.jpg",
                            "/assets/img/certificate/cerfi1.jpg",
                        ].map((src, i) => (
                            <div
                                key={i}
                                onClick={() => {
                                    console.log("clicked");
                                    setSelectedImage(src);
                                }}
                                className="flex items-center min-h-[500px] justify-center rounded-3xl hover:scale-105 transition-transform duration-300 cursor-pointer border border-slate-200 bg-white p-6 shadow-sm"
                            >
                                <img
                                    src={src}
                                    alt="Certification"
                                    className="w-auto object-cover min-h-[500px] object-center"
                                />
                            </div>
                        ))}
                    </div>

                    {/* POPUP */}
                    {selectedImage && (
                        <div
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
                            onClick={() => setSelectedImage(null)}
                        >
                            <div className="relative max-w-4xl w-full p-4">
                                <img
                                    src={selectedImage}
                                    alt="Certificate Preview"
                                    className="w-full max-h-[90vh] object-contain rounded-lg shadow-lg"
                                />

                                <button
                                    onClick={() => setSelectedImage(null)}
                                    className="absolute top-2 right-2 bg-white text-black px-3 py-1 rounded-full shadow"
                                >
                                    ✕
                                </button>
                            </div>
                        </div>
                    )}

                </div>
            </section>



        </PageLayout>
    );
}

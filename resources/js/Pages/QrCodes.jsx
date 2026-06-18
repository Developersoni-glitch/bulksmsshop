import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";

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
    RefreshCw,
    ClipboardList,
    User,
    Calendar,
    Link,
    QrCode,



} from "lucide-react";



export default function QrCodes() {

    const services=[
        {
            icon: <QrCode size={28} />,
            title: "Dynamic QR Codes",
            desc: "Create editable QR codes for websites, products and campaigns.",
            color:
                "from-cyan-500 to-blue-600 bg-gradient-to-r border-cyan-100 bg-cyan-50",
        },

        {
            icon: <Smartphone size={28} />,
            title: "Mobile Optimized",
            desc: "Fast scanning experience across all Android and iOS devices.",
            color:
                "from-green-500 to-emerald-600 bg-gradient-to-r border-green-100 bg-green-50",
        },

        {
            icon: <BarChart3 size={28} />,
            title: "Analytics Tracking",
            desc: "Monitor scans, locations and customer engagement in real time.",
            color:
                "from-pink-500 to-purple-600 bg-gradient-to-r border-pink-100 bg-pink-50",
        },
    ];
    const features=[
        {
            icon: <QrCode size={24} />,
            title: "Custom QR Codes",
            desc: "Generate professional QR codes for products, websites and marketing campaigns."
        },

        {
            icon: <Smartphone size={24} />,
            title: "Instant Scanning",
            desc: "Allow users to access information instantly using any smartphone camera."
        },

        {
            icon: <Globe2 size={24} />,
            title: "Website Redirection",
            desc: "Direct customers to websites, landing pages and online stores with one scan."
        },

        {
            icon: <Users size={24} />,
            title: "Customer Engagement",
            desc: "Increase customer interaction through digital and contactless experiences."
        },

        {
            icon: <ShieldCheck size={24} />,
            title: "Secure Access",
            desc: "Provide safe and reliable access to important business information."
        },

        {
            icon: <BarChart3 size={24} />,
            title: "Scan Analytics",
            desc: "Track scan counts, locations and campaign performance."
        },

        {
            icon: <Link size={24} />,
            title: "Multiple Link Support",
            desc: "Connect users to websites, WhatsApp, social media and payment pages."
        },

        {
            icon: <Zap size={24} />,
            title: "Fast Deployment",
            desc: "Create and publish QR codes instantly for any business requirement."
        },

        {
            icon: <Globe2 size={24} />,
            title: "Global Accessibility",
            desc: "Customers can access information from anywhere in the world."
        },

        {
            icon: <RefreshCw size={24} />,
            title: "Dynamic Updates",
            desc: "Update destination URLs without changing the printed QR code."
        },

        {
            icon: <ClipboardList size={24} />,
            title: "Campaign Management",
            desc: "Manage multiple QR campaigns from a centralized dashboard."
        },

        {
            icon: <Sparkles size={24} />,
            title: "Brand Promotion",
            desc: "Improve brand visibility through customized and trackable QR solutions."
        }
    ];

    const stats=[
        {
            icon: <QrCode size={30} />,
            number: 100,
            suffix: "M+",
            label: "QR Codes Generated",
            color: "text-cyan-500",
            border: "border-cyan-100",
        },

        {
            icon: <Users size={30} />,
            number: 1,
            suffix: "M+",
            label: "Users Reached",
            color: "text-blue-500",
            border: "border-blue-100",
        },

        {
            icon: <BarChart3 size={30} />,
            number: 99,
            suffix: "%",
            label: "Scan Accuracy",
            color: "text-green-500",
            border: "border-green-100",
        },

        {
            icon: <Zap size={30} />,
            number: 24,
            suffix: "/7",
            label: "Availability",
            color: "text-yellow-500",
            border: "border-yellow-100",
        },
    ];

    const benefits=[
        "Dynamic QR Codes",
        "Website QR Codes",
        "WhatsApp QR Codes",
        "Payment QR Codes",
        "Business Card QR Codes",
        "Real-Time Scan Analytics",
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

                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* LEFT */}
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                        >

                            <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">
                                <Sparkles size={18} />
                                QR Codes
                            </div>

                            <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">
                                QR Codes For <br />
                                <span className="leading-tight leading-[1.4] block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                                    Every Business
                                </span>
                            </h1>

                            <p className="text-gray-600 text-lg leading-relaxed mt-1 max-w-2xl text-justify hyphens-auto">
                                QR Code service bridges the real world with the digital world. It is potentially paperless which simplifies the process and reduces costs. QR codes for promotions & marketing
                                QR Code your business card with basic information and let the customers know you.
                                We generate QR Codes with your business logo. No limit to the number of QR Codes you can generate.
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

            {/* STATS */}
            {/* <section className="py-20 bg-gray-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            {stats.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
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
                    decimals={item.number % 1 !== 0 ? 1 : 0}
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

            {/* Features */}
            <section className="py-24 bg-gray-50">

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center">

                        <h2 className="text-4xl lg:text-6xl font-black text-gray-900">

                            Features Of <span className="text-blue-600">
                                QR Codes
                            </span>

                        </h2>

                        <p className="text-gray-600 mt-3 max-w-8xl text-sm md:text-base mx-auto leading-relaxed">
                            Dynamic QR codes, website redirection, WhatsApp integration, payment links, business card QR codes, real-time scan analytics and more. Our QR code solutions are designed to enhance customer engagement, streamline marketing campaigns and provide valuable insights for businesses of all sizes.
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

                                <p className="text-gray-600 mt-4 leading-relaxed">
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

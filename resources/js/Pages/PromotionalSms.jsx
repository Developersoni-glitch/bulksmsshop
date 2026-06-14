import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import {
    ArrowRight,
    CheckCircle2,
    Megaphone,
    ShieldCheck,
    BarChart3,
    Smartphone,
    Zap,
    Send,
    Globe2,
    Sparkles,
    MessageSquare,
    BadgeCheck,
    PieChart,
    ChartArea,
    MessageSquareCode,
    XLineTop,
    PhoneCall,
    AirplayIcon,
    MessageCircle,
    User,
    Calendar,
    DollarSign,
    Bolt,
    Clock,
    LogsIcon,
} from "lucide-react";

const Promotional=[
    //   {
    //     icon: <PieChart size={30} />,
    //     title: "FREE SETUP",
    //     desc: "Send bulk promotional SMS campaigns instantly and promote offers, products, discounts, and services directly to customers.",
    //     color: "from-cyan-500 to-blue-600",
    //   },

    {
        icon: <ChartArea size={30} />,
        title: "Custom Sender IDs",
        desc: "One can use numberic Sender-id's Like AX-40001 OR can use character sender id's like HP-BLKSMS",
        color: "from-green-500 to-emerald-600",
    },

    {
        icon: <BarChart3 size={30} />,
        title: "Real-Time Analytics",
        desc: "Track delivery reports, customer engagement, campaign analytics, and SMS performance instantly.",
        color: "from-pink-500 to-purple-600",
    },


    {
        icon: <AirplayIcon size={30} />,
        title: "Multi-Gateway Routing",
        desc: "Our tech team uses multiple gateways to delivery smses so as to maintain the que's and to reduce the delivery time frame.",
        color: "from-pink-500 to-purple-600",
    },

    {
        icon: <MessageCircle size={30} />,
        title: "365-Day SMS Validity",
        desc: "Happy to say that we offer 365 days validity to our customers, now you can consume these sms upto your wish, we will not credit back any sms from your account.",
        color: "from-green-500 to-emerald-600",
    },


];


const stats=[
    {
        number: 100,
        suffix: "M+",
        label: "SMS Delivered",
    },

    {
        number: 99,
        suffix: "%",
        label: "Delivery Success",
    },

    {
        number: 2,
        suffix: "K+",
        label: <>Happy<br />Clients</>,
    },

    {
        number: 24,
        suffix: "/7",
        label: "Customer Support",
    },
];

const features=[
    {
        icon: <LogsIcon size={30} />,
        title: "Multiple Login Options",
        desc: "Access your SMS panel through the website portal"
    },


    {
        icon: <Calendar size={30} />,
        title: "SMS Scheduling",
        desc: "Schedule campaigns in advance for hassle-free delivery."
    },
    {
        icon: <User size={30} />,
        title: "Personalized Messaging",
        desc: "Send SMS using recipient names from your Excel database."
    },
    {
        icon: <DollarSign size={30} />,
        title: "Cost Efficient",
        desc: "Automatic duplicate removal helps reduce messaging costs."
    },
    {
        icon: <Bolt size={30} />,
        title: "Developer API Access",
        desc: "Integrate bulk SMS services into software and applications."
    },
    {
        icon: <Clock size={30} />,
        title: "TRAI Compliant Delivery",
        desc: "Promotional SMS delivery from 10:00 AM to 8:00 PM as per TRAI guidelines."
    }
];

const PromotionalSms=() => {
    return (
        <PageLayout title="Promotional SMS">

            <div className="bg-white overflow-hidden">

                {/* HERO SECTION */}
                <section className="relative overflow-hidden bg-white py-24 lg:py-32">

                    {/* BACKGROUND */}
                    <div className="absolute inset-0 overflow-hidden">

                        {/* BLUR CIRCLES */}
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
                            className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-200/40 rounded-full blur-[120px]"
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
                            className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[120px]"
                        />

                        {/* GRID */}
                        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

                        {/* WAVE */}
                        <motion.div
                            animate={{
                                x: [0, 80, 0],
                            }}
                            transition={{
                                duration: 5,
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
                                    d="M0,224L80,218.7C160,213,320,203,480,186.7C640,171,800,149,960,154.7C1120,160,1280,192,1360,208L1440,224L1440,320L0,320Z"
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

                                    High-Speed SMS Gateway

                                </div>

                                <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">
                                    <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                                        Promotional Bulk SMS
                                    </span>

                                </h1>

                                <p className="text-gray-600 text-lg leading-relaxed mt-8 max-w-2xl">

                                    Promotional SMS are sent for the sole purpose of promoting your business services and products it can be sent on bulk basis to attract thousands of customers at 1 push for creating brand value and skyrocket your sales now.

                                </p>

                                <p className="text-gray-500 text-lg leading-relaxed mt-5">

                                    We offer promotional SMS at competitive price and guaranteed delivery promotional SMS provides you with best conversion rate 100% reliability DND numbers are automatically filtered multiple languages option real time reporting automatically.
                                </p>


                                {/* STATS */}
                                {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">

                  {stats.map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{
                        y: -8,
                      }}
                      className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xl"
                    >

                      <h3 className="text-3xl font-black text-gray-900">

                        <CountUp
                          end={item.number}
                          duration={3}

                        />

                        {item.suffix}

                      </h3>

                      <p className="text-gray-500 text-sm mt-2">
                        {item.label}
                      </p>

                    </motion.div>
                  ))}

                </div> */}

                            </motion.div>

                            {/* RIGHT */}
                            <motion.div
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.7 }}
                                className="relative"
                            >

                                <div className="relative bg-white border border-gray-200 rounded-[40px] p-8 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

                                    <div className="absolute top-0 right-0 w-60 h-60 bg-cyan-200/40 rounded-full blur-3xl"></div>

                                    <img
                                        src="https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop"
                                        alt=""
                                        className="w-full h-[520px] object-cover rounded-[30px]"
                                    />

                                    {/* FLOAT CARD */}
                                    <motion.div
                                        animate={{
                                            y: [0, -12, 0],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                        }}
                                        className="absolute bottom-10 -right-2 bg-white rounded-3xl shadow-2xl p-5 flex items-center gap-4 border border-gray-100"
                                    >

                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg">

                                            <Send size={24} />

                                        </div>

                                        <div>

                                            <p className="text-gray-900 font-black text-lg">
                                                SMS Delivered
                                            </p>

                                            <span className="text-blue-600 font-semibold">
                                                1.2M Campaign Reach
                                            </span>

                                        </div>

                                    </motion.div>

                                </div>

                            </motion.div>

                        </div>

                    </div>

                </section>

                {/* Promotional */}
                <section className="py-24 bg-gray-50">

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center max-w-3xl mx-auto">


                            <h2 className=" text-4xl lg:text-5xl font-black leading-tight  bg-gradient-to-r from-blue-600 via-sky-700 to-cyan-600 bg-clip-text text-transparent">
                                Promotional Message Route <br />
                                With Priority Delivery
                            </h2>

                            <p className="text-gray-600 mt-3 max-w-8xl text-sm md:text-base mx-auto leading-relaxed">
                                Our SMS Panel is fully featured to meet users' requirements. You can send
                                promotional SMS messages from 10:00 AM to 8:00 PM (As per TRAI guidelines)
                                to any Indian mobile number. The web panel is designed to be simple and
                                easy to use, allowing you to manage campaigns efficiently. All information
                                related to Sender IDs, Bulk Uploads, Group Management, CSV Uploads, and
                                other important features is available in the Important Information section.
                            </p>

                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

                            {Promotional.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{
                                        opacity: 0,
                                        y: 50,
                                    }}
                                    whileInView={{
                                        opacity: 1,
                                        y: 0,
                                    }}
                                    transition={{
                                        duration: 0.6,
                                        delay: index*0.1,
                                    }}
                                    viewport={{ once: true }}
                                    whileHover={{
                                        y: -10,
                                    }}
                                    className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-lg relative overflow-hidden"
                                >

                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 opacity-60" />

                                    <div className="relative z-10">

                                        <div
                                            className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} text-white flex items-center justify-center shadow-lg`}
                                        >
                                            {item.icon}
                                        </div>

                                        <h3 className="text-2xl font-black text-gray-900 mt-8">
                                            {item.title}
                                        </h3>

                                        <p className="text-gray-600 leading-relaxed mt-2">
                                            {item.desc}
                                        </p>

                                    </div>

                                </motion.div>
                            ))}

                        </div>

                    </div>

                </section>

                {/* Promotional */}


                {/* Features */}
                <section className="pb-24 pt-6 bg-gray-50">

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center">

                            <h2 className="text-4xl lg:text-6xl font-black text-gray-900">

                                Features Of <span className="text-blue-600">
                                    Bulk SMS Shop
                                </span>

                            </h2>

                            <p className="text-gray-600 mt-3 max-w-5xl text-sm md:text-base mx-auto leading-relaxed">
                                Promotional SMS are the SMSes which are sent with an objective of promoting any product or service. This category includes any sales, marketing or any promotional activity messages which may or may not be transmited by the recipients name. As per the Guidelines of TRAI Promotional messages can be send only from 9AM to 9PM and only to numbers that are not the NDNC registry (DND numbers). These SMSes can be transmited by help of internet connection. These SMSes are having a capacity to be transmited to lack of people in a single second. Using promotional SMSes one can even target different locations, regions and even countries. In short Promotional SMS are having a vide range of target locations geographically and can be spread in very less time to a mass number of audience.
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

                {/* CTA */}
                {/* <section className="py-24 bg-slate-200 relative overflow-hidden">

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

            <motion.div
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
              }}
              viewport={{ once: true }}
              className="rounded-[40px] bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-700 p-12 lg:p-16 text-center shadow-[0_0_80px_rgba(34,211,238,0.25)]"
            >

              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 border border-white/20 text-white text-sm font-medium backdrop-blur-xl">

                <MessageSquare size={18} />

                Trusted SMS Provider

              </div>

              <h2 className="text-4xl lg:text-6xl font-black text-white leading-tight mt-8">

                Ready To Grow
                <span className="block text-cyan-200">
                  Your Business?
                </span>

              </h2>

              <p className="text-cyan-100 text-lg mt-6 max-w-2xl mx-auto leading-relaxed">

                Start sending high-converting promotional SMS campaigns with
                Bulk SMS Shop and engage customers instantly.

              </p>

              <div className="flex flex-wrap justify-center gap-5 mt-10">

                <button className="bg-white text-blue-600 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300 shadow-xl">
                  Start Free Trial
                </button>

                <button className="border border-white/30 text-white px-8 py-4 rounded-2xl font-bold hover:bg-white/10 transition-all duration-300">
                  Contact Sales
                </button>

              </div>

            </motion.div>

          </div>

        </section> */}

            </div>

        </PageLayout>
    );
};

export default PromotionalSms;

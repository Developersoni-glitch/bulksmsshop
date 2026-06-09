import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import CountUp from "react-countup";

import {
    FaYoutube,
    FaPlayCircle,
    FaChartLine,
    FaUsers,
    FaBullhorn,
    FaVideo
} from "react-icons/fa";

export default function YoutubeMarketingServices() {

    const services=[
        {
            icon: <FaVideo />,
            title: "Video SEO Optimization",
            desc: "Rank your videos higher on YouTube & Google search."
        },
        {
            icon: <FaPlayCircle />,
            title: "Channel Growth",
            desc: "Increase subscribers, watch time & engagement."
        },
        {
            icon: <FaBullhorn />,
            title: "YouTube Ads",
            desc: "Run high converting video ad campaigns."
        },
        {
            icon: <FaUsers />,
            title: "Audience Targeting",
            desc: "Reach the right viewers for better conversions."
        },
        {
            icon: <FaChartLine />,
            title: "Performance Tracking",
            desc: "Real-time analytics & insights."
        },
        {
            icon: <FaYoutube />,
            title: "Brand Awareness",
            desc: "Build strong presence through video content."
        }
    ];

    const stats=[
        { number: 1, suffix: "M+", label: "Views Generated" },
        { number: 500, suffix: "+", label: "Campaigns Run" },
        { number: 300, suffix: "%", label: "Growth Rate" },
        { number: 24, suffix: "/7", label: "Support" }
    ];

    return (
        <PageLayout title="Youtube Marketing Services">

            {/* HERO */}
            <section className="relative overflow-hidden py-24 bg-white">

                {/* BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    {/* Floating blobs */}
                    <motion.div
                        animate={{ x: [0, 120, 0], y: [0, 80, 0] }}
                        transition={{ duration: 18, repeat: Infinity }}
                        className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-400/30 blur-[140px] rounded-full"
                    />

                    <motion.div
                        animate={{ x: [0, -140, 0], y: [0, -80, 0] }}
                        transition={{ duration: 22, repeat: Infinity }}
                        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-indigo-400/30 blur-[140px] rounded-full"
                    />

                    {/* Rotating glow */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/2 left-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-200/20 via-indigo-200/20 to-purple-200/20 blur-[160px] rounded-full"
                    />

                    {/* Moving grid */}
                    <motion.div
                        animate={{ x: [0, 40, 0], y: [0, 20, 0] }}
                        transition={{ duration: 12, repeat: Infinity }}
                        className="absolute inset-0 opacity-20"
                    >
                        <div className="w-full h-full bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:80px_80px]" />
                    </motion.div>

                    {/* Noise */}
                    <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/noise.png')]" />


                </div>

                {/* CONTENT */}
                <div className="relative max-w-7xl mx-auto px-4">

                    {/* HEADER */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-20"
                    >
                        <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-semibold">
                            <FaYoutube /> YouTube Marketing
                        </span>

                        <h1 className="text-5xl font-black mt-6">
                            Grow Fast with{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">
                                YouTube Marketing
                            </span>
                        </h1>

                        <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
                            Boost your brand visibility, subscribers and conversions with smart strategies.
                        </p>
                    </motion.div>

                    {/* SERVICES */}
                    <div className="grid md:grid-cols-3 gap-8">

                        {services.map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -8 }}
                                className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-lg transition"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition" />

                                <div className="relative z-10 text-center">

                                    <div className="text-4xl text-blue-600 group-hover:text-white mb-4 flex justify-center transition">
                                        {item.icon}
                                    </div>

                                    <h3 className="text-xl font-bold group-hover:text-white transition">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-gray-600 group-hover:text-white/90 mt-3 transition">
                                        {item.desc}
                                    </p>

                                </div>
                            </motion.div>
                        ))}

                    </div>

                    {/* STATS */}
                    <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-6">

                        {stats.map((s, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -6 }}
                                className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition"
                            >
                                <h3 className="text-3xl font-black text-blue-600">
                                    <CountUp end={s.number} duration={2.5} suffix={s.suffix} />
                                </h3>

                                <p className="text-gray-600 mt-2 text-sm">
                                    {s.label}
                                </p>
                            </motion.div>
                        ))}

                    </div>

                </div>
            </section>

        </PageLayout>
    );
}

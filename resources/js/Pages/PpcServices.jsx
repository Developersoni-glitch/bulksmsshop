import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";
import CountUp from "react-countup";

import {
    FaBullseye,
    FaChartLine,
    FaSearchDollar,
    FaUsers,
    FaAd,
    FaRocket
} from "react-icons/fa";

export default function PpcServices() {

    const services=[
        {
            icon: <FaSearchDollar />,
            title: "Keyword Research",
            desc: "Find high-converting keywords that drive quality traffic and maximize ROI."
        },
        {
            icon: <FaAd />,
            title: "Ad Campaign Setup",
            desc: "Create powerful ad campaigns on Google & social platforms."
        },
        {
            icon: <FaBullseye />,
            title: "Targeted Ads",
            desc: "Reach the right audience with precise targeting & segmentation."
        },
        {
            icon: <FaChartLine />,
            title: "Performance Tracking",
            desc: "Real-time analytics to monitor clicks, conversions & performance."
        },
        {
            icon: <FaUsers />,
            title: "Audience Retargeting",
            desc: "Reconnect users who didn’t convert the first time."
        },
        {
            icon: <FaRocket />,
            title: "ROI Optimization",
            desc: "Continuously optimize campaigns to reduce cost & increase profit."
        }
    ];

    const stats=[
        { number: 10, suffix: "M+", label: "Ad Impressions" },
        { number: 500, suffix: "K+", label: "Clicks Generated" },
        { number: 300, suffix: "%", label: "ROI Boost" },
        { number: 24, suffix: "/7", label: "Support" }
    ];

    return (
        <PageLayout title="PPC Services">

            {/* HERO */}
            <section className="relative overflow-hidden py-24 bg-white">

                {/* BACKGROUND */}
                <div className="absolute inset-0 overflow-hidden">

                    {/* blobs */}
                    <motion.div
                        animate={{ x: [0, 120, 0], y: [0, 80, 0] }}
                        transition={{ duration: 18, repeat: Infinity }}
                        className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-400/30 blur-[140px] rounded-full"
                    />

                    <motion.div
                        animate={{ x: [0, -120, 0], y: [0, -80, 0] }}
                        transition={{ duration: 22, repeat: Infinity }}
                        className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-indigo-400/30 blur-[140px] rounded-full"
                    />

                    {/* rotating glow */}
                    <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                        className="absolute top-1/2 left-1/2 w-[700px] h-[700px] -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-200/20 via-indigo-200/20 to-purple-200/20 blur-[160px] rounded-full"
                    />

                    {/* grid */}
                    <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(0,0,0,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.04)_1px,transparent_1px)] bg-[size:80px_80px]" />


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
                        <h1 className="text-5xl font-black">
                            Boost Sales with <span className="text-blue-600">PPC Ads</span>
                        </h1>

                        <p className="text-gray-600 mt-6 max-w-3xl mx-auto text-lg">
                            Drive instant traffic and high-quality leads with expert PPC campaigns.
                        </p>
                    </motion.div>

                    {/* SERVICES */}
                    <div className="grid md:grid-cols-3 gap-8">

                        {services.map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -8 }}
                                className="group relative overflow-hidden rounded-3xl border border-gray-100 bg-white p-8 shadow-lg"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 opacity-0 group-hover:opacity-100 transition" />

                                <div className="relative z-10 text-center">

                                    <div className="text-4xl text-blue-600 group-hover:text-white mb-4 flex justify-center">
                                        {item.icon}
                                    </div>

                                    <h3 className="text-xl font-bold group-hover:text-white">
                                        {item.title}
                                    </h3>

                                    <p className="text-sm text-gray-600 group-hover:text-white/90 mt-3">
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
                                className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-md"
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

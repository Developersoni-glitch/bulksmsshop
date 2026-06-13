import {
    FaUsers,
    FaDollarSign,
    FaShoppingCart,
    FaClock,
    FaChartLine,
    FaServer,
    FaSms,
    FaShieldAlt,
    FaPlug

} from "react-icons/fa";

import { Link } from '@inertiajs/react';

export default function StatsSection() {

    const cards=[
        {
            title: "Uptime 99.9%",
            value: "99.9%",
            icon: <FaServer />,
            color: "text-blue-600 bg-blue-50",
            description:"Reliable messaging infrastructure built for uninterrupted communication and maximum availability"
        },
        {
            title: "Instant SMS Delivery",
            value: "$48,295",
            icon: <FaSms />,
            color: "text-green-600 bg-green-50",
            description:"Send messages in real-time with ultra-fast delivery routes and optimized network performance"

        },
        {
            title: "Secure OTP Verification",
            value: "1,234",
            icon: <FaShieldAlt />,
            color: "text-purple-600 bg-purple-50",
            description:"Protect user accounts and transactions with encrypted and highly reliable OTP messaging services"

        },
        {
            title: "Easy API Integration",
            value: "2m 18s",
            icon: <FaPlug />,
            color: "text-yellow-600 bg-yellow-50",
            description:"Integrate SMS, WhatsApp API, and communication tools easily with your website, CRM, or applications"

        }
    ];

    return (
        <section className="relative sm:pb-20 sm:pt-18  px-4 overflow-hidden bg-white">

            {/* BACKGROUND LAYERS */}
            <div className="absolute inset-0">

                {/* top fade */}
                <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white via-white/90 to-transparent" />

                {/* soft base glow */}
                <div className="absolute inset-0 bg-gradient-to-b from-white via-blue-50/40 to-white" />

                {/* blobs */}
                <div className="absolute top-32 -left-24 w-72 sm:w-96 h-72 sm:h-96 bg-blue-200/20 blur-3xl rounded-full" />
                <div className="absolute bottom-0 -right-24 w-72 sm:w-96 h-72 sm:h-96 bg-purple-200/20 blur-3xl rounded-full" />
            </div>

            <div className="max-w-7xl mx-auto relative z-10">

                {/* HEADER */}
                <div className="text-center mb-12 sm:mb-16 px-2">
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                        Why Businesses Choose Bulk SMS Shop

                    </h2>

                    <p className="text-gray-500 mt-3 sm:mt-4 max-w-2xl mx-auto text-sm sm:text-base">
                        Helping brands communicate smarter with reliable messaging infrastructure, advanced automation, and enterprise-grade delivery performance.

                    </p>
                </div>

                {/* CARDS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">

                    {cards.map((item, i) => (
                        <div
                            key={i}
                            className="group relative p-5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/70 backdrop-blur-xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                        >

                            <div className="flex justify-between items-center mb-5 sm:mb-6">

                                <div className={`w-11 h-11 text-4xl sm:w-12 sm:h-12 flex items-center justify-center rounded-xl ${item.color} group-hover:scale-110 transition`}>
                                    {item.icon}
                                </div>

                                {/* <span className="text-green-500 text-xs sm:text-sm font-semibold">
                                    +12%
                                </span> */}
                            </div>

                            <p className="text-gray-500 text-md sm:text-sm mb-1 font-bold">
                                {item.title}
                            </p>

                            {/* <h3 className="text-xl sm:text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition">
                                {item.value}
                            </h3> */}

                            <p className="text-gray-500 text-xs sm:text-sm mb-1">
                                {item.description}
                            </p>

                            <div className="absolute inset-0 rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition bg-gradient-to-br from-blue-50 via-white to-purple-50 -z-10" />
                        </div>
                    ))}
                </div>

                {/* FEATURE CARD */}
                <div className="mt-12 sm:mt-14 p-6 sm:p-8 rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-xl border border-gray-100 shadow-md hover:shadow-2xl transition flex flex-col md:flex-row items-center gap-5 sm:gap-6 text-center md:text-left">

                    <div className="w-14 h-14 sm:w-16 sm:h-16 flex items-center justify-center bg-blue-50 rounded-2xl">
                        <FaChartLine className="text-blue-600 text-xl sm:text-2xl" />
                    </div>

                    <div className="flex-1">
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                           Trusted Communication for Modern Businesses

                        </h3>

                        <p className="text-gray-500 text-sm sm:text-base">
                           From marketing campaigns to critical alerts, our platform helps businesses automate conversations, improve engagement, and deliver messages at scale.

                        </p>
                    </div>

                    <Link href="contact-us" className="px-5 sm:px-6 py-2.5 sm:py-3 bg-black text-white rounded-xl font-semibold hover:bg-blue-600 transition w-full md:w-auto">
                        Start Growing →
                    </Link>

                </div>

            </div>
        </section>
    );
}

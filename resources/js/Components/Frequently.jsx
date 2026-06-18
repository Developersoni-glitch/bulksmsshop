import { useState } from "react";

const faqs=[
    {
        question: "What is Bulk SMS service?",
        answer: "Bulk SMS service allows businesses to send messages to thousands of customers instantly for promotions, alerts, OTP verification, notifications, and customer engagement."
    },
    {
        question: "What is the difference between Promotional and Transactional SMS?",
        answer: "Promotional SMS is used for marketing campaigns and offers, while Transactional SMS is used for important service-related messages like OTPs, order updates, and alerts."
    },
    {
        question: "How quickly are SMS messages delivered?",
        answer: "Our messaging platform is designed for high-speed delivery, ensuring most SMS messages are delivered within seconds depending on network conditions."
    },
    {
        question: "Can I send OTP messages through your platform?",
        answer: "Yes, we provide secure and reliable OTP SMS solutions for login authentication, account verification, payment confirmation, and user security"
    },
    {
        question: "Do you provide WhatsApp Business API services?",
        answer: "Yes, we offer WhatsApp Business API solutions for automated messaging, customer support, notifications, and business communication"
    },
    {
        question: "Is your platform suitable for small businesses?",
        answer: "Absolutely. Our communication solutions are scalable and suitable for startups, small businesses, enterprises, schools, healthcare providers, and ecommerce brands"
    }
];

export default function Frequently() {
    const [openIndex, setOpenIndex]=useState(0);

    const toggle=(index) => {
        setOpenIndex(openIndex===index? null:index);
    };

    return (
        <section className="relative py-16 px-4 overflow-hidden bg-white">

            {/* ================= CLEAN TOP WHITE BLEND (FIX) ================= */}
            <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-white via-white to-transparent z-10" />

            {/* ================= MAIN BACKGROUND ================= */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#eef2ff,transparent_55%)]" />

            {/* ================= FLOATING BLUR BLOBS ================= */}
            <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-blue-200/25 blur-3xl rounded-full animate-pulse" />
            <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-purple-200/25 blur-3xl rounded-full animate-pulse" />

            {/* ================= FLOATING DOTS ================= */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-20 left-10 w-5 h-5 bg-blue-400/30 rounded-full animate-bounce" />
                <div className="absolute top-40 right-20 w-6 h-6 bg-purple-400/25 rounded-full animate-ping" />
                <div className="absolute top-1/2 left-16 w-4 h-4 bg-indigo-400/30 rounded-full animate-pulse" />
                <div className="absolute bottom-40 left-1/4 w-5 h-5 bg-blue-300/30 rounded-full animate-bounce" />
                <div className="absolute bottom-24 right-1/3 w-6 h-6 bg-purple-300/25 rounded-full animate-pulse" />
            </div>

            {/* CONTENT */}
            <div className="max-w-7xl mx-auto relative z-20">

                {/* HEADING */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                        Frequently Asked Questions
                    </h2>

                    <p className="text-gray-500 mt-4">
                        Everything you need to know before getting started
                    </p>
                </div>

                {/* FAQ LIST */}
                <div className="space-y-4">

                    {faqs.map((item, index) => {
                        const isOpen=openIndex===index;

                        return (
                            <div
                                key={index}
                                className={`rounded-2xl border transition-all duration-300 overflow-hidden
                                ${isOpen
                                        ? "bg-white shadow-xl border-gray-200"
                                        :"bg-white/60 backdrop-blur-xl border-gray-100"
                                    }`}
                            >

                                <button
                                    onClick={() => toggle(index)}
                                    className="w-full px-6 py-5 flex justify-between items-center text-left"
                                >
                                    <span className={`font-semibold text-lg ${isOpen? "text-gray-900":"text-gray-700"}`}>
                                        {item.question}
                                    </span>

                                    <span
                                        className={`w-9 h-9 flex items-center justify-center rounded-full text-lg font-bold transition
                                        ${isOpen
                                                ? "bg-black text-white rotate-45"
                                                :"bg-gray-100 text-gray-600"
                                            }`}
                                    >
                                        +
                                    </span>
                                </button>

                                <div
                                    className={`px-6 overflow-hidden transition-all duration-300 ease-in-out
                                    ${isOpen? "max-h-40 pb-6 opacity-100":"max-h-0 opacity-0"}`}
                                >
                                    <p className="text-gray-500 leading-relaxed">
                                        {item.answer}
                                    </p>
                                </div>

                            </div>
                        );
                    })}

                </div>

            </div>
        </section>
    );
}

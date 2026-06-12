import React from "react";
import { Link } from '@inertiajs/react';
import { motion } from "framer-motion";

export default function PinnacleSection() {
    const letters = "sations".split("");
    return (
        <section className="relative pt-32 pb-24 px-4 bg-white overflow-hidden">

            {/* TOP BLENDED BACKGROUND */}
            <div className="absolute inset-0">

                {/* base radial glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#eef4ff,transparent_65%)]" />

                {/* soft top fade into previous section */}
                <div className="absolute top-0 left-0 w-full h-40 bg-white/80 blur-2xl" />

                {/* smooth transition layer */}
                <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-white via-white/70 to-transparent" />
            </div>

            {/* FLOATING BLUR BLOBS */}
            <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-300/20 blur-3xl rounded-full animate-pulse" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-300/20 blur-3xl rounded-full animate-pulse" />

            {/* CONTENT */}
            <div className="max-w-7xl mx-auto relative z-10">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                    {/* LEFT CONTENT */}
                    <div className="text-center lg:text-left">
{/* 
                <h1 className="text-5xl md:text-7xl font-black leading-tight text-slate-900">
                    Turn Conver

                    {letters.map((letter, index) => (
                        <motion.span
                            key={index}
                            className="inline-block bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent"
                            animate={{
                                y: [0, -12, 0],
                                scale: [1, 1.15, 1],
                            }}
                            transition={{
                                duration: 1.2,
                                delay: index * 0.1,
                                repeat: Infinity,
                                repeatDelay: 0.5,
                            }}
                        >
                            {letter}
                        </motion.span>
                    ))}

                    {" "}Into Conversions
                </h1> */}

                        <img src="/assets/img/converstion.png" className="w-[270px]"  />
                        <h2 className="text-3xl md:text-[34px] font-bold text-gray-900 leading-tight">
                          {/* Turn Conversations Into Conversions{" "} */}
                        
                            
                            <span className="text-3xlmd:text-5xl bg-gradient-to-r from-blue-500 to-indigo-600 text-transparent bg-clip-text font-extrabold">
                                Bulk SMS Shop
                            </span>
                        </h2>

                        <p className="mt-6 text-lg font-medium text-gray-600">
                            Reliable messaging solutions designed to help businesses connect faster, engage better, and grow smarter.
                        </p>

                        <p className="mt-3 text-gray-500 leading-relaxed max-w-xl mx-auto lg:mx-0">
                         Bulk SMS Shop empowers brands with advanced communication tools including Bulk SMS, OTP SMS, WhatsApp API, RCS Messaging, and marketing automation solutions - all built to improve customer engagement and business performance.
                        </p>

                        <div className="mt-4">
                            <Link
                                href="/about-us"
                                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-black text-white font-semibold hover:bg-blue-600 transition"
                            >
                                Get Started →
                            </Link>
                        </div>

                    </div>

                    {/* RIGHT VIDEO */}
                    <div className="relative flex justify-center lg:justify-end">

                        <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl border border-gray-100">

                            <video
                                className="w-full h-full object-cover"
                                src="/videos/Copy of tree_animation_gtech (2).mp4"
                                autoPlay
                                loop
                                muted
                                playsInline
                            />

                        </div>

                    </div>

                </div>
            </div>

            {/* FULL WIDTH ANIMATED CURVED WAVE */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
                <svg
                    className="relative block w-full h-40 animate-wave"
                    viewBox="0 0 1440 320"
                    preserveAspectRatio="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        fill="#e0e7ff"
                        fillOpacity="0.7"
                        d="M0,224L60,213.3C120,203,240,181,360,186.7C480,192,600,224,720,229.3C840,235,960,213,1080,197.3C1200,181,1320,171,1380,165.3L1440,160L1440,320L0,320Z"
                    />
                </svg>
            </div>

            {/* ANIMATION */}
            <style>
                {`
                @keyframes waveMove {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-25%); }
                }

                .animate-wave {
                    animation: waveMove 10s linear infinite;
                }
                `}
            </style>

        </section>
    );
}

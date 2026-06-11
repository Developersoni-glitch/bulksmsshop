import React from "react";
import { Link } from "@inertiajs/react";
import { Home } from "lucide-react";
import { motion } from "framer-motion";

export default function NotFound() {
    return (
        <div className="relative min-h-screen flex items-center justify-center bg-slate-100 overflow-hidden px-6">

            {/* soft background glow */}
            <div className="absolute w-[600px] h-[600px] bg-indigo-100 rounded-full blur-3xl opacity-40 -top-40 -left-40"></div>
            <div className="absolute w-[500px] h-[500px] bg-cyan-100 rounded-full blur-3xl opacity-40 -bottom-40 -right-40"></div>

            <div className="text-center max-w-2xl z-10">

                {/* Animated 404 */}
                <motion.h1
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-6xl font-black tracking-tighter text-gray-800 leading-none select-none mb-8"
                >
                    404
                </motion.h1>

                {/* Main text */}
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-3xl md:text-4xl font-semibold text-gray-900 -mt-10"
                >
                    This page doesn’t exist
                </motion.h2>

                {/* Description */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-4 text-gray-500 max-w-md mx-auto leading-relaxed"
                >
                    You may have typed the wrong URL, or the page moved somewhere else.
                </motion.p>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-8"
                >
                    <Link
                        href="/"
                        className="inline-flex items-center gap-2 text-white bg-black px-6 py-3 rounded-full hover:bg-gray-900 transition"
                    >
                        <Home size={18} />
                        Go Home
                    </Link>
                </motion.div>

                {/* small hint */}
                <p className="mt-6 text-xs text-gray-400">
                    Error 404 • The route you requested could not be found
                </p>

            </div>
        </div>
    );
}

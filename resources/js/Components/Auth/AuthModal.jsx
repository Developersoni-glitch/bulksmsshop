import React from "react";
import { X } from "lucide-react";
import LoginForm from "@/Components/Auth/LoginForm";
import RegisterForm from "@/Components/Auth/RegisterForm";
import { motion, AnimatePresence } from "framer-motion";
import { LogIn, UserPlus } from "lucide-react";

export default function AuthModal({
    open,
    setOpen,
    tab,
    setTab,
}) {
    if (!open) return null;

    return (
        <AnimatePresence>
            {open&&(

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                >
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.92,
                            y: 40,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.95,
                            y: 20,
                        }}
                        transition={{
                            type: "spring",
                            damping: 22,
                            stiffness: 250,
                        }}
                        className="relative w-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl"
                    >

                        {/* Close */}
                        <button
                            onClick={() => setOpen(false)}
                            className="absolute top-5 right-5 z-20"
                        >
                            <X className="w-7 h-7 text-blue-500" />
                        </button>

                        <div className="grid md:grid-cols-2 min-h-[650px]">

                            {/* Left Side */}
                            <div className="hidden md:flex relative items-center justify-center bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600">

                                <div className="text-white px-10 flex flex-col gap-2 justify-center items-center">
                                    <img
                                        src="assets/img/logo.png"
                                        alt="Logo"
                                        className="w-[340px]"

                                    />

                                    <h2 className="text-4xl font-bold mb-1 mt-4">
                                        Bulk SMS Platform
                                    </h2>

                                    <p className="text-lg text-white/90 text-center">
                                        Send SMS, WhatsApp, OTP & Promotional
                                        Campaigns from a single dashboard.
                                    </p>
                                </div>

                                {/* Decorative Circle */}
                                <div className="absolute w-[500px] h-[500px] border border-white/20 rounded-full"></div>
                            </div>

                            {/* Right Side */}
                            <div className="p-10 flex flex-col justify-center">

                                {/* HEADER CARD */}
                                <div className="mb-10">

                                    <div className="flex items-center gap-4">

                                        {/* ICON WRAPPER */}
                                        <div className="w-14 h-14 flex items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg">
                                            {tab==="login"? (
                                                <LogIn className="w-6 h-6 text-white" />
                                            ):(
                                                <UserPlus className="w-6 h-6 text-white" />
                                            )}
                                        </div>

                                        {/* TEXT */}
                                        <div>
                                            <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
                                                {tab==="login"
                                                    ? "Welcome Back !"
                                                    :"Create your account"}
                                            </h2>

                                            <p className="text-sm text-gray-500 mt-1">
                                                {tab==="login"
                                                    ? "Sign in to continue your dashboard journey"
                                                    :"Start building your account in seconds"}
                                            </p>
                                        </div>
                                    </div>

                                    {/* PROGRESS LINE */}
                                    <div className="mt-5 h-[3px] w-20 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                                </div>

                                {/* FORM CARD */}
                                <div className="bg-white/70">

                                    {tab==="register"? (
                                        <RegisterForm setTab={setTab} />
                                    ):(
                                        <LoginForm setTab={setTab} />
                                    )}

                                </div>

                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}

        </AnimatePresence>
    );
}

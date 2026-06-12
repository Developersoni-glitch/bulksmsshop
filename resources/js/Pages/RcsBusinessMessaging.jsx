import PageLayout from '@/Components/PageLayout';
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import RcsFeatures from "@/Components/RcsFeatures";
import RcsUseCases from "@/Components/RcsUseCases";
import "@fortawesome/fontawesome-free/css/all.min.css";
import RcsContentSections from '@/Components/RcsContentSections';
import {
    FaComments, FaImage, FaVideo, FaMousePointer,
    FaChartLine, FaShieldAlt, FaGlobe, FaMobileAlt,
    FaRocket, FaUsers, FaBell, FaPaperPlane,
    FaCheck, FaCommentDots, FaLock, FaChevronDown
} from "react-icons/fa";

/* ─── 3D Tilt Card Component ─── */
function TiltCard({ children, className }) {
    const ref=useRef(null);
    const x=useMotionValue(0);
    const y=useMotionValue(0);

    const springConfig={ stiffness: 150, damping: 15, mass: 0.1 };
    const rotateX=useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig);
    const rotateY=useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig);

    const handleMouseMove=(e) => {
        if (!ref.current) return;
        const rect=ref.current.getBoundingClientRect();
        const cx=(e.clientX-rect.left)/rect.width-0.5;
        const cy=(e.clientY-rect.top)/rect.height-0.5;
        x.set(cx);
        y.set(cy);
    };

    const handleMouseLeave=() => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformPerspective: 1200 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

/* ─── Counter Card ─── */
function CounterCard({ target, label, suffix="" }) {
    const [count, setCount]=useState(0);
    const [isVisible, setIsVisible]=useState(false);
    const ref=useRef(null);

    useEffect(() => {
        const observer=new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        let start=0;
        const duration=200;
        const stepTime=20;
        const step=Math.ceil(target/(duration/stepTime));

        const timer=setInterval(() => {
            start+=step;
            if (start>=target) {
                start=target;
                clearInterval(timer);
            }
            setCount(start);
        }, stepTime);

        return () => clearInterval(timer);
    }, [isVisible, target]);

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="group relative bg-white/70 backdrop-blur-xl border border-blue-100 p-6 rounded-2xl text-center shadow-lg hover:bg-white hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 overflow-hidden"
        >
            {/* Hover Glow */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-cyan-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <p className="relative z-10 text-3xl md:text-3xl font-bold text-[#16467c]">
                {count}{suffix}
            </p>

            <p className="relative z-10 text-sm text-slate-600 mt-2 font-medium">
                {label}
            </p>
        </motion.div>
    );
}

/* ─── Floating Chat Bubble ─── */
function FloatingBubble({ icon: Icon, text, delay, x, y, duration=20 }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{
                opacity: [0, 0.95, 0.95, 0],
                scale: [0.8, 1, 1, 0.8],
                y: [0, -50, -100, -150]
            }}
            transition={{
                duration: duration,
                repeat: Infinity,
                delay: delay,
                ease: "easeInOut"
            }}
            className="absolute hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-blue-800/50 backdrop-blur-md border border-[#3b82f6]/40 shadow-lg shadow-blue-500/20 text-sm text-blue-50 font-medium z-0"
            style={{ left: x, top: y }}
        >
            {Icon&&<Icon className="text-[#93c5fd]" />}
            <span>{text}</span>
        </motion.div>
    );
}



/* ─── Scroll Down Indicator ─── */
function ScrollIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-50"
        >
            <span className="text-xs text-blue-500 tracking-widest uppercase">
                Scroll
            </span>

            <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-6 h-10 border-2 border-blue-500/50 rounded-full flex justify-center pt-2"
            >
                <motion.div
                    animate={{ opacity: [1, 0.3, 1], y: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-2 h-2 bg-blue-500 rounded-full"
                />
            </motion.div>
        </motion.div>
    );
}

/* ─── Shine CTA Button ─── */
function ShineButton({ children, variant="primary", className="" }) {
    const base="relative overflow-hidden px-8 py-4 rounded-xl font-semibold transition-all duration-300 ";
    const styles=
        variant==="primary"
            ? "bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white shadow-lg shadow-blue-500/40 hover:shadow-blue-500/60 hover:scale-105 active:scale-95 "
            :"bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/30 backdrop-blur-sm hover:scale-105 active:scale-95 ";

    return (
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={base+styles+className}>
            <span className="relative z-10 flex items-center gap-2">{children}</span>
            {/* Shine overlay */}
            <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
            </div>
        </motion.button>
    );
}

export default function RcsBusinessMessaging() {
    const [mousePos, setMousePos]=useState({ x: 0, y: 0 });
    const heroRef=useRef(null);

    const handleMouseMove=(e) => {
        if (!heroRef.current) return;
        const rect=heroRef.current.getBoundingClientRect();
        setMousePos({ x: e.clientX-rect.left, y: e.clientY-rect.top });
    };

    const headlineWords=["A", "Brand", "New", "Rich", "Channel", "for", "Businesses"];

    const floatingBubbles=[
        { icon: FaImage, text: "Image sent", delay: 0, x: "10%", y: "80%", duration: 18 },
        { icon: FaCheck, text: "Delivered", delay: 3, x: "85%", y: "70%", duration: 22 },
        { icon: FaCommentDots, text: "Typing...", delay: 6, x: "5%", y: "50%", duration: 20 },
        { icon: FaVideo, text: "Video shared", delay: 9, x: "80%", y: "40%", duration: 19 },
        { icon: FaLock, text: "Encrypted", delay: 12, x: "15%", y: "30%", duration: 21 },
        { icon: FaRocket, text: "Launched", delay: 15, x: "90%", y: "20%", duration: 17 },
    ];

    return (
        <PageLayout title="RCS Business Messaging">

            {/* ════════════════════════════════════════
                HERO SECTION
            ════════════════════════════════════════ */}
            <section
                ref={heroRef}
                onMouseMove={handleMouseMove}
                className="pb-20 relative min-h-[110vh] flex items-center overflow-hidden bg-[#daecfe]"
            >
                {/* Mouse Spotlight */}
                <div
                    className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 opacity-80"
                    style={{
                        background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.12), transparent 40%)`
                    }}
                />

                {/* Animated Gradient Orbs */}
                <div className="absolute inset-0 overflow-hidden z-0">
                    <motion.div
                        className="absolute -top-[20%] -left-[10%] w-[800px] h-[800px] bg-[#3b82f6]/30 rounded-full blur-[120px]"
                        animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className="absolute top-[40%] -right-[10%] w-[600px] h-[600px] bg-[#60a5fa]/25 rounded-full blur-[100px]"
                        animate={{ x: [0, -40, 0], y: [0, -50, 0], scale: [1, 1.15, 1] }}
                        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className="absolute -bottom-[10%] left-[20%] w-[500px] h-[500px] bg-[#93c5fd]/20 rounded-full blur-[90px]"
                        animate={{ x: [0, 30, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
                        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>

                {/* Grid Pattern Overlay */}
                <div
                    className="absolute inset-0 z-0 opacity-[0.06]"
                    style={{ backgroundImage: 'radial-gradient(#93c5fd 1px, transparent 1px)', backgroundSize: '32px 32px' }}
                />

                {/* Animated CSS Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f620_1px,transparent_1px),linear-gradient(to_bottom,#3b82f620_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_40%,#000_40%,transparent_100%)] z-0 pointer-events-none" />

                {/* Floating Particles */}
                {[
                    { left: "10%", top: "20%", size: 3, delay: 0, duration: 15 },
                    { left: "80%", top: "30%", size: 2, delay: 2, duration: 18 },
                    { left: "30%", top: "70%", size: 4, delay: 4, duration: 20 },
                    { left: "70%", top: "60%", size: 2, delay: 1, duration: 12 },
                    { left: "50%", top: "15%", size: 3, delay: 3, duration: 16 },
                    { left: "15%", top: "50%", size: 2, delay: 5, duration: 22 },
                    { left: "90%", top: "80%", size: 3, delay: 2, duration: 14 },
                ].map((p, i) => (
                    <motion.div
                        key={i}
                        className="absolute rounded-full bg-[#93c5fd]/40 blur-[1px] z-0"
                        style={{ width: p.size, height: p.size, left: p.left, top: p.top }}
                        animate={{ y: [0, -40, 0], opacity: [0.3, 0.7, 0.3] }}
                        transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
                    />
                ))}

                {/* Floating Bubbles */}
                {floatingBubbles.map((b, i) => (
                    <FloatingBubble key={i} {...b} />
                ))}

                {/* MAIN CONTENT */}
                <div className="relative z-10 max-w-7xl mx-auto px-4 w-full pt-20">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">

                        {/* LEFT CONTENT */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.8 }}
                        >
                            {/* Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 backdrop-blur-md mb-8 shadow-lg border border-blue-200 text-blue-700"
                            >
                                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                <span className="text-sm font-semibold tracking-wide">
                                    Next-Gen Messaging Platform
                                </span>
                            </motion.div>

                            {/* Headline with word animation */}
                            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-8">
                                {headlineWords.map((word, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                        transition={{
                                            duration: 0.5,
                                            delay: 0.4+(i*0.1),
                                            type: "spring",
                                            stiffness: 100
                                        }}
                                        className={`inline-block mr-4 ${word==="Rich"||word==="Channel"? "bg-gradient-to-r from-[#326bad] via-[#3970b8] to-[#1e589e] bg-clip-text text-transparent":""}`}
                                    >
                                        {word}
                                    </motion.span>
                                ))}
                            </h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.2 }}
                                className="text-slate-600 text-xl mb-10 max-w-lg leading-relaxed"
                            >
                                RCS Business Messaging is the next generation of SMS. Send images, videos,
                                buttons & real-time interactions — without any app install.
                            </motion.p>



                            {/* Stats Row */}
                            {/* <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.6 }}
                                className="grid grid-cols-2 md:grid-cols-4 gap-4"
                            >
                                <CounterCard
                                        target={99}
                                        suffix="%"
                                        label={
                                            <>
                                                Delivery <br />
                                                Rate
                                            </>
                                        }
                                    />
                                      <CounterCard target={3} suffix="x" label="More Engagement" />
                                <CounterCard target={190} suffix="+" label="Network Coverage" />
                                <CounterCard target={100} suffix="M+" label="Messages Delivered" />
                            </motion.div> */}
                        </motion.div>

                        {/* RIGHT VIDEO */}
                        <motion.div
                            initial={{ opacity: 0, x: 60, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.4 }}
                            className="relative"
                        >
                            <TiltCard className="relative">
                                <div className="relative rounded-[32px] overflow-hidden bg-white p-3 shadow-[0_20px_60px_rgba(59,130,246,0.15)] border border-blue-100">
                                    <div className="rounded-3xl overflow-hidden">
                                        <video
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            className="w-full h-auto object-cover"
                                        >
                                            <source src="/videos/rcs (2).mp4" type="video/mp4" />
                                        </video>
                                    </div>
                                    {/* Video overlay gradient */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent pointer-events-none" />

                                    {/* Live Badge */}
                                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-blue-950/60 backdrop-blur-md rounded-full border border-[#3b82f6]/30">
                                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                        <span className="text-xs font-medium text-white">LIVE PREVIEW</span>
                                    </div>
                                </div>
                            </TiltCard>

                            {/* Floating Trust Card */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.2, type: "spring" }}
                                className="absolute -bottom-6 -left-6 bg-white px-5 py-4 rounded-2xl text-sm hidden md:flex items-center gap-3 border border-blue-100 shadow-xl"
                            >
                                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                    <FaShieldAlt className="text-green-400" />
                                </div>
                                <div>
                                    <p className="font-bold text-slate-900">Trusted by 500+ Brands</p>
                                    <p className="text-slate-500 text-xs">Enterprise-grade security</p>
                                </div>
                            </motion.div>

                            {/* Floating Trending Badge */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1.4, type: "spring", stiffness: 200 }}
                                className="absolute top-1/3 -right-4 bg-white p-3 rounded-xl border border-blue-100 shadow-xl hidden lg:block"                            >
                                Trending 2026
                            </motion.div>

                            {/* Floating Read Receipt */}
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1.8, type: "spring" }}
                                className="absolute top-1/2 -right-12 bg-white backdrop-blur-xl p-3 rounded-xl border border-[#3b82f6]/30 shadow-xl hidden lg:block"
                            >
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-[#3b82f6]/20 flex items-center justify-center">
                                        <FaCheck className=" text-xs" />
                                    </div>
                                    <div className="text-xs">
                                        <p className="text-slate-900 font-medium">Read</p>
                                        <p className="text-slate-500">Just now</p>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>

                    </div>


                </div>


                {/* Animated Wave */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-[1]">
                    <svg
                        viewBox="0 0 1440 320"
                        className="w-full h-auto"
                        preserveAspectRatio="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <defs>
                            <linearGradient id="rcsWave" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.25" />
                                <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.35" />
                                <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.25" />
                            </linearGradient>
                        </defs>

                        <motion.path
                            initial={{ pathLength: 0 }}
                            animate={{ pathLength: 1 }}
                            transition={{
                                duration: 3,
                                ease: "easeInOut",
                            }}
                            fill="#ffffff"
                            fillOpacity="0.9"
                            d="M0,192L60,176C120,160,240,128,360,128C480,128,600,160,720,170.7C840,181,960,171,1080,149.3C1200,128,1320,96,1380,80L1440,64L1440,320L0,320Z"
                        />
                    </svg>
                </div>
                {/* Scroll Indicator */}
                {/* <ScrollIndicator /> */}
            </section>

            {/* Sub-components */}
            <RcsFeatures />
            <RcsContentSections />
            <RcsUseCases />

        </PageLayout>
    );
}


import PageLayout from '@/Components/PageLayout';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import {
    FaPhoneVolume, FaHeadset, FaNetworkWired, FaChartLine,
    FaShieldAlt, FaGlobe, FaRecordVinyl, FaCode, FaRocket,
    FaUsers, FaBell, FaCheck, FaLock, FaChevronDown,
    FaQuoteLeft, FaArrowRight, FaBuilding, FaPlane,
    FaHeartbeat, FaShoppingBag, FaUniversity, FaRegClock,
    FaWaveSquare
} from "react-icons/fa";

/* ─── 3D Tilt Card ─── */
function TiltCard({ children, className }) {
    const ref = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springConfig = { stiffness: 150, damping: 15, mass: 0.1 };
    const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), springConfig);
    const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), springConfig);

    const handleMouseMove = (e) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        x.set((e.clientX - rect.left) / rect.width - 0.5);
        y.set((e.clientY - rect.top) / rect.height - 0.5);
    };
    const handleMouseLeave = () => { x.set(0); y.set(0); };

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
function CounterCard({ target, label, suffix = "" }) {
    const [count, setCount] = useState(0);
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
            { threshold: 0.3 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isVisible) return;
        let start = 0;
        const duration = 2000;
        const stepTime = 20;
        const step = Math.ceil(target / (duration / stepTime));
        const timer = setInterval(() => {
            start += step;
            if (start >= target) { start = target; clearInterval(timer); }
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
            className="group relative bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl text-center shadow-lg hover:shadow-2xl hover:shadow-indigo-500/30 transition-all duration-500 overflow-hidden"
        >
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#6366f1] via-[#a855f7] to-[#6366f1] p-[1.5px]">
                    <div className="w-full h-full bg-indigo-900/90 rounded-2xl" />
                </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/20 to-[#7c3aed]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#a78bfa] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#c4b5fd] via-[#e9d5ff] to-[#a78bfa] bg-clip-text text-transparent relative z-10">
                {count}{suffix}
            </p>
            <p className="text-sm text-indigo-100 mt-2 font-medium relative z-10">{label}</p>
        </motion.div>
    );
}

/* ─── Floating Bubble ─── */
function FloatingBubble({ icon: Icon, text, delay, x, y, duration = 20 }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.95, 0.95, 0], scale: [0.8, 1, 1, 0.8], y: [0, -50, -100, -150] }}
            transition={{ duration, repeat: Infinity, delay, ease: "easeInOut" }}
            className="absolute hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-800/50 backdrop-blur-md border border-[#8b5cf6]/40 shadow-lg shadow-violet-500/20 text-sm text-indigo-50 font-medium z-0"
            style={{ left: x, top: y }}
        >
            {Icon && <Icon className="text-[#c4b5fd]" />}
            <span>{text}</span>
        </motion.div>
    );
}

/* ─── Scroll Indicator ─── */
function ScrollIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        >
            <span className="text-xs text-indigo-200 tracking-widest uppercase">Scroll</span>
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-6 h-10 border-2 border-[#8b5cf6]/50 rounded-full flex justify-center pt-2"
            >
                <motion.div
                    animate={{ opacity: [1, 0.3, 1], y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-1.5 h-1.5 bg-[#8b5cf6] rounded-full"
                />
            </motion.div>
        </motion.div>
    );
}

/* ─── Shine Button ─── */
function ShineButton({ children, variant = "primary", className = "" }) {
    const base = "relative overflow-hidden px-8 py-4 rounded-xl font-semibold transition-all duration-300 ";
    const styles = variant === "primary"
        ? "bg-gradient-to-r from-[#6366f1] to-[#7c3aed] text-white shadow-lg shadow-violet-500/40 hover:shadow-violet-500/60 hover:scale-105 active:scale-95 "
        : "bg-white/10 border border-white/20 text-white hover:bg-white/20 hover:border-white/30 backdrop-blur-sm hover:scale-105 active:scale-95 ";

    return (
        <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className={base + styles + className}>
            <span className="relative z-10 flex items-center gap-2">{children}</span>
            <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 -translate-x-full animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/25 to-transparent skew-x-12" />
            </div>
        </motion.button>
    );
}

/* ─── Testimonial Carousel ─── */
function TestimonialCarousel() {
    const testimonials = [
        { name: "Anil Kapoor", role: "CTO, CloudConnect BPO", text: "Our call connect rate improved by 60% after switching to this voice platform. The IVR routing is incredibly intuitive and reliable.", avatar: "AK" },
        { name: "Meena Joshi", role: "Head of Ops, MediCare Plus", text: "Automated appointment reminders reduced our no-shows by 45%. Patients love the clear voice calls and multilingual support.", avatar: "MJ" },
        { name: "Ravi Patel", role: "VP Sales, FinSecure", text: "Click-to-call and call tracking helped us attribute sales accurately. Voice quality is crystal clear and uptime is unmatched.", avatar: "RP" },
        { name: "Sonia Verma", role: "Director, EduReach", text: "Virtual numbers and call recording transformed our student outreach. The analytics dashboard gives us actionable insights daily.", avatar: "SV" }
    ];

    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => setIndex((prev) => (prev + 1) % testimonials.length), 5000);
        return () => clearInterval(timer);
    }, [testimonials.length]);

    return (
        <div className="max-w-4xl mx-auto relative">
            <div className="relative min-h-[220px]">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl shadow-xl border border-white/60 text-center"
                    >
                        <FaQuoteLeft className="text-3xl text-indigo-300 mx-auto mb-4" />
                        <p className="text-gray-700 text-lg leading-relaxed mb-6">{testimonials[index].text}</p>
                        <div className="flex items-center justify-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-violet-700 flex items-center justify-center text-white font-bold">
                                {testimonials[index].avatar}
                            </div>
                            <div className="text-left">
                                <p className="font-bold text-gray-900">{testimonials[index].name}</p>
                                <p className="text-sm text-violet-600">{testimonials[index].role}</p>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
            <div className="flex justify-center gap-2 mt-6">
                {testimonials.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndex(i)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${i === index ? "bg-indigo-600 w-8" : "bg-indigo-200 hover:bg-indigo-400"}`}
                    />
                ))}
            </div>
        </div>
    );
}

/* ─── FAQ Accordion ─── */
function FaqAccordion() {
    const faqs = [
        { q: "What is Voice API and how does it work?", a: "Our Voice API lets you programmatically make, receive, and manage calls. It supports IVR, call routing, recording, and real-time analytics — all through simple REST endpoints and webhooks." },
        { q: "Can I use my own phone numbers?", a: "Yes, you can port existing numbers or buy virtual numbers from our inventory across 50+ countries. Both options are fully supported and quick to configure." },
        { q: "How reliable is the call quality?", a: "We use global carrier-grade routes with automatic failover and adaptive jitter buffers, ensuring HD voice quality and 99.99% uptime SLA." },
        { q: "Is call recording secure and compliant?", a: "Absolutely. All recordings are encrypted at rest and in transit. We comply with GDPR, HIPAA, and PCI-DSS standards with role-based access controls." },
        { q: "Do you support IVR and auto-attendants?", a: "Yes, our visual IVR builder lets you set up multi-level menus, text-to-speech, DTMF inputs, and smart routing without writing any code." },
        { q: "How fast can I scale call volume?", a: "Instantly. Our cloud-native infrastructure auto-scales from a few calls to millions per day with zero provisioning delays." }
    ];

    const [openIndex, setOpenIndex] = useState(null);

    return (
        <div className="max-w-3xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl shadow-md border border-gray-100 overflow-hidden"
                >
                    <button
                        onClick={() => setOpenIndex(openIndex === i ? null : i)}
                        className="w-full flex items-center justify-between p-6 text-left hover:bg-indigo-50/50 transition-colors"
                    >
                        <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                        <motion.div
                            animate={{ rotate: openIndex === i ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <FaChevronDown className="text-violet-500 flex-shrink-0" />
                        </motion.div>
                    </button>
                    <AnimatePresence>
                        {openIndex === i && (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="px-6 pb-6 text-gray-600 leading-relaxed">
                                    {faq.a}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            ))}
        </div>
    );
}

/* ─── MAIN COMPONENT ─── */
export default function VoiceSolutions() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const heroRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!heroRef.current) return;
        const rect = heroRef.current.getBoundingClientRect();
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const headlineWords = ["Crystal", "Clear", "Voice", "Solutions", "for", "Every", "Business"];

    const floatingBubbles = [
        { icon: FaPhoneVolume, text: "Call Connected", delay: 0, x: "10%", y: "80%", duration: 18 },
        { icon: FaCheck, text: "Delivered", delay: 3, x: "85%", y: "70%", duration: 22 },
        { icon: FaRegClock, text: "24/7 Support", delay: 6, x: "5%", y: "50%", duration: 20 },
        { icon: FaShieldAlt, text: "Encrypted", delay: 9, x: "80%", y: "40%", duration: 19 },
        { icon: FaLock, text: "Secure", delay: 12, x: "15%", y: "30%", duration: 21 },
        { icon: FaRocket, text: "Launched", delay: 15, x: "90%", y: "20%", duration: 17 },
    ];

    const features = [
        { icon: FaPhoneVolume, title: "HD Voice Calling", desc: "Crystal-clear voice quality with global carrier routes, adaptive codecs, and ultra-low latency." },
        { icon: FaNetworkWired, title: "Smart Call Routing", desc: "Route calls intelligently based on agent skill, caller location, time, and real-time availability." },
        { icon: FaRecordVinyl, title: "Call Recording", desc: "Auto-record and store calls with encrypted storage, playback, and searchable transcripts." },
        { icon: FaChartLine, title: "Real-Time Analytics", desc: "Monitor call volume, duration, quality, and agent performance from a live dashboard." },
        { icon: FaHeadset, title: "IVR & Auto-Attendant", desc: "Build multi-level IVR flows with text-to-speech, DTMF, and visual drag-and-drop." },
        { icon: FaCode, title: "Developer API", desc: "Integrate voice calls into any app with our REST API, SDKs, and webhook notifications." },
    ];

    const howItWorks = [
        { step: "01", title: "Get a Number", desc: "Choose a virtual number or port your existing ones in minutes across 50+ countries." },
        { step: "02", title: "Configure Flow", desc: "Set up call routing, IVR menus, and recording with our visual builder or API." },
        { step: "03", title: "Connect Agents", desc: "Add agents, assign skills, and enable click-to-call across devices seamlessly." },
        { step: "04", title: "Analyze & Optimize", desc: "Use real-time analytics to improve response times, satisfaction, and conversions." },
    ];

    const useCases = [
        { icon: FaPhoneVolume, title: "Click-to-Call", desc: "Let customers reach your sales team instantly from websites, ads, and apps.", gradient: "from-indigo-400 to-violet-600" },
        { icon: FaBell, title: "Voice Alerts", desc: "Send automated reminders, OTPs, and alerts via phone calls with high pickup rates.", gradient: "from-violet-500 to-indigo-700" },
        { icon: FaHeadset, title: "Support Center", desc: "Build a scalable helpdesk with call queues, transfers, and CRM integration.", gradient: "from-indigo-500 to-violet-700" },
        { icon: FaWaveSquare, title: "Conference Calling", desc: "Host HD audio conferences with PIN access, recording, and mute controls.", gradient: "from-indigo-400 to-violet-500" },
    ];

    const industries = [
        { name: "Healthcare", icon: FaHeartbeat },
        { name: "E-Commerce", icon: FaShoppingBag },
        { name: "Banking", icon: FaUniversity },
        { name: "Travel", icon: FaPlane },
        { name: "Real Estate", icon: FaBuilding },
        { name: "BPO / KPO", icon: FaUsers },
    ];

    return (
        <PageLayout title="Voice Solutions">

            {/* ═══ HERO SECTION ═══ */}
            <section
                ref={heroRef}
                onMouseMove={handleMouseMove}
                className="pb-20 relative min-h-[110vh] flex items-center overflow-hidden bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#172554]"
            >
                {/* Mouse Spotlight */}
                <div
                    className="pointer-events-none absolute inset-0 z-0 transition-opacity duration-500 opacity-80"
                    style={{
                        background: `radial-gradient(800px circle at ${mousePos.x}px ${mousePos.y}px, rgba(59, 130, 246, 0.25), transparent 40%)`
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

                {/* Grid Pattern */}
                <div
                    className="absolute inset-0 z-0 opacity-[0.06]"
                    style={{ backgroundImage: 'radial-gradient(#93c5fd 1px, transparent 1px)', backgroundSize: '32px 32px' }}
                />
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
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
                            {/* Badge */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-900/40 backdrop-blur-md mb-8 shadow-lg border border-[#3b82f6]/40 text-blue-50"
                            >
                                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                <span className="text-sm font-semibold tracking-wide">Next-Gen SMS Platform</span>
                            </motion.div>

                            {/* Headline */}
                            <h1 className="text-5xl md:text-7xl font-bold text-white leading-[1.1] mb-8">
                                {headlineWords.map((word, i) => (
                                    <motion.span
                                        key={i}
                                        initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                                        transition={{ duration: 0.5, delay: 0.4 + (i * 0.1), type: "spring", stiffness: 100 }}
                                        className={`inline-block mr-4 ${word === "SMS" || word === "Solutions" ? "bg-gradient-to-r from-[#93c5fd] via-[#dbeafe] to-[#60a5fa] bg-clip-text text-transparent" : ""}`}
                                    >
                                        {word}
                                    </motion.span>
                                ))}
                            </h1>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.2 }}
                                className="text-blue-100/80 text-xl mb-10 max-w-lg leading-relaxed"
                            >
                                Reach customers instantly with bulk SMS, OTP verification, marketing campaigns,
                                and real-time delivery tracking — all from one powerful platform.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 1.4 }}
                                className="flex flex-wrap gap-4 mb-16"
                            >
                                <ShineButton variant="primary">Try for Free <span className="text-lg">→</span></ShineButton>
                                <ShineButton variant="secondary">Talk to Expert</ShineButton>
                            </motion.div>

                            {/* Stats Row */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.6 }}
                                className="grid grid-cols-2 md:grid-cols-4 gap-4"
                            >
                                <CounterCard target={99} suffix="%" label="Delivery Rate" />
                                <CounterCard target={2} suffix="s" label="Avg OTP Time" />
                                <CounterCard target={500} suffix="+" label="Enterprise Clients" />
                                <CounterCard target={10} suffix="M+" label="Messages Sent" />
                            </motion.div>
                        </motion.div>

                        {/* RIGHT VIDEO / IMAGE */}
                        <motion.div
                            initial={{ opacity: 0, x: 60, scale: 0.9 }}
                            animate={{ opacity: 1, x: 0, scale: 1 }}
                            transition={{ duration: 0.8, type: "spring", stiffness: 100, delay: 0.4 }}
                            className="relative"
                        >
                            <TiltCard className="relative">
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl  border border-[#3b82f6]/30 ring-1 ring-[#3b82f6]/20">
                                    <img
                                        src="/my-project/public/assets/img/email.png"
                                        alt="SMS Solution"
                                        className="w-full h-82 object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent pointer-events-none" />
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
                                className="absolute -bottom-8 -left-8 bg-white backdrop-blur-xl px-5 py-4 rounded-2xl text-sm hidden md:flex items-center gap-3 border border-[#3b82f6]/30 shadow-2xl"
                            >
                                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                                    <FaShieldAlt className="text-blue-500" />
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">Trusted by 500+ Brands</p>
                                    <p className="text-blue-500 text-xs">Enterprise-grade security</p>
                                </div>
                            </motion.div>

                            {/* Floating Trending Badge */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1.4, type: "spring", stiffness: 200 }}
                                className="absolute -top-4 -right-4 bg-gradient-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-lg shadow-blue-500/25 hidden md:block"
                            >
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
                                        <FaCheck className="text-blue-600 text-xs" />
                                    </div>
                                    <div className="text-xs">
                                        <p className="text-gray-900 font-medium">Read</p>
                                        <p className="text-blue-500">Just now</p>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>

                <ScrollIndicator />
            </section>

            {/* ═══ FEATURES SECTION ═══ */}
            <section className="py-20 bg-white border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4">

                    {/* HEADING */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12"
                    >
                        Powerful Features for Seamless Communication
                    </motion.h2>

                    {/* GRID */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group bg-white border border-gray-200 p-6 rounded-2xl text-center shadow-sm hover:shadow-xl transition duration-300"
                            >

                                {/* ICON */}
                                <div className="flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white mx-auto mb-4 group-hover:scale-110 transition">
                                    <f.icon className="text-xl" />
                                </div>

                                {/* TITLE */}
                                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                                    {f.title}
                                </h3>

                                {/* DESC */}
                                <p className="text-sm text-gray-600">
                                    {f.desc}
                                </p>

                            </motion.div>
                        ))}

                    </div>
                </div>
            </section>

            {/* ═══ HOW IT WORKS SECTION ═══ */}
            <section className="py-20 bg-gradient-to-r from-blue-500 to-indigo-600">
                <div className="max-w-7xl mx-auto px-4">

                    {/* HEADING */}
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-16"
                    >
                        How It Works
                    </motion.h2>

                    {/* GRID */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 relative">

                        {howItWorks.map((h, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="relative group bg-white border border-gray-200 p-6 rounded-2xl text-center shadow-sm hover:shadow-xl transition duration-300"
                            >

                                {/* STEP NUMBER */}
                                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white mx-auto mb-4 text-lg font-bold shadow-md group-hover:scale-110 transition">
                                    {h.step}
                                </div>

                                {/* TITLE */}
                                <h3 className="font-semibold text-lg text-gray-900 mb-2">
                                    {h.title}
                                </h3>

                                {/* DESC */}
                                <p className="text-sm text-gray-600">
                                    {h.desc}
                                </p>

                                {/* CONNECTOR LINE (DESKTOP ONLY) */}
                                {i !== howItWorks.length - 1 && (
                                    <div className="hidden lg:block absolute top-7 right-[-50px] w-[100px] h-[2px] bg-gradient-to-r from-blue-400 to-indigo-500"></div>
                                )}

                            </motion.div>
                        ))}

                    </div>
                </div>
            </section>

        </PageLayout>
    );
}



import PageLayout from '@/Components/PageLayout';
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import "@fortawesome/fontawesome-free/css/all.min.css";
import {
    FaPaperPlane, FaChartLine, FaShieldAlt, FaGlobe,
    FaRocket, FaUsers, FaBell, FaCheck, FaLock,
    FaChevronDown, FaQuoteLeft, FaArrowRight, FaMobileAlt,
    FaSms, FaHeadset, FaDatabase, FaSyncAlt, FaCode,
    FaEnvelopeOpenText, FaRegClock,
    FaShoppingBag, FaUniversity, FaHeartbeat, FaGraduationCap, FaPlane, FaBuilding
} from "react-icons/fa";
// import {
//     FaPaperPlane, FaChartLine, FaShieldAlt, FaGlobe,
//     FaRocket, FaUsers, FaBell, FaCheck, FaLock,
//     FaChevronDown, FaQuoteLeft, FaArrowRight, FaMobileAlt,
//     FaSms, FaHeadset, FaDatabase, FaSyncAlt, FaCode,
//     FaEnvelopeOpenText, FaRegClock
// } from "react-icons/fa";

/* ════════════════════════════════════════
   3D TILT CARD
════════════════════════════════════════ */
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
        const cx = (e.clientX - rect.left) / rect.width - 0.5;
        const cy = (e.clientY - rect.top) / rect.height - 0.5;
        x.set(cx);
        y.set(cy);
    };

    const handleMouseLeave = () => {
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

/* ════════════════════════════════════════
   COUNTER CARD
════════════════════════════════════════ */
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
            className="group relative bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl text-center shadow-lg hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 overflow-hidden"
        >
            <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#3b82f6] via-[#60a5fa] to-[#3b82f6] p-[1.5px]">
                    <div className="w-full h-full bg-blue-900/90 rounded-2xl" />
                </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-br from-[#3b82f6]/20 to-[#1d4ed8]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-[#60a5fa] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-[#93c5fd] via-[#dbeafe] to-[#60a5fa] bg-clip-text text-transparent relative z-10">
                {count}{suffix}
            </p>
            <p className="text-sm text-blue-100 mt-2 font-medium relative z-10">{label}</p>
        </motion.div>
    );
}

/* ════════════════════════════════════════
   FLOATING BUBBLE
════════════════════════════════════════ */
function FloatingBubble({ icon: Icon, text, delay, x, y, duration = 20 }) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: [0, 0.95, 0.95, 0], scale: [0.8, 1, 1, 0.8], y: [0, -50, -100, -150] }}
            transition={{ duration, repeat: Infinity, delay, ease: "easeInOut" }}
            className="absolute hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-blue-800/50 backdrop-blur-md border border-[#3b82f6]/40 shadow-lg shadow-blue-500/20 text-sm text-blue-50 font-medium z-0"
            style={{ left: x, top: y }}
        >
            {Icon && <Icon className="text-[#93c5fd]" />}
            <span>{text}</span>
        </motion.div>
    );
}

/* ════════════════════════════════════════
   SCROLL INDICATOR
════════════════════════════════════════ */
function ScrollIndicator() {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
        >
            <span className="text-xs text-blue-200 tracking-widest uppercase">Scroll</span>
            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-6 h-10 border-2 border-[#3b82f6]/50 rounded-full flex justify-center pt-2"
            >
                <motion.div
                    animate={{ opacity: [1, 0.3, 1], y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    className="w-1.5 h-1.5 bg-[#3b82f6] rounded-full"
                />
            </motion.div>
        </motion.div>
    );
}

/* ════════════════════════════════════════
   SHINE BUTTON
════════════════════════════════════════ */
function ShineButton({ children, variant = "primary", className = "" }) {
    const base = "relative overflow-hidden px-8 py-4 rounded-xl font-semibold transition-all duration-300 ";
    const styles =
        variant === "primary"
            ? "bg-gradient-to-r from-[#3b82f6] to-[#2563eb] text-white shadow-lg shadow-blue-500/40 hover:shadow-blue-500/60 hover:scale-105 active:scale-95 "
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

/* ════════════════════════════════════════
   TESTIMONIAL CAROUSEL
════════════════════════════════════════ */
function TestimonialCarousel() {
    const testimonials = [
        {
            name: "Rahul Sharma",
            role: "CEO, TechStart India",
            text: "We switched to this SMS platform and saw a 40% boost in customer engagement. The delivery speed is unmatched!",
            avatar: "RS"
        },
        {
            name: "Priya Patel",
            role: "Marketing Head, RetailMax",
            text: "Bulk SMS campaigns have never been easier. The real-time analytics help us optimize on the fly.",
            avatar: "PP"
        },
        {
            name: "Amit Verma",
            role: "CTO, FinSecure",
            text: "OTP delivery is now under 2 seconds. Our users love the reliability and we love the security.",
            avatar: "AV"
        },
        {
            name: "Sneha Gupta",
            role: "Operations, E-Shop",
            text: "From order alerts to promotional blasts, everything just works. The API integration was seamless.",
            avatar: "SG"
        }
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
                        <FaQuoteLeft className="text-3xl text-blue-300 mx-auto mb-4" />
                        <p className="text-gray-700 text-lg leading-relaxed mb-6">{testimonials[index].text}</p>
                        <div className="flex items-center justify-center gap-3">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold">
                                {testimonials[index].avatar}
                            </div>
                            <div className="text-left">
                                <p className="font-bold text-gray-900">{testimonials[index].name}</p>
                                <p className="text-sm text-blue-600">{testimonials[index].role}</p>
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
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${i === index ? "bg-blue-600 w-8" : "bg-blue-200 hover:bg-blue-400"}`}
                    />
                ))}
            </div>
        </div>
    );
}

/* ════════════════════════════════════════
   FAQ ACCORDION
════════════════════════════════════════ */
function FaqAccordion() {
    const faqs = [
        { q: "What is bulk SMS and how does it work?", a: "Bulk SMS allows you to send thousands of text messages to multiple recipients instantly. Simply upload your contact list, compose your message, and hit send — our platform handles delivery across all networks." },
        { q: "How fast is OTP delivery?", a: "Our average OTP delivery time is under 2 seconds with a 99.9% success rate. We use direct operator connections to ensure lightning-fast delivery." },
        { q: "Can I track message delivery in real-time?", a: "Absolutely! Our dashboard provides real-time delivery reports, read receipts, click tracking, and detailed analytics to measure campaign performance." },
        { q: "Is there an API for developers?", a: "Yes, we offer a robust REST API with comprehensive documentation, SDKs for multiple languages, and webhook support for real-time status updates." },
        { q: "What security measures are in place?", a: "We use enterprise-grade encryption, 2FA authentication, IP whitelisting, and comply with TRAI regulations to ensure your data and messages are fully secure." },
        { q: "Do you support two-way messaging?", a: "Yes! You can receive replies, run polls, and engage in interactive conversations with your customers using our two-way SMS functionality." }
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
                        className="w-full flex items-center justify-between p-6 text-left hover:bg-blue-50/50 transition-colors"
                    >
                        <span className="font-semibold text-gray-900 pr-4">{faq.q}</span>
                        <motion.div
                            animate={{ rotate: openIndex === i ? 180 : 0 }}
                            transition={{ duration: 0.3 }}
                        >
                            <FaChevronDown className="text-blue-500 flex-shrink-0" />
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

/* ════════════════════════════════════════
   MAIN COMPONENT
════════════════════════════════════════ */
export default function SmsSolution() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const heroRef = useRef(null);

    const handleMouseMove = (e) => {
        if (!heroRef.current) return;
        const rect = heroRef.current.getBoundingClientRect();
        setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    const headlineWords = ["Powerful", "SMS", "Solutions", "for", "Modern", "Businesses"];

    const floatingBubbles = [
        { icon: FaSms, text: "SMS Sent", delay: 0, x: "10%", y: "80%", duration: 18 },
        { icon: FaCheck, text: "Delivered", delay: 3, x: "85%", y: "70%", duration: 22 },
        { icon: FaRegClock, text: "Instant", delay: 6, x: "5%", y: "50%", duration: 20 },
        { icon: FaShieldAlt, text: "Encrypted", delay: 9, x: "80%", y: "40%", duration: 19 },
        { icon: FaLock, text: "Secure", delay: 12, x: "15%", y: "30%", duration: 21 },
        { icon: FaRocket, text: "Launched", delay: 15, x: "90%", y: "20%", duration: 17 },
    ];

    const features = [
        { icon: FaPaperPlane, title: "Instant Delivery", desc: "Lightning-fast SMS delivery with direct operator routes and 99.9% uptime guarantee." },
        { icon: FaChartLine, title: "Real-Time Analytics", desc: "Track delivery rates, open rates, clicks, and conversions with our powerful dashboard." },
        { icon: FaShieldAlt, title: "Secure & Compliant", desc: "Enterprise-grade encryption, TRAI compliant, with 2FA and IP whitelisting support." },
        { icon: FaGlobe, title: "Global Reach", desc: "Send SMS to 200+ countries with local number support and multi-language capabilities." },
        { icon: FaDatabase, title: "Bulk Messaging", desc: "Upload millions of contacts and send personalized campaigns in seconds, not hours." },
        { icon: FaCode, title: "Developer API", desc: "Robust REST API with SDKs, webhooks, and comprehensive documentation for easy integration." },
    ];

    const howItWorks = [
        { step: "01", title: "Upload Contacts", desc: "Import your contact lists via CSV, Excel, or sync with your CRM seamlessly." },
        { step: "02", title: "Compose Message", desc: "Use our rich text editor, templates, and personalization tags to craft the perfect message." },
        { step: "03", title: "Schedule or Send", desc: "Send instantly or schedule for optimal delivery times based on timezone and user behavior." },
        { step: "04", title: "Track & Optimize", desc: "Monitor real-time delivery reports and analytics to continuously improve your campaigns." },
    ];

    const useCases = [
        { icon: FaLock, title: "OTP & Verification", desc: "Secure user logins with branded, instant OTP messages and verified sender IDs.", gradient: "from-blue-400 to-blue-600" },
        { icon: FaEnvelopeOpenText, title: "Marketing Campaigns", desc: "Run high-conversion promotional campaigns with personalized messaging at scale.", gradient: "from-blue-500 to-blue-700" },
        { icon: FaBell, title: "Transactional Alerts", desc: "Send order confirmations, payment receipts, and shipping updates automatically.", gradient: "from-blue-600 to-blue-800" },
        { icon: FaHeadset, title: "Customer Support", desc: "Enable two-way conversations, polls, and automated responses for better service.", gradient: "from-blue-400 to-blue-500" },
    ];

    const industries = [
        { name: "E-Commerce", icon: FaShoppingBag },
        { name: "Banking", icon: FaUniversity },
        { name: "Healthcare", icon: FaHeartbeat },
        { name: "Education", icon: FaGraduationCap },
        { name: "Travel", icon: FaPlane },
        { name: "Real Estate", icon: FaBuilding },
    ];

    return (
        <PageLayout title="SMS Solution">

            {/* ════════════════════════════════════════
                HERO SECTION
            ════════════════════════════════════════ */}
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
                                <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-blue-900/30 border border-[#3b82f6]/30 ring-1 ring-[#3b82f6]/20">
                                    <img
                                        src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b?w=800&q=80"
                                        alt="SMS Solution"
                                        className="w-full h-auto object-cover"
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

            {/* ════════════════════════════════════════
                FEATURES SECTION
            ════════════════════════════════════════ */}
            <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
                <motion.div
                    className="absolute top-10 left-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30"
                    animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
                    transition={{ duration: 10, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-10 right-10 w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-30"
                    animate={{ x: [0, -15, 0], y: [0, -20, 0] }}
                    transition={{ duration: 12, repeat: Infinity }}
                />

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">
                            <FaRocket className="text-xs" />
                            Powerful Features
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Why Choose Our SMS Platform?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Everything you need to scale your communication, engage customers, and drive results — all in one place.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {features.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, type: "spring", stiffness: 200 }}
                                whileHover={{ y: -10, scale: 1.02 }}
                                className="group relative bg-white p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-blue-700/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                <motion.div
                                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                                    transition={{ duration: 0.5 }}
                                    className="w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-500 to-blue-700 text-white text-2xl mb-6 shadow-lg shadow-blue-500/30"
                                >
                                    <item.icon />
                                </motion.div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════
                HOW IT WORKS
            ════════════════════════════════════════ */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">
                            <FaSyncAlt className="text-xs" />
                            Simple Process
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">How It Works</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Get started with SMS marketing in four simple steps. No technical expertise required.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-4 gap-8 relative">
                        {/* Connecting line */}
                        <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-blue-200 via-blue-400 to-blue-200" />

                        {howItWorks.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, type: "spring", stiffness: 200 }}
                                className="relative text-center"
                            >
                                <motion.div
                                    whileHover={{ scale: 1.1, rotate: 5 }}
                                    className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white text-2xl font-bold shadow-xl shadow-blue-500/30 mb-6 relative z-10"
                                >
                                    {item.step}
                                </motion.div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════
                USE CASES
            ════════════════════════════════════════ */}
            <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
                <motion.div
                    className="absolute top-20 right-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl"
                    animate={{ scale: [1, 1.2, 1], x: [0, -15, 0] }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                    className="absolute bottom-20 left-20 w-64 h-64 bg-blue-200/30 rounded-full blur-3xl"
                    animate={{ scale: [1.2, 1, 1.2], x: [0, 15, 0] }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                />

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">
                            <FaRocket className="text-xs" />
                            Use Cases
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">What You Can Do</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            From OTPs to marketing blasts, our platform covers every SMS need your business has.
                        </p>
                    </motion.div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {useCases.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, type: "spring", stiffness: 200, damping: 20 }}
                                className="group relative"
                            >
                                <motion.div
                                    whileHover={{ y: -12, scale: 1.03 }}
                                    className="relative p-8 rounded-3xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden h-full"
                                >
                                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
                                    <div className={`absolute -top-10 -right-10 w-32 h-32 bg-blue-400 opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity duration-500`} />
                                    <motion.div
                                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                                        transition={{ duration: 0.5 }}
                                        className={`w-16 h-16 flex items-center justify-center rounded-2xl bg-gradient-to-r ${item.gradient} text-white text-2xl mb-6 shadow-lg`}
                                    >
                                        <item.icon />
                                    </motion.div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">{item.title}</h3>
                                    <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                                    <motion.div
                                        className="absolute bottom-6 right-6 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                        whileHover={{ x: 3 }}
                                    >
                                        <FaArrowRight className="text-blue-600 text-xs" />
                                    </motion.div>
                                    <div className="absolute top-6 right-6 text-5xl font-bold text-gray-100 group-hover:text-gray-200 transition-colors select-none">
                                        0{i + 1}
                                    </div>
                                </motion.div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════
                INDUSTRIES
            ════════════════════════════════════════ */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">
                            <FaGlobe className="text-xs" />
                            Industries
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Trusted Across Industries</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Businesses of all sizes and sectors rely on our SMS solutions to connect with their customers.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {industries.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                whileHover={{ y: -8, scale: 1.05 }}
                                className="group flex flex-col items-center p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300"
                            >
                                <motion.div
                                    whileHover={{ rotate: 360 }}
                                    transition={{ duration: 0.6 }}
                                    className="w-14 h-14 rounded-xl bg-gradient-to-r from-blue-500 to-blue-700 flex items-center justify-center text-white text-xl mb-3 shadow-lg shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow"
                                >
                                    <item.icon />
                                </motion.div>
                                <p className="font-semibold text-gray-900 text-sm">{item.name}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════
                TESTIMONIALS
            ════════════════════════════════════════ */}
            <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-blue-50 relative overflow-hidden">
                <motion.div
                    className="absolute top-10 left-10 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl"
                    animate={{ x: [0, 20, 0], y: [0, 15, 0] }}
                    transition={{ duration: 12, repeat: Infinity }}
                />
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">
                            <FaUsers className="text-xs" />
                            Testimonials
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Loved by Businesses</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            See what our clients have to say about their experience with our SMS platform.
                        </p>
                    </motion.div>
                    <TestimonialCarousel />
                </div>
            </section>

            {/* ════════════════════════════════════════
                FAQ SECTION
            ════════════════════════════════════════ */}
            <section className="py-24 bg-white relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">
                            <FaChevronDown className="text-xs" />
                            FAQ
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">
                            Got questions? We've got answers. If you don't find what you're looking for, reach out to our team.
                        </p>
                    </motion.div>
                    <FaqAccordion />
                </div>
            </section>

            {/* ════════════════════════════════════════
                CTA SECTION
            ════════════════════════════════════════ */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-700 to-blue-800" />
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-blue-700 via-blue-600 to-blue-800 opacity-50"
                    animate={{ x: ["0%", "100%", "0%"] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                    className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"
                    animate={{ y: [0, -20, 0], x: [0, 10, 0] }}
                    transition={{ duration: 5, repeat: Infinity }}
                />
                <motion.div
                    className="absolute bottom-10 right-10 w-32 h-32 bg-white/10 rounded-full blur-xl"
                    animate={{ y: [0, 20, 0], x: [0, -10, 0] }}
                    transition={{ duration: 6, repeat: Infinity }}
                />

                <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-bold text-white mb-6"
                    >
                        Ready to Transform Your Communication?
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto"
                    >
                        Join 500+ businesses already using our SMS platform to engage customers, boost conversions, and scale faster.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-4"
                    >
                        <motion.button
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-4 bg-white text-blue-600 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transition-shadow"
                        >
                            Get Started Now →
                        </motion.button>
                        <motion.button
                            whileHover={{ scale: 1.08 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-4 bg-white/10 border border-white/30 text-white rounded-xl font-bold text-lg backdrop-blur-sm hover:bg-white/20 transition-colors"
                        >
                            Schedule a Demo
                        </motion.button>
                    </motion.div>
                </div>
            </section>

        </PageLayout>
    );
}




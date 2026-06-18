import { Link, usePage } from "@inertiajs/react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Home, ChevronRight, Sparkles } from "lucide-react";
import { useRef, useState } from "react";

/* ───── Magnetic Pill ───── */
function MagneticPill({ children, className, href }) {
    const ref=useRef(null);

    const x=useMotionValue(0);
    const y=useMotionValue(0);

    const rotateX=useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
        stiffness: 150,
        damping: 15,
    });

    const rotateY=useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
        stiffness: 150,
        damping: 15,
    });

    const handleMove=(e) => {
        if (!ref.current) return;
        const rect=ref.current.getBoundingClientRect();

        const px=(e.clientX-rect.left)/rect.width-0.5;
        const py=(e.clientY-rect.top)/rect.height-0.5;

        x.set(px);
        y.set(py);
    };

    const reset=() => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMove}
            onMouseLeave={reset}
            style={{
                rotateX,
                rotateY,
                transformPerspective: 600,
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className={`relative inline-flex items-center gap-2 px-4 py-2 rounded-full cursor-pointer ${className}`}
        >
            {href? <Link href={href}>{children}</Link>:children}
        </motion.div>
    );
}

/* ───── Active Pill ───── */
function ActivePill({ label }) {
    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative px-5 py-2 rounded-full font-semibold text-white
                       bg-gradient-to-r from-indigo-500 via-blue-500 to-purple-500
                       shadow-lg overflow-hidden"
        >
            <motion.div
                className="absolute inset-0 bg-white/30 skew-x-[-20deg]"
                animate={{ x: ["-150%", "150%"] }}
                transition={{ duration: 2.5, repeat: Infinity }}
            />
            <span className="relative flex items-center gap-1">
                <Sparkles className="w-4 h-4" />
                {label}
            </span>
        </motion.div>
    );
}

/* ───── Separator ───── */
function Separator() {
    return (
        <motion.div
            className="flex items-center justify-center w-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
        >
            <ChevronRight className="w-4 h-4 text-gray-400" />
        </motion.div>
    );
}

/* ───── Main Breadcrumb ───── */
export default function Breadcrumb() {
    const { url }=usePage();
    const containerRef=useRef(null);
    const [hover, setHover]=useState(false);
    const [mouse, setMouse]=useState({ x: 0, y: 0 });

    const paths=url.split("?")[0].split("/").filter(Boolean);

    const format = (t) => {
    const specialWords = [ "rcs",
        "sms",
        "otp",
        "api",
        "ai",
        "bfsi",
        "cpa",
        "cpl",
        'qr','smtp'];

    return t
        .replace(/-/g, " ")
        .replace(/_/g, " ")
        .split(" ")
        .map((word) => {
            if (specialWords.includes(word.toLowerCase())) {
                return word.toUpperCase();
            }

            return word.charAt(0).toUpperCase() + word.slice(1);
        })
        .join(" ");
};
      


    // const format=(t) =>
    //     t.replace(/-/g, " ")
    //         .replace(/_/g, " ")
    //         .replace(/\b\w/g, (l) => l.toUpperCase());

    return (
        <nav className="w-full  py-3 sticky top-0 z-5">
            <motion.div
                ref={containerRef}
                onMouseMove={(e) => {
                    const rect=containerRef.current.getBoundingClientRect();
                    setMouse({
                        x: e.clientX-rect.left,
                        y: e.clientY-rect.top,
                    });
                }}
                onMouseEnter={() => setHover(true)}
                onMouseLeave={() => setHover(false)}
                className="relative backdrop-blur-2xl bg-white/60 border border-white/30
                            rounded-3xl px-5 py-4 overflow-hidden"
            >
                {/* Glow background */}
                <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-400/20 blur-3xl rounded-full" />
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-400/20 blur-3xl rounded-full" />

                {/* Cursor glow */}
                {hover&&(
                    <div
                        className="absolute pointer-events-none w-[200px] h-[200px] rounded-full"
                        style={{
                            left: mouse.x-100,
                            top: mouse.y-100,
                            background:
                                "radial-gradient(circle, rgba(99,102,241,0.15), transparent 70%)",
                        }}
                    />
                )}

                <ol className="flex items-center flex-wrap gap-2 relative z-10 text-sm">
                    {/* HOME */}
                    <li>

                        <MagneticPill
                            href="/"
                            className="bg-blue-50 border border-blue-100 text-blue-600 font-medium d-block "
                        >

                            <Home className="w-6 h-6" />
                        </MagneticPill>
                    </li>

                    {paths.map((p, i) => {
                        const isLast=i===paths.length-1;
                        const link="/"+paths.slice(0, i+1).join("/");
                        const label=format(p);

                        return (
                            <li key={i} className="flex items-center gap-2">
                                <Separator />

                                {isLast? (
                                    <ActivePill label={label} />
                                ):(
                                    <MagneticPill
                                        href={link}
                                        className="bg-white/70 border border-gray-200 text-gray-600
                                                   hover:bg-white hover:text-blue-600 shadow-sm"
                                    >
                                        {label}
                                    </MagneticPill>
                                )}
                            </li>
                        );
                    })}
                </ol>
            </motion.div>
        </nav>
    );
}

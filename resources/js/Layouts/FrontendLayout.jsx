import { useEffect } from "react";
import { FaWhatsapp } from "react-icons/fa";

import { motion } from "framer-motion";


export default function FrontendLayout({ children, hideWhatsApp,hidePopupJurney }) {


    return (
        <>

            {children}

            {!hideWhatsApp&&(
                <a
                    href="https://wa.me/9999107492"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="fixed bottom-24 md:right-[26px] right-[27px] z-50 group"
                >
                    {/* Pulse effect */}
                    <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>

                    {/* Main button */}
                    <span className="relative flex items-center justify-center h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-2xl transition-transform duration-300 group-hover:scale-110">
                       <FaWhatsapp className="text-2xl" />
                    </span>

                    {/* Tooltip */}
                    <span className="absolute right-16 top-1/2 -translate-y-1/2 scale-0 group-hover:scale-100 transition bg-black text-white text-xs px-3 py-1 rounded-md whitespace-nowrap">
                        Chat with us
                    </span>
                </a>
            )}

            {!hidePopupJurney && (
                 <div className="grid lg:grid-cols-2 gap-10">



                <motion.div
                    className="hidden lg:block fixed left-10 bottom-4 -translate-y-1/2 z-40"
                    animate={{
                        y: [0, -20, 0],
                        rotate: [0, 2, 0, -2, 0],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                >
                    <motion.img
                        src="/assets/img/Serving Best Marketing.png"
                        alt="Marketing"
                        className="w-[140px] drop-shadow-2xl cursor-pointer opacity-85"
                        whileHover={{
                            scale: 1.05,
                            rotate: 2,
                        }}
                        transition={{
                            duration: 0.3,
                        }}
                    />
                </motion.div>

            </div>
            )}
        </>
    );
}

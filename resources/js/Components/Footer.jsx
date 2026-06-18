import React from "react";
import { motion } from "framer-motion";
import "@fortawesome/fontawesome-free/css/all.min.css";
import { Link, usePage } from "@inertiajs/react";

const products = [
    {
        name: "WhatsApp Business API",
        link: "/whatsapp-business-api",
    },
    {
        name: "Voice Call Solutions",
        link: "/voice-call",
    },
    {
        name: "Affiliate Campaigns",
        link: "/affiliate-campaigns",
    },
    {
        name: "SMTP Mail Solution",
        link: "/smtp-mail",
    },
    {
        name: "Lead Generation",
        link: "/lead-generation",
    },
];

const topLinks = [
    {
        name: "About Us",
        href: "/about-us",
    },
    {
        name: "Blog",
        href: "/blog",
    },
    {
        name: "Contact Us",
        href: "/contact-us",
    },
    {
        name: "DLT Guideline",
        href: "/dlt-guideline",
    },
    {
        name: "Integrations",
        href: "/integrations",
    },
];

const socialLinks = [
    {
        icon: "fab fa-facebook-f",
        color: "hover:bg-[#1877F2] hover:shadow-blue-500/40",
        link: "https://www.facebook.com/gtechwebmarketing/",
    },
    {
        icon: "fab fa-x-twitter",
        color: "hover:bg-black hover:shadow-black/40",
        link: "https://x.com/gtechweb123",
    },
    {
        icon: "fab fa-youtube",
        color: "hover:bg-[#FF0000] hover:shadow-red-500/40",
        link: "https://www.youtube.com/@gtechwebmarketing",
    },
    {
        icon: "fab fa-linkedin-in",
        color: "hover:bg-[#0A66C2] hover:shadow-blue-500/40",
        link: "https://www.linkedin.com/company/gtechwebmarketing/",
    },
    {
        icon: "fab fa-instagram",
        color:
            "hover:bg-gradient-to-tr hover:from-pink-500 hover:via-yellow-400 hover:to-purple-600 hover:shadow-pink-500/40",
        link: "https://www.instagram.com/gtechwebmarketing",
    },
];


// const defaultStamps = [
//     {
//         img: "/assets/img/stamps/1.png",
//         link: "/about-us#certificate",
//     },
//     {
//         img: "/assets/img/stamps/2.png",
//         link: "/about-us#certificate",
//     },
//     {
//         img: "/assets/img/stamps/ISO Stamp.png",
//         link: "/about-us#certificate",
//     },
//     {
//         img: "/assets/img/stamps/3.png",
//         link: "/about-us#certificate",
//     },
//     {
//         img: "/assets/img/stamps/4.png",
//         link: "/about-us#certificate",
//     },
//     {
//         img: "/assets/img/stamps/5.png",
//         link: "/about-us#certificate",
//     },
// ];





export default function Footer() {
    const { settings } = usePage().props;

    

    //  const stampsData =
    //     settings?.stamps?.length > 0 ? settings.stamps : defaultStamps;

    //     console.log("STAMPS:", settings?.stamps);

    
const getImage = (img, fallback) => {
    if (!img || img.trim() === "") return fallback;

    if (img.startsWith("settings/")) {
        return `/storage/${img}`;
    }

    return img;
};

const stampsData = [
    {
        img: getImage(settings?.stamp1, "/assets/img/stamps/1.png"),
        link: "/about-us#certificate",
    },
    {
        img: getImage(settings?.stamp2, "/assets/img/stamps/2.png"),
        link: "/about-us#certificate",
    },
    {
        img: getImage(settings?.stamp3, "/assets/img/stamps/ISO Stamp.png"),
        link: "/about-us#certificate",
    },
    {
        img: getImage(settings?.stamp4, "/assets/img/stamps/3.png"),
        link: "/about-us#certificate",
    },
    {
        img: getImage(settings?.stamp5, "/assets/img/stamps/4.png"),
        link: "/about-us#certificate",
    },
    {
        img: getImage(settings?.stamp6, "/assets/img/stamps/5.png"),
        link: "/about-us#certificate",
    },
];

    return (
        <footer className="relative overflow-hidden bg-white pt-24 text-gray-800">

            {/* BACKGROUND */}
            <div className="absolute inset-0 overflow-hidden">

                <motion.div
                    animate={{ x: [0, 120, 0], y: [0, 60, 0] }}
                    transition={{
                        duration: 12,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -top-40 -left-40 h-[500px] w-[500px] rounded-full bg-cyan-200/20 blur-[120px]"
                />

                <motion.div
                    animate={{ x: [0, -100, 0], y: [0, -60, 0] }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="absolute -bottom-40 -right-40 h-[500px] w-[500px] rounded-full bg-blue-200/40 blur-[120px]"
                />

                {/* WAVE */}
                <motion.div
                    animate={{ x: [0, 40, 0] }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute bottom-0 left-0 w-full opacity-20"
                >
                    <svg
                        viewBox="0 0 1440 320"
                        className="w-full"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path
                            fill="url(#waveGradient)"
                            d="M0,224L80,218.7C160,213,320,203,480,186.7C640,171,800,149,960,154.7C1120,160,1280,192,1360,208L1440,224L1440,320L0,320Z"
                        />

                        <defs>
                            <linearGradient id="waveGradient">
                                <stop stopColor="#06b6d4" />
                                <stop offset="1" stopColor="#2563eb" />
                            </linearGradient>
                        </defs>
                    </svg>
                </motion.div>
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-4">

                <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-2 lg:grid-cols-4">

                    {/* ABOUT */}
                    <div>
                        <a href="/" className="inline-block">
                            <img
                                src="/assets/img/logo.png"
                                alt="Logo"
                                className="mb-4 h-auto w-44 object-contain"
                            />
                        </a>

                        <p className="leading-relaxed text-gray-600 font-semibold text-justify hyphens-auto">
                            {settings?.footer_about ||
                                "Everyday is a new day for us and we work really hard to satisfy our customers everywhere."}

                            {/* Everyday is a new day for us and we work really hard to satisfy
                            our customers everywhere. */}
                            <br />
                            <span className="mt-2 block font-semibold text-gray-800 text-md">
                                <span className="italic text-sm">A Venture of</span> <br />
                                G Tech Web Marketing Pvt. Ltd.
                            </span>
                        </p>

                        {/* SOCIAL */}
                        <div className="mt-8 flex flex-wrap gap-3">

                            {socialLinks.map((item, index) => {
                            const link =
                                settings?.social_links?.[item.key] || item.link; 

                            return (
                                <a
                                    key={index}
                                    href={link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`group flex h-8 w-8 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow transition-all duration-500 hover:scale-110 ${item.color}`}
                                >
                                    <i  className={`${item.icon} text-md text-gray-700 group-hover:text-white`}></i>
                                </a>
                            );
                        })}


                            {/* {socialLinks.map((social, index) => (
                                
                                <a
                                    key={index}
                                    href={social.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`group flex h-8 w-8 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow transition-all duration-500 hover:scale-110 ${social.color}`}
                                >
                                    <i
                                        className={`${social.icon} text-md text-gray-700 group-hover:text-white`}
                                    ></i>
                                </a>
                            ))} */}
                        </div>
                    </div>

                    {/* PRODUCTS */}
                    <div>
                        <h4 className="mb-6 text-2xl font-bold text-gray-800">
                            Our Products
                        </h4>
                        <ul className="space-y-5">
                            {products.map((item, index) => (
                                <li key={index}>

                                    <Link
                                        href={item.link}
                                        className="group flex items-center gap-3 font-semibold text-md text-gray-600 transition-all duration-300 hover:text-blue-600"
                                    >
                                        <i className="fas fa-arrow-right text-xs transition-all duration-300 group-hover:translate-x-1"></i>

                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* LINKS */}
                    <div>
                        <h4 className="mb-6 text-2xl font-bold text-gray-800">
                            Top Links
                        </h4>

                        <ul className="space-y-5">
                            {topLinks.map((item, index) => (
                                <li key={index}>
                                    <Link
                                        href={item.href}
                                        className="group flex items-center gap-3 font-semibold text-md text-gray-600 transition-all duration-300 hover:text-blue-600"
                                    >
                                        <i className="fas fa-arrow-right text-xs transition-all duration-300 group-hover:translate-x-1"></i>

                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* CONTACT */}
                    <div>
                        <h4 className="mb-6 text-2xl font-bold text-gray-800">
                            Contact
                        </h4>

                        <ul className="space-y-3">

                            {/* PHONE */}
                            <li>

                                <div className="flex items-center gap-4">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg">
                                        <i className="fas fa-phone-alt text-lg rotate-90"></i>
                                    </div>

                                    <div>
                                        <p className="mb-1 text-[0.96rem] font-medium text-gray-700">
                                            Call Us
                                        </p>

                                        <a
                                            href={`tel:${settings?.contact_phone || "+919810699052"}`}
                                            className="text-[0.96rem] font-semibold text-gray-700 transition hover:text-blue-600"
                                        >
                                            {settings?.contact_phone || "+91-9810699052"}
                                        </a>
                                    </div>

                                </div>

                            </li>


                            {/* EMAIL */}
                            <li >

                                <div className="flex items-center gap-4">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-lg">
                                        <i className="fas fa-envelope text-lg"></i>
                                    </div>

                                    <div>
                                        <p className="mb-1 text-[0.96rem] font-medium text-gray-600">
                                            Email
                                        </p>

                                        <a
                                            href={`mailto:${settings?.contact_email || "info@bulksmsshop.in"}`}
                                            className="text-[0.96rem] font-semibold text-gray-700 transition hover:text-blue-600"
                                        >
                                            {settings?.contact_email || "info@bulksmsshop.in"}
                                        </a>
                                    </div>

                                </div>


                            </li>

                            {/* ADDRESS */}
                            <li className="flex items-start gap-4">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">
                                    <i className="fas fa-map-marker-alt text-lg"></i>
                                </div>

                                <div>
                                    <p className="mb-1 text-[0.96rem] font-medium text-gray-600">
                                        Address
                                    </p>

                                    <a
                                        href={`https://maps.google.com/?q=${encodeURIComponent(
                                            settings?.address || "A-19A , 3rd Flr, Mayapuri Industrial Area, Delhi"
                                        )}`}
                                        rel="noopener noreferrer"
                                        target="_blank"
                                        className="text-[0.96rem] font-semibold leading-relaxed text-gray-800 hover:text-blue-600 transition"
                                    >
                                        {/* G Tech Web Marketing Pvt. Ltd.
                                        <br /> */}
                                        <span className="text-[0.96rem] text-gray-700 whitespace-nowrap">
                                            {settings?.address ? (
                                                <>
                                                    {settings.address.split("Ph - II")[0]}
                                                    <br />
                                                    Ph - II{settings.address.split("Ph - II")[1]}
                                                </>
                                            ) : (
                                                <>
                                                    A-19A , 3rd Flr, Mayapuri Industrial Area,
                                                    <br />
                                                    Ph - II, Delhi 110064,
                                                    INDIA
                                                </>
                                            )}
                                            {/* A-19A , 3rd Flr, Mayapuri Industrial Area, <br />Ph - II, Delhi 110064, INDIA */}
                                        </span>
                                    </a>
                                </div>

                            </li>

                        </ul>
                    </div>
                </div>
            </div>

            {/* BOTTOM */}
            <div className="relative z-10 border-t border-gray-200 bg-white/70 py-6 backdrop-blur-xl">

                <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm text-gray-600 lg:flex-row">

                    <p>
                        {settings?.copyright_text ? (
                                <span
                                    dangerouslySetInnerHTML={{
                                        __html: settings.copyright_text.replace(
                                            "G Tech Web Marketing",
                                            `<a href="https://www.gtechwebmarketing.com/" target="_blank" rel="noopener noreferrer" class="text-blue-500 hover:underline">G Tech Web Marketing</a>`
                                        ),
                                    }}
                                />
                            
                        ) : (
                            <>
                                © {new Date().getFullYear()}{" "}
                                <a
                                    href="https://www.gtechwebmarketing.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-blue-500 hover:underline"
                                >
                                    G Tech Web Marketing
                                </a>
                                . All Rights Reserved.
                            </>
                        )}



                        {/* © {new Date().getFullYear()} <a href="https://www.gtechwebmarketing.com/" className="text-blue-500 hover:underline">G Tech Web Marketing</a>. All Rights Reserved. */}
                    </p>


                    <div className="flex gap-4">
                    {stampsData.map((item, index) => (
                        <a key={index} href={item.link}>
                            <img
                                src={item.img}
                                className="h-12 w-12 opacity-70 hover:opacity-100 transition cursor-pointer"
                            />
                        </a>
                    ))}
                </div>

                    {/* <div className="flex gap-4">
                        <a href="/about-us#certificate">
                            <img src="/assets/img/stamps/1.png" className="h-12 w-12 opacity-70 hover:opacity-100 transition cursor-pointer" />
                        </a>
                        <a href="/about-us#certificate">
                            <img src="/assets/img/stamps/2.png" className="h-12 w-12 opacity-70 hover:opacity-100 transition cursor-pointer" />
                        </a>
                        <a href="/about-us#certificate">
                            <img src="/assets/img/stamps/ISO Stamp.png" className="h-12 w-12 opacity-70 hover:opacity-100 transition cursor-pointer" />
                        </a>

                        <a href="/about-us#certificate">
                            <img src="/assets/img/stamps/3.png" className="h-12 w-12 opacity-70 hover:opacity-100 transition cursor-pointer" />
                        </a>


                        <a href="/about-us#certificate">
                            <img src="/assets/img/stamps/4.png" className="h-12 w-12 opacity-70 hover:opacity-100 transition cursor-pointer" />
                        </a>
                        <a href="/about-us#certificate">
                            <img src="/assets/img/stamps/5.png" className="h-12 w-12 opacity-70 hover:opacity-100 transition cursor-pointer" />
                        </a>
                    </div> */}

                    <div className="flex items-center gap-6">

                        <Link href="/terms-conditions" className="transition hover:text-blue-600">
                            Terms & Conditions
                        </Link>

                        <Link href="/privacy-policy" className="transition hover:text-blue-600">
                            Privacy Policy
                        </Link>

                        {/* <Link href="/sitemap" className="transition hover:text-blue-600">
                            Sitemap
                        </Link> */}
                    </div>


                </div>
            </div>
        </footer>
    );
}

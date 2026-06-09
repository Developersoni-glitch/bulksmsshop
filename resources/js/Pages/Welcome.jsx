import { Head, Link } from '@inertiajs/react';
import { useState, useEffect } from 'react';
// import "@fortawesome/fontawesome-free/css/all.min.css";
import Navbar from "@/Components/Navbar";
import Settings from "@/Components/Settings";
import DemosSection from "@/Components/DemosSection";
import FeaturesSection from "@/Components/FeaturesSection";
import WidgetsSection from "@/Components/WidgetsSection";
import Testimonials from "@/Components/Testimonials";
import Frequently from "@/Components/Frequently";
import LibrarySection from "@/Components/LibrarySection";
import TeamsSection from '@/Components/TeamSection';
import CTA from "@/Components/CTA";
import Footer from "@/Components/Footer";
import BrandSlider from "@/Components/BrandSlider";
import {
    FaSms, FaWhatsapp, FaEnvelope, FaPhoneAlt,
    FaRobot, FaCloudUploadAlt, FaServer, FaBroadcastTower,
    FaBell, FaPaperPlane, FaComments, FaHeadset,
    FaMobileAlt, FaWifi, FaLock, FaChartLine,
    FaUserShield, FaDatabase, FaGlobe, FaSyncAlt,
    FaSignal, FaMailBulk, FaUser,
} from "react-icons/fa";
import FAQ from '@/Components/Frequently';
import ProductSlider from '@/Components/ProductSlider';
import PinnacleSection from '@/Components/PinnacleSection';
// import WhyChoose from '@/Components/WhyChoose';
import AboutSection from '@/Components/AboutSection';
import LatestBlog from '@/Components/LatestBlog';
import PageLayout from '@/Components/PageLayout';



/*  MAIN PAGE */
export default function Welcome() {

    //  BIG (7 icons)
    const bigIcons=[
        FaLock, FaChartLine, FaUserShield,
        FaDatabase, FaGlobe, FaSyncAlt, FaSignal, FaMailBulk

    ];

    //  MEDIUM (7 icons)
    const mediumIcons=[
        FaBell, FaPaperPlane,
        FaComments, FaHeadset, FaMobileAlt, FaMailBulk
    ];

    // SMALL (7 icons)
    const smallIcons=[

        FaSms,
        FaLock, FaUser, FaBell
    ];


    return (
        <>
            <PageLayout title="Bulk SMS Marketing in Delhi | Transactional SMS Provider in Delhi | OTP Service in Delhi ">
                <div className="min-h-screen bg-white  text-black">
                    {/* <Navbar /> */}

                    {/* MAIN */}
                    <div className="hidden md:flex items-center justify-center min-h-screen relative overflow-hidden mb-20">

                        <div className="relative w-full min-h-screen flex items-center pt-20">

                            {/* ================= BACKGROUND ================= */}
                            <div className="absolute inset-0 z-0 overflow-hidden">

                                {/* base color */}
                                <div className="absolute inset-0 bg-[#dbedfe]" />

                                {/* gradient glow layer */}
                                <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-[#dbedfe] to-white/40" />

                                {/* animated glow blobs */}
                                <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-white/50 blur-[120px] rounded-full animate-pulse" />
                                <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-blue-300/30 blur-[140px] rounded-full animate-pulse" />
                                <div className="absolute top-1/2 left-1/3 w-[400px] h-[400px] bg-white/30 blur-[100px] rounded-full animate-bounce" />

                                {/* TOP FADE BLEND */}
                                <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white to-transparent" />

                                {/* ================= ANIMATED WAVES ================= */}
                                <div className="absolute bottom-0 left-0 w-full opacity-40">
                                    <svg
                                        viewBox="0 0 1440 320"
                                        className="w-full animate-[wave_10s_linear_infinite]"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                    >
                                        <path
                                            fill="#ffffff"
                                            d="M0,160L80,165.3C160,171,320,181,480,176C640,171,800,149,960,154.7C1120,160,1280,192,1360,208L1440,224L1440,320L0,320Z"
                                        />
                                    </svg>
                                </div>

                            </div>

                            {/* ================= ORBIT SYSTEM ================= */}
                            <div className="absolute inset-0 flex items-center justify-center z-0">

                                {/* BIG ORBIT */}
                                <div
                                    className="orbit-circle big animate-orbit opacity-30 hidden md:block"
                                    style={{ "--duration-orbit": "90s" }}
                                >
                                    <div className="rotator">
                                        {bigIcons.map((Icon, i) => (
                                            <OrbitItem key={i} angle={i*45} radius={620}>
                                                <Icon />
                                            </OrbitItem>
                                        ))}
                                    </div>
                                </div>

                                {/* MEDIUM ORBIT */}
                                <div
                                    className="orbit-circle medium animate-orbit-reverse opacity-50 hidden sm:block"
                                    style={{ "--duration-orbit": "70s" }}
                                >
                                    <div className="rotator">
                                        {mediumIcons.map((Icon, i) => (
                                            <OrbitItem key={i} angle={i*60} radius={450}>
                                                <Icon />
                                            </OrbitItem>
                                        ))}
                                    </div>
                                </div>

                                {/* SMALL ORBIT */}
                                <div
                                    className="orbit-circle small animate-orbit opacity-70"
                                    style={{ "--duration-orbit": "50s" }}
                                >
                                    <div className="rotator">
                                        {smallIcons.map((Icon, i) => (
                                            <OrbitItem key={i} angle={i*90} radius={300}>
                                                <Icon />
                                            </OrbitItem>
                                        ))}
                                    </div>
                                </div>

                            </div>

                            {/* ================= MAIN CONTENT ================= */}
                            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">

                                <div className="grid lg:grid-cols-2 gap-12 items-center">

                                    {/* LEFT */}
                                    <div>
                                        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                            Reliable High Volume <span className="text-blue-600">Bulk SMS</span> Text Messaging  <br />
                                            for Businesses <span className="text-sky-600">& Organizations</span>
                                        </h1>

                                        <p className="text-gray-600 mb-8 text-lg max-w-lg">
                                            Endless solutions to meet your marketing goals. Global solutions for businesses that aim to be the pioneer.
                                        </p>

                                        <div className="flex flex-wrap gap-4 mb-10">
                                            <Link href="/contact-us"
                                                className="px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold shadow-md hover:scale-105 transition">
                                                Get Started →
                                            </Link>

                                            {/* <a href="/contact-us"
                                                className="px-6 py-3 bg-white border border-gray-200 rounded-xl font-semibold hover:border-blue-600 hover:text-blue-600 transition">
                                                Play Now
                                            </a> */}
                                        </div>

                                        {/* STATS */}
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                                            <CounterCard target={551} label="Completed Projects" />
                                            <CounterCard target={3545} label="Satisfied Customers" />
                                            <CounterCard target={7} suffix="M+" label="Leads Delivered" />
                                            <CounterCard target={17} label="Years of Experience" />
                                        </div>

                                    </div>

                                    {/* RIGHT */}
                                    <div className="relative">

                                        <video
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            className="w-full rounded-3xl shadow-2xl border border-white/40"
                                        >
                                            <source src="/videos/main_banner video (2).mp4" />
                                        </video>

                                        <div className="absolute -bottom-5 -left-5 bg-white/90 backdrop-blur px-4 py-3 rounded-xl text-sm shadow-lg border border-white hidden md:block">
                                            Trusted by Enterprises
                                        </div>

                                    </div>

                                </div>
                            </div>

                        </div>
                    </div>

                    <div className="md:hidden px-4 pt-10 pb-16 relative overflow-hidden">

                        {/* ORBIT */}
                        <div className="absolute inset-0 flex justify-center items-center opacity-30">

                            <div
                                className="orbit-circle animate-orbit"
                                style={{
                                    width: "260px",
                                    height: "260px",
                                    "--duration-orbit": "25s"
                                }}
                            >
                                <div className="rotator">
                                    {smallIcons.map((Icon, i) => (
                                        <OrbitItem key={i} angle={i*90} radius={120}>
                                            <Icon />
                                        </OrbitItem>
                                    ))}
                                </div>
                            </div>

                        </div>

                        {/* CONTENT */}
                        <div className="relative z-10 text-center">

                            <h1 className="text-3xl font-bold mb-4 leading-snug">
                                Let’s <span className="text-blue-600">Reach</span> Out <br />
                                With Smart <span className="text-orange-500">Communication</span>
                            </h1>



                            <p className="text-gray-600 mb-6 text-sm">
                                Empower enterprises with messaging, voice & automation tools.
                            </p>

                            <div className="mb-6">
                                <video autoPlay loop muted playsInline className="w-full rounded-xl shadow">
                                    <source src="/videos/main.mp4" />
                                </video>
                            </div>

                            <div className="flex flex-col gap-3 mb-8">
                                <a href="/schedule-a-demo" className="w-full py-3 bg-blue-600 text-white rounded-xl font-semibold">
                                    Schedule Demo →
                                </a>

                                <a href="/contact-us" className="w-full py-3 border rounded-xl font-semibold">
                                    Talk to Sales
                                </a>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <CounterCard target={551} label="Projects" />
                                <CounterCard target={3545} label="Customers" />
                                <CounterCard target={7} suffix="M+" label="Leads" />
                                <CounterCard target={15} suffix="+" label="Experience" />
                            </div>

                        </div>
                    </div>

                    {/* <div className="">
                        <Settings />
                    </div> */}
                    {/* <div className="">
                    <DemosSection />
                </div> */}
                    <div className="">
                        <TeamsSection />
                    </div>
                    {/* <div className="">
                    <BrandSlider/>
                </div> */}
                    <div className="">
                        <LibrarySection />
                    </div>

                    <div className="">
                        <ProductSlider />
                    </div>

                    <div className="">
                        <PinnacleSection />
                    </div>
                    <div className="">
                        <AboutSection />
                    </div>
                    <div className="">
                        <WidgetsSection />

                    </div>



                    <div className="">
                        <Testimonials />
                    </div>

                    <div className="">
                        <LatestBlog />
                    </div>

                    <div className="">
                        <Frequently />
                    </div>


                    {/*



                    {/* <div className="">
                        <CTA />
                    </div> */}
                    {/* <div className="">
                        <Footer />
                    </div> */}

                    {/* ABOUT SECTION */}
                    {/* <div className="py-20 bg-white dark:bg-gray-900">
                    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

                        <div>
                            <h2 className="text-4xl font-bold mb-4">
                                About Our Platform
                            </h2>

                            <p className="text-gray-600 dark:text-gray-300 mb-6">
                                We provide modern solutions for your business with powerful tools,
                                smooth performance, and beautiful UI design.
                            </p>

                            <ul className="space-y-3">
                                <li>✔ Easy to use dashboard</li>
                                <li>✔ Fast and secure system</li>
                                <li>✔ Fully responsive design</li>
                                <li>✔ Modern UI/UX experience</li>
                            </ul>

                            <button className="mt-6 px-6 py-3 bg-orange-500 text-white rounded-lg shadow hover:bg-orange-600 transition">
                                Learn More
                            </button>
                        </div>

                        <div className="relative flex justify-center">
                            <div className="w-[300px] h-[300px] bg-orange-500/10 rounded-full blur-3xl absolute"></div>

                            <img
                                src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
                                alt="about"
                                className="relative w-[250px] z-10"
                            />
                        </div>

                    </div>
                </div> */}
                </div>

            </PageLayout>
            {/* <Head title="Bulk SMS Marketing in Delhi | Transactional SMS Provider in Delhi | OTP Service in Delhi " /> */}


        </>
    );
}

/* ORBIT ITEM */
function OrbitItem({ children, angle, radius }) {
    return (
        <div
            className="orbit-item absolute"
            style={{
                transform: `rotate(${angle}deg) translateX(${radius}px)`
            }}
        >
            <div
                className="icon-box flex items-center justify-center"
                style={{
                    transform: `rotate(-${angle}deg)`
                }}
            >
                {children}
            </div>
        </div>
    );
}
function CounterCard({ target, label, suffix="" }) {
    const [count, setCount]=useState(0);

    useEffect(() => {
        let start=0;
        const duration=2000;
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
    }, [target]);

    return (
        <div className="bg-white/70 backdrop-blur border p-6 rounded-xl text-center shadow hover:shadow-xl transition">
            <p className="text-2xl md:text-3xl font-bold text-blue-600">
                {count}{suffix}
            </p>
            <p className="text-sm text-gray-600 mt-2">
                {label}
            </p>
        </div>
    );
}

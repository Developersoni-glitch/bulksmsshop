import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import AuthModal from "@/Components/Auth/AuthModal";

import {
    ChevronDown,
    ChevronRight,
    MessageSquare,
    Phone,
    Mail,
    Globe,
    Megaphone,
    Code,
    ShoppingCart,
    Target,
    FileText,
    Users,
    BookOpen,
    FileCode,
    Layers,
    PenTool,
    Menu,
    X,
    Voicemail,
    MessageCirclePlus,
    MessageCircleCode,
    PhoneIncoming,
    ShoppingBag,
    Landmark,
    Handshake,
    ArrowRight,
    QrCode,
    MessagesSquare,
    PhoneMissed,
    LogIn, UserPlus,
    LayoutDashboard, LogOut, User, Mic,
} from "lucide-react";



import {

    FaWhatsapp,


} from "react-icons/fa";



export default function Navbar() {
    const { auth,settings }=usePage().props;

    const [open, setOpen]=useState(false);
    const [mobileServicesOpen, setMobileServicesOpen]=useState(false);

   

    //  auth model
    const [authModal, setAuthModal]=useState(false);
    const [tab, setTab]=useState("login");

    // ACTIVE PATH
    const currentPath=window.location.pathname;

    // Desktop Active
    const activeLink=(path) =>
        currentPath===path
            ? "text-blue-600 font-semibold  pb-1"
            :"hover:text-blue-600 transition pb-1";

    // Mobile Active
    const mobileActiveLink=(path) =>
        currentPath===path
            ? "bg-blue-50 text-blue-600 font-semibold border-l-4 border-blue-600"
            :"hover:bg-gray-50";

    // Desktop hover states
    const [menu, setMenu]=useState(null);
    const [sub, setSub]=useState(null);
    const [sub2, setSub2]=useState(null);

    // Mobile accordion states
    const [mobileOpen, setMobileOpen]=useState(false);

    const [mobileLvl1, setMobileLvl1]=useState(null);
    const [mobileLvl2, setMobileLvl2]=useState(null);
    const [mobileLvl3, setMobileLvl3]=useState(null);

    const toggleMobile=() => {
        setMobileOpen((o) => !o);
        setMobileLvl1(null);
        setMobileLvl2(null);
        setMobileLvl3(null);
    };

    const toggleLvl1=(key) => {
        setMobileLvl1((prev) => (prev===key? null:key));
        setMobileLvl2(null);
        setMobileLvl3(null);
    };

    const toggleLvl2=(key) => {
        setMobileLvl2((prev) => (prev===key? null:key));
        setMobileLvl3(null);
    };

    const toggleLvl3=(key) => {
        setMobileLvl3((prev) => (prev===key? null:key));
    };

    const dashboardRoute=
        auth?.user?.role==="admin"
            ? route("admin.dashboard") // baad me route("admin.dashboard")
            :route("dashboard");


           


    return (
        <header className="bg-white shadow sticky top-0 z-50 ">

            <div className="max-w-7xl mx-auto flex justify-between items-center px-4 py-3 ">
                {/* LOGO */}
               <Link href="/">
                <img
                    src={
                        settings?.logo
                            ? `/storage/${settings.logo}`
                            : "/assets/img/logo.png"
                    }
                    className="w-[200px] h-auto py-6"
                    alt={settings?.site_name || "Logo"}
                />
            </Link>


               

                {/* DESKTOP MENU */}
                <nav className="hidden lg:flex gap-8 items-center font-medium cursor-pointer">
                    <Link href="/" className={`${activeLink("/")}`}>
                        Home
                    </Link>

                    <Link href="/about-us" className={`${activeLink("/about-us")}`}>
                        About Us
                    </Link>

                    {/* SERVICES */}
                    <div
                        className="relative -mt-1"
                        onMouseEnter={() => setMenu("products")}
                        onMouseLeave={() => {
                            setMenu(null);
                            setSub(null);
                            setSub2(null);
                        }}
                    >
                        <button
                            className={`flex items-center gap-1 transition ${[
                                "/promotional-sms",
                                "/transactional-sms",
                                "/international-sms",
                                "/toll-free-number",
                                "/voice-solutions",
                                "/virtual-number",
                                "/rcs-business-messaging",
                                "/lead-generation-bfsi-cpa-cpl",
                                "/smtp-mail",
                                "/whatsapp-business-api",
                                "/qrcodes",
                                "/miss-call",
                                "/affiliate-campaigns",
                            
                            ].includes(currentPath)
                                ? "text-blue-600 font-semibold"
                                :"hover:text-blue-600"
                                }`}
                        >
                            Services <ChevronDown size={16} />
                        </button>

                        {/* LEVEL 1 */}
                        <div
                            className={`menu-box ${menu==="products"? "show":""}`}
                        >
                            <div className="flex flex-col gap-4">
                                <Link
                                    href="/promotional-sms"
                                    className={`flex items-center gap-2 ${activeLink("/promotional-sms")}`}
                                >
                                    <MessageSquare className="text-indigo-500" />
                                    Promotional SMS
                                </Link>

                                <Link
                                    href="/transactional-sms"
                                    className={`flex items-center gap-2 ${activeLink("/transactional-sms")}`}
                                >
                                    <MessageCircleCode className="text-blue-500" />
                                    Transactional SMS
                                </Link>

                                <Link
                                    href="/international-sms"
                                    className={`flex items-center gap-2 ${activeLink("/international-sms")}`}
                                >
                                    <Globe className="text-blue-500" />
                                    International SMS
                                </Link>

                                <Link
                                    href="/rcs-business-messaging"
                                    className={`flex items-center gap-2 ${activeLink("/rcs-business-messaging")}`}
                                >
                                    <MessagesSquare className="text-emerald-500" />
                                    RCS Business Messaging
                                </Link>


                                <Link
                                    href="/whatsapp-business-api"
                                    className={`flex items-center gap-2 ${activeLink("/whatsapp-business-api")}`}
                                >
                                    <FaWhatsapp className="text-emerald-500 text-[25px]" />
                                    WhatsApp Business API
                                </Link>

                                <Link
                                    href="/toll-free-number"
                                    className={`flex items-center gap-2 ${activeLink("/toll-free-number")}`}
                                >
                                    <Phone className="text-green-500" />
                                    Toll free number
                                </Link>

                                <Link
                                    href="/voice-call"
                                    className={`flex items-center gap-2 ${activeLink("/voice-call")}`}
                                >
                                    <Mic className="text-green-500 w-6 h-6" />
                                    Voice Call
                                </Link>

                                <Link
                                    href="/virtual-number"
                                    className={`flex items-center gap-2 ${activeLink("/virtual-number")}`}
                                >
                                    <Phone className="text-cyan-500" />
                                    Virtual Number
                                </Link>

                                <Link
                                    href="/miss-call"
                                    className={`flex items-center gap-2 ${activeLink("/miss-call")}`}
                                >
                                    <PhoneMissed className="text-red-500" />
                                    Missed Call
                                </Link>

                                <Link
                                    href="/smtp-mail"
                                    className={`flex items-center gap-2 ${activeLink("/smtp-mail")}`}
                                >
                                    <Mail className="text-red-500" />
                                    SMTP Mail Solution
                                </Link>



                                <Link
                                    href="/lead-generation-bfsi-cpa-cpl"
                                    className={`flex items-center gap-2 ${activeLink("/lead-generation-bfsi-cpa-cpl")}`}
                                >
                                    <Landmark className="text-blue-500" />
                                    BFSI CPA / CPL
                                </Link>



                                <Link
                                    href="/qrcodes"
                                    className={`flex items-center gap-2 ${activeLink("/qrcodes")}`}
                                >
                                    <QrCode className="text-blue-500" size={18} />
                                    QR Codes
                                </Link>
                            </div>


                        </div>
                    </div>

                    <Link href="/pricing" className={activeLink("/pricing")+"  text-gray-700 hover:text-blue-600"}>
                        Pricing
                    </Link>

                    <Link href="/payment" className={activeLink("/payment")}>
                        Payment
                    </Link>

                    <Link href="/contact-us" className={activeLink("/contact-us")}>
                        Contact Us
                    </Link>
                </nav>


                {/* AUTH BUTTONS + HAMBURGER */}
                <div className="flex items-center gap-3 -mr-10">
                    {auth?.user? (
                        <div
                            className="relative"
                            onMouseEnter={() => setOpen(true)}
                            onMouseLeave={() => setOpen(false)}
                        >
                            {/* Profile */}
                            <button className="flex items-center gap-2">
                      <img
                            src={
                                auth.user?.profile_pic
                                    ? `/storage/${auth.user.profile_pic}`
                                    : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                            }
                            alt={auth.user?.name || "User"}
                            className="w-10 h-10 rounded-full object-cover border-2 border-blue-200"
                            onError={(e) => {
                                e.currentTarget.src =
                                    "https://cdn-icons-png.flaticon.com/512/149/149071.png";
                            }}
                        />

                                <div className="hidden md:block text-left">
                                    <p className="text-sm font-semibold text-gray-800 leading-none">
                                        {auth.user.name}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        Account
                                    </p>
                                </div>
                            </button>

                            {/* Dropdown */}
                            {open&&(
                                <div
                                    className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-xl
                            border border-gray-100 py-2 z-50"
                                >
                                    <div className="px-4 py-3 border-b">
                                        <p className="font-semibold text-gray-800">
                                            {auth.user.name}
                                        </p>
                                        <p className="text-sm text-gray-500 truncate">
                                            {auth.user.email}
                                        </p>
                                    </div>

                                    <Link
                                        href={dashboardRoute}
                                        className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-gray-50"
                                    >
                                        <LayoutDashboard size={18} />
                                        Dashboard
                                    </Link>

                                    <Link
                                        href={route("logout")}
                                        method="post"
                                        as="button"
                                        className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50"
                                    >
                                        <LogOut size={18} />
                                        Logout
                                    </Link>
                                </div>
                            )}

                        </div>
                    ):(
                        <>
                            {/* Login */}
                            <button onClick={() => {
                                setTab("login");
                                setAuthModal(true);
                            }}
                                className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold
                        text-blue-600 border border-blue-500/40
                        hover:bg-blue-50 transition-all duration-300"
                            >
                                <LogIn size={18} />
                                Login
                            </button>

                            {/* Register */}
                            <button
                                onClick={() => {
                                    setTab("register");
                                    setAuthModal(true);
                                }}
                                className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white
                        bg-gradient-to-r from-blue-600 to-indigo-600
                        hover:shadow-lg hover:shadow-blue-500/25
                        hover:-translate-y-0.5 transition-all duration-300"
                            >
                                <UserPlus size={18} />
                                Register
                            </button>
                        </>
                    )}
                </div>

                <button
                    onClick={toggleMobile}
                    className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
                >
                    {mobileOpen? <X size={24} />:<Menu size={24} />}
                </button>


            </div>

            {/* MOBILE MENU */}
            <div
                className={`lg:hidden ${mobileOpen
                    ? "opacity-100"
                    :"opacity-0 pointer-events-none"
                    } transition-all duration-300`}
            >
                <div
                    className="
            fixed
            top-[72px]
            left-0
            w-full
            bg-white
            h-[calc(100vh-72px)]
            overflow-y-auto
            z-[999]
            border-t
            border-gray-100
            px-4
            pb-10
            pt-4
        "
                >
                    <div className="flex flex-col gap-1 font-medium">

                        <Link
                            href="/"
                            className={`px-3 py-2 rounded-lg ${mobileActiveLink("/")}`}
                        >
                            Home
                        </Link>

                        <Link
                            href="/about-us"
                            className={`px-3 py-2 rounded-lg ${mobileActiveLink("/about-us")}`}
                        >
                            About Us
                        </Link>

                        <div className="border-t pt-2 mt-2">

                            <button
                                onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                                className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-gray-50"
                            >
                                <span>Services</span>

                                <ChevronDown
                                    size={18}
                                    className={`transition-transform ${mobileServicesOpen? "rotate-180":""
                                        }`}
                                />
                            </button>

                            {mobileServicesOpen&&(
                                <div className="ml-4 flex flex-col">

                                    <Link href="/promotional-sms" className="py-2">
                                        Promotional SMS
                                    </Link>

                                    <Link href="/transactional-sms" className="py-2">
                                        Transactional SMS
                                    </Link>

                                    <Link href="/international-sms" className="py-2">
                                        International SMS
                                    </Link>

                                    <Link href="/rcs-business-messaging" className="py-2">
                                        RCS Business Messaging
                                    </Link>

                                    <Link href="/whatsapp-business-api" className="py-2">
                                        WhatsApp Business API
                                    </Link>

                                    <Link href="/toll-free-number" className="py-2">
                                        Toll Free Number
                                    </Link>

                                    <Link href="/voice-call" className="py-2">
                                        Voice Call
                                    </Link>

                                    <Link href="/virtual-number" className="py-2">
                                        Virtual Number
                                    </Link>

                                    <Link href="/miss-call" className="py-2">
                                        Missed Call
                                    </Link>

                                    <Link href="/smtp-mail" className="py-2">
                                        SMTP Mail Solution
                                    </Link>

                                    <Link href="/lead-generation-bfsi-cpa-cpl" className="py-2">
                                        BFSI CPA / CPL
                                    </Link>

                                    <Link href="/qrcodes" className="py-2">
                                        QR Codes
                                    </Link>

                                </div>
                            )}
                        </div>

                        <Link
                            href="/pricing"
                            className={`px-3 py-2 rounded-lg ${mobileActiveLink("/pricing")}`}
                        >
                            Pricing
                        </Link>

                        <Link
                            href="/payment"
                            className={`px-3 py-2 rounded-lg ${mobileActiveLink("/payment")}`}
                        >
                            Payment
                        </Link>

                        <Link
                            href="/contact-us"
                            className={`px-3 py-2 rounded-lg ${mobileActiveLink("/contact-us")}`}
                        >
                            Contact Us 
                        </Link>

                        


                        {/* Mobile Auth Section */}
<div className="border-t mt-3 pt-3">
    {!auth?.user ? (
        <div className="flex flex-col gap-2">
            <button
                onClick={() => {
                    setTab("login");
                    setAuthModal(true);
                }}
                className="w-full px-3 py-3 rounded-lg border border-blue-500 text-blue-600 font-semibold"
            >
                Login
            </button>

            <button
                onClick={() => {
                    setTab("register");
                    setAuthModal(true);
                }}
                className="w-full px-3 py-3 rounded-lg bg-blue-600 text-white font-semibold"
            >
                Register
            </button>
        </div>
    ) : (
        <div className="flex flex-col gap-2">
            <Link
                href={dashboardRoute}
                className="px-3 py-3 rounded-lg bg-gray-100 font-semibold"
            >
                Dashboard
            </Link>

            <Link
                href={route("logout")}
                method="post"
                as="button"
                className="px-3 py-3 rounded-lg bg-red-50 text-red-600 font-semibold text-left"
            >
                Logout
            </Link>
        </div>
    )}
</div>

                       

                        

                    
                    </div>
                </div>
            </div>

            <AuthModal
                open={authModal}
                setOpen={setAuthModal}
                tab={tab}
                setTab={setTab}
            />

        </header>


    );
}

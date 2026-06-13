import { useEffect } from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";

import {
    CreditCard,
    Landmark,
    Wallet,
    ShieldCheck,
    Smartphone,
    CheckCircle2,
    ArrowRight,
    Building2,
    Globe2,
    Headphones,
    BadgeCheck,
    QrCode,
    Banknote,
    LockKeyhole,
    Zap,
    Sparkles,
} from "lucide-react";

const paymentMethods = [
    {
        icon: <Wallet size={32} />,
        title: "UPI Payment",
        desc: "Make instant payments using Google Pay, PhonePe, Paytm, BHIM UPI and all supported UPI applications securely.",
    },

    {
        icon: <CreditCard size={32} />,
        title: "Debit & Credit Cards",
        desc: "Pay securely using Visa, MasterCard, RuPay and all major domestic & international cards.",
    },

    {
        icon: <Landmark size={32} />,
        title: "Bank Transfer",
        desc: "Transfer funds directly through NEFT, RTGS, IMPS and online banking services.",
    },

    {
        icon: <Smartphone size={32} />,
        title: "Online Payment Gateway",
        desc: "Secure and fast online payment processing with instant service activation confirmation.",
    },
];

const bankDetails = [
    {
        label: "Company Name",
        value: "G Tech Web Marketing Pvt. Ltd.",
    },

    {
        label: "Bank Name",
        value: "ICICI Bank",
    },

    {
        label: "Account Number",
        value: "032205001590",
    },

    {
        label: "IFSC Code",
        value: "ICIC0000322",
    },

    {
        label: "Branch",
        value: "Safdarjung Enclave, New Delhi",
    },
];

const features = [
    {
        icon: <ShieldCheck size={28} />,
        title: "100% Secure Transactions",
        desc: "All transactions are protected with secure payment gateway encryption and banking security.",
    },

    {
        icon: <Zap size={28} />,
        title: "Instant Activation",
        desc: "Services are activated quickly after successful payment confirmation and verification.",
    },

    {
        icon: <QrCode size={28} />,
        title: "Multiple Payment Modes",
        desc: "Pay using UPI, cards, wallets, internet banking and direct bank transfers easily.",
    },

    {
        icon: <LockKeyhole size={28} />,
        title: "Safe Payment Processing",
        desc: "Your payment information remains secure with advanced online transaction protection.",
    },

    // {
    //     icon: <Banknote size={28} />,
    //     title: "Affordable Pricing",
    //     desc: "Transparent pricing structure with easy payment options for businesses of all sizes.",
    // },

    // {
    //     icon: <Headphones size={28} />,
    //     title: "24x7 Customer Support",
    //     desc: "Our support team is available anytime to assist with billing and payment related queries.",
    // },
];

// const stats=[
//     {
//         icon: <Building2 size={26} />,
//         value: "5000+",
//         label: "Business Clients",
//     },

//     {
//         icon: <Globe2 size={26} />,
//         value: "10M+",
//         label: "Campaigns Delivered",
//     },

//     {
//         icon: <BadgeCheck size={26} />,
//         value: "99.9%",
//         label: "Secure Transactions",
//     },

//     {
//         icon: <Headphones size={26} />,
//         value: "24/7",
//         label: "Customer Support",
//     },
// ];

const Payment = () => {

useEffect(() => {
    const form = document.getElementById("razorpay-payment-form");

    if (!form) return;

    if (form.children.length > 0) return;

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/payment-button.js";
    script.async = true;
    script.setAttribute(
        "data-payment_button_id",
        "pl_H4iRMdd2kYcI31"
    );

    form.appendChild(script);

    return () => {
        form.innerHTML = "";
    };
}, []);


const openRazorpay = () => {
    const razorpayBtn = document.querySelector(
        "#razorpay-payment-form .razorpay-payment-button"
    );

    if (razorpayBtn) {
        razorpayBtn.click();
    }
};

    return (
        <PageLayout title="Payment - BULK SMS SHOP">

            <div className="bg-white overflow-hidden">

                {/* HERO SECTION */}
                <section className="relative overflow-hidden py-24 ">

                    {/* BACKGROUND */}
                    <div className="absolute inset-0 overflow-hidden">

                        <motion.div
                            animate={{
                                x: [0, 120, 0],
                                y: [0, 60, 0],
                            }}
                            transition={{
                                duration: 12,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-cyan-200/40 rounded-full blur-[120px]"
                        />

                        <motion.div
                            animate={{
                                x: [0, -120, 0],
                                y: [0, -60, 0],
                            }}
                            transition={{
                                duration: 15,
                                repeat: Infinity,
                                ease: "easeInOut",
                            }}
                            className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[120px]"
                        />

                        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:70px_70px]"></div>

                    </div>

                    <div className="max-w-7xl mx-auto px-6 relative z-10">

                        <div className="grid lg:grid-cols-2 gap-16 items-center">

                            {/* LEFT */}
                            <motion.div
                                initial={{ opacity: 0, x: -40 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.7 }}
                            >

                                <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">
                                    <Sparkles size={18} />
                                    Trusted Online Payment Solutions
                                </div>

                                <h1 className="text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
                                    Fast & <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                                        Secure Payments
                                    </span>
                                </h1>

                                <p className="text-gray-600 text-lg leading-relaxed mt-8 max-w-2xl">
                                    Make secure online payments for Bulk SMS, Voice Calls,
                                    WhatsApp API, Toll Free Number and communication
                                    services using our trusted payment gateway platform.
                                </p>

                                <p className="text-gray-500 text-lg leading-relaxed mt-5">
                                    We support UPI, debit cards, credit cards, wallets,
                                    internet banking and direct bank transfers for instant
                                    service activation.
                                </p>


                            </motion.div>

                            {/* RIGHT */}
                            <motion.div
                                initial={{ opacity: 0, x: 40 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.7 }}
                                className="relative"
                            >

                                <div className="relative bg-white border border-gray-200 rounded-[40px] p-8 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

                                    <div className="absolute top-0 right-0 w-60 h-60 bg-cyan-200/40 rounded-full blur-3xl"></div>

                                    <img
                                        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1400&auto=format&fit=crop"
                                        alt="Secure Payment"
                                        className="relative z-10 rounded-3xl w-full h-[450px] object-cover"
                                    />

                                    <div className="absolute top-8 left-8 px-5 py-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-sm font-semibold shadow-lg">
                                        Secure Checkout
                                    </div>

                                    <div className="absolute bottom-8 right-8 bg-white rounded-2xl px-5 py-4 shadow-2xl border border-gray-100">
                                        <p className="font-bold text-gray-900">
                                            Payment Successful
                                        </p>

                                        <span className="text-sm text-gray-500">
                                            Instant Activation
                                        </span>
                                    </div>

                                </div>

                            </motion.div>

                        </div>

                    </div>

                </section>

                {/* STATS */}
                {/* <section className="py-20 bg-gray-50">

                    <div className="max-w-7xl mx-auto px-6">

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

                            {stats.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index*0.1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -8 }}
                                    className="bg-white border border-gray-100 rounded-3xl p-8 text-center shadow-lg"
                                >

                                    <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
                                        {item.icon}
                                    </div>

                                    <h3 className="mt-6 text-4xl font-black text-gray-900">
                                        {item.value}
                                    </h3>

                                    <p className="mt-2 text-gray-500">
                                        {item.label}
                                    </p>

                                </motion.div>
                            ))}

                        </div>

                    </div>

                </section> */}

                {/* ABOUT PAYMENT SECTION */}
                <section className="pb-8 bg-white py-10">

                    <div className="max-w-7xl mx-auto px-6">

                        <div className="grid lg:grid-cols-2 gap-20">

                            {/* LEFT */}
                            <motion.div
                                initial={{ opacity: 0, x: -40 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.7 }}
                                viewport={{ once: true }}
                            >

                                <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-5 py-2 rounded-full text-blue-700 text-sm font-semibold mb-6">
                                    <Sparkles size={18} />
                                    Why Choose Our Payment System
                                </div>

                                <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight mt-6">
                                    Smart & Secure
                                    <span className="block text-blue-600">
                                        Payment Platform
                                    </span>
                                </h2>

                                <p className="text-gray-600 text-lg leading-relaxed mt-8">
                                    Our secure payment platform allows businesses to
                                    activate Bulk SMS, Voice Call and WhatsApp API
                                    services instantly with safe online transactions.
                                </p>

                                {/* <div className="space-y-5 mt-10 mb-20">

                                    {[
                                        "100% Secure Transactions",
                                        "Instant Account Activation",
                                        "UPI, Cards & Net Banking",
                                        "Fast Verification Process",
                                        "Safe Payment Gateway",
                                        "24x7 Customer Support",
                                    ].map((item, index) => (
                                        <motion.div
                                            key={index}
                                            initial={{ opacity: 0, x: -20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index*0.1 }}
                                            viewport={{ once: true }}
                                            className="flex items-center gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100"
                                        >

                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white">
                                                <CheckCircle2 size={20} />
                                            </div>

                                            <span className="text-gray-800 font-semibold">
                                                {item}
                                            </span>

                                        </motion.div>
                                    ))}

                                </div> */}


                                <div className="mt-[55px] rounded-[40px] overflow-hidden border border-gray-200 bg-white p-5 shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

                                    <img
                                        src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1400&auto=format&fit=crop"
                                        alt="Online Payment"
                                        className="rounded-[30px] w-full h-[650px] object-cover"
                                    />

                                </div>



                            </motion.div>

                            {/* RIGHT */}
                            <div className="grid gap-3">

                                {features.map((item, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 40 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.15 }}
                                        viewport={{ once: true }}
                                        whileHover={{ y: -6 }}
                                        className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-lg"
                                    >

                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center mb-6 shadow-lg">
                                            {item.icon}
                                        </div>

                                        <h3 className="text-2xl font-black text-gray-900 mb-4">
                                            {item.title}
                                        </h3>

                                        <p className="text-gray-600 leading-relaxed">
                                            {item.desc}
                                        </p>

                                    </motion.div>
                                ))}

                            </div>

                        </div>

                    </div>

                </section>

                {/* PAYMENT METHODS */}
                <section className="py-24 bg-gray-50">

                    <div className="max-w-7xl mx-auto px-6">

                        <div className="text-center">

                            <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">
                                <Sparkles size={18} />
                                Payment Options
                            </div>

                            <h2 className="text-4xl lg:text-5xl font-black text-gray-900">
                                Multiple Payment <span className="text-blue-600">
                                    Methods Available
                                </span>
                            </h2>

                            <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
                                Choose your preferred payment method and complete
                                transactions securely using our trusted online payment system.
                            </p>

                        </div>

                        <div className="grid md:grid-cols-4 gap-8 mt-20">

                            {paymentMethods.map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -8 }}
                                    className="group relative bg-white rounded-[32px] border border-gray-200 p-10 overflow-hidden shadow-lg"
                                >

                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 opacity-0 group-hover:opacity-100 transition-all duration-300" />

                                    <div className="relative z-10">

                                        <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center shadow-xl text-white">
                                            {item.icon}
                                        </div>

                                        <h3 className="mt-8 text-2xl font-black text-gray-900">
                                            {item.title}
                                        </h3>

                                        <p className="mt-5 text-gray-600 leading-relaxed text-lg">
                                            {item.desc}
                                        </p>

                                        {/* <button className="mt-8 flex items-center gap-2 text-cyan-600 font-semibold">
                                            Learn More
                                            <ArrowRight size={18} />
                                        </button> */}

                                    </div>

                                </motion.div>
                            ))}

                        </div>

                    </div>

                </section>

                {/* ONLINE PAYMENT OPTION */}
                <section className="py-24 bg-[#f5f5f5] ">

                    <div className="max-w-5xl mx-auto px-6 text-center">

                        <h2 className="text-4xl md:text-6xl font-bold text-[#2c3e68]">
                            Online Payment Option
                        </h2>

                     
                    <div className="mt-16 flex justify-center">

                        <div className="w-auto max-w-[300px]">
                            <form id="razorpay-payment-form"></form>
                        </div>

                    </div>

                    </div>

                </section>

                <section className="py-24 bg-white">

                    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                        {/* LEFT */}
                        <div>

                            <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">
                                <Landmark size={18} />
                                Official Bank Details
                            </div>

                            <h2 className="text-4xl lg:text-4xl font-black text-gray-900 leading-tight">
                                Direct Bank <span className=" text-blue-600">
                                    Transfer Details
                                </span>
                            </h2>

                            <p className="mt-6 text-lg text-gray-600">
                                Make payments securely using any of the official company bank accounts.
                            </p>

                            <div className="mt-10 space-y-6">

                                {/* Bank 1 */}
                                <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-lg">

                                    <div className="flex items-center gap-4 mb-5">
                                        <img
                                            src="assets/img/imgi_8_kotak.png"
                                            alt="HDFC Bank"
                                            className="w-12 h-12 object-contain"
                                        />

                                        <div>
                                            <h3 className="font-bold text-lg text-gray-900">
                                                Kotak Bank
                                            </h3>
                                            <p className="text-sm text-gray-500">
                                                Primary Account
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-3">

                                        <div className="flex justify-between bg-gray-50 p-3 rounded-xl">
                                            <span>Payee Name</span>
                                            <span className="font-semibold">G Tech Web Marketing Pvt. Ltd.</span>
                                        </div>

                                        <div className="flex justify-between bg-gray-50 p-3 rounded-xl">
                                            <span>KOTAK Bank A/c No</span>
                                            <span className="font-semibold">7413131581</span>
                                        </div>

                                        <div className="flex justify-between bg-gray-50 p-3 rounded-xl">
                                            <span>Branch</span>
                                            <span className="font-semibold">Rajouri Garden, New Delhi</span>
                                        </div>

                                        <div className="flex justify-between bg-gray-50 p-3 rounded-xl">
                                            <span>RTGS/NEFT/IFSC Code</span>
                                            <span className="font-semibold">KKBK0000209
                                            </span>
                                        </div>

                                    </div>

                                </div>

                                {/* Bank 2 */}
                                <div className="bg-white border border-gray-200 rounded-3xl p-6 shadow-lg">

                                    <div className="flex items-center gap-4 mb-5">
                                        <img
                                            src="assets/img/imgi_7_icici.png"
                                            alt="ICICI Bank"
                                            className="w-12 h-12 object-contain"
                                        />

                                        <div>
                                            <h3 className="font-bold text-lg text-gray-900">
                                                ICICI Bank
                                            </h3>
                                            <p className="text-sm text-gray-500">
                                                Secondary Account
                                            </p>
                                        </div>
                                    </div>

                                    <div className="space-y-3">

                                        <div className="flex justify-between bg-gray-50 p-3 rounded-xl">
                                            <span>Payee Name</span>
                                            <span className="font-semibold">G Tech Web Marketing Pvt. Ltd.</span>
                                        </div>

                                        <div className="flex justify-between bg-gray-50 p-3 rounded-xl">
                                            <span>ICICI Bank A/c No</span>
                                            <span className="font-semibold">032205001590</span>
                                        </div>

                                        <div className="flex justify-between bg-gray-50 p-3 rounded-xl">
                                            <span>Branch</span>
                                            <span className="font-semibold">Safdarjung Enclave Branch, New Delhi</span>
                                        </div>

                                        <div className="flex justify-between bg-gray-50 p-3 rounded-xl">
                                            <span>RTGS/NEFT/IFSC Code</span>
                                            <span className="font-semibold">ICIC0000322
                                            </span>
                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                        {/* RIGHT */}
                        <div className="relative">


                            <div className="bg-white rounded-[32px] overflow-hidden border border-gray-200 shadow-[0_20px_60px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_80px_rgba(37,99,235,0.15)] transition-all duration-500">

                                {/* Header */}
                                <div className="bg-purple-200 px-6 py-5 flex items-center gap-4">
                                    <img
                                        src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg"
                                        alt="UPI"
                                        className="h-8"
                                    />

                                    <h3 className="font-bold text-lg text-gray-900">
                                        We Accept Kotak & UPI Payment
                                    </h3>
                                </div>

                                {/* QR IMAGE */}
                                <img
                                    src="assets/img/imgi_10_kodak.jpg"
                                    alt="UPI QR Code"
                                    className="w-full"
                                />

                            </div>

                            {/* <div className="rounded-[40px] overflow-hidden border border-gray-200 bg-white p-5 shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

                                <img
                                    src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=1400&auto=format&fit=crop"
                                    alt="Online Payment"
                                    className="rounded-[30px] w-full h-[650px] object-cover"
                                />

                            </div> */}

                        </div>

                    </div>

                </section>



            </div>

        </PageLayout>
    );
};

export default Payment;

import React, { useState, useEffect } from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import PurchaseModal from "@/Components/PurchaseModal";
import Swal from "sweetalert2";
import InvoiceModal from "@/Components/InvoiceModal";
import { usePage } from "@inertiajs/react";
import AuthModal from "@/Components/Auth/AuthModal";


import {
    ArrowRight,
    CheckCircle2,
    MessageSquare,
    ShieldCheck,
    PhoneCall,
    Globe2,
    Sparkles,
    BadgeCheck,
    Zap,
    Headphones,
    Clock3,
    Users,
    Megaphone,
    BarChart3,
    Wallet,
    Mail, Server,
    ShoppingCart, LogIn
} from "lucide-react";


// const smsPlans=[
//     {
//         title: "10,000 SMS",
//         price: "₹0.18 / SMS",
//         total: "₹2,124",
//         features: [
//             "DLT Compliance Account",
//             "Unlimited Sender ID",
//             "Validity 1 Year",
//             "DLT Template Support",
//         ],
//     },

//     {
//         title: "25,000 SMS",
//         price: "₹0.17 / SMS",
//         total: "₹5,015",
//         features: [
//             "DLT Compliance Account",
//             "Unlimited Sender ID",
//             "Validity 1 Year",
//             "DLT Template Support",
//         ],
//     },

//     {
//         title: "50,000 SMS",
//         price: "₹0.16 / SMS",
//         total: "₹9,440",
//         features: [
//             "DLT Compliance Account",
//             "Unlimited Sender ID",
//             "Validity 1 Year",
//             "DLT Template Support",
//         ],
//     },

//     {
//         title: "1,00,000 SMS",
//         price: "₹0.13 / SMS",
//         total: "₹15,340",
//         features: [
//             "DLT Compliance Account",
//             "Unlimited Sender ID",
//             "Validity 1 Year",
//             "DLT Template Support",
//         ],
//     },
// ];


const smsPlans = [
    {
        title: "10,000 SMS",
        smsCount: 10000,
        rate: 0.18, // GST Included
        features: [
            "DLT Compliance Account",
            "Unlimited Sender ID",
            "Validity 1 Year",
            "DLT Template Support",
        ],
    },

    {
        title: "25,000 SMS",
        smsCount: 25000,
        rate: 0.17,
        features: [
            "DLT Compliance Account",
            "Unlimited Sender ID",
            "Validity 1 Year",
            "DLT Template Support",
        ],
    },

    {
        title: "50,000 SMS",
        smsCount: 50000,
        rate: 0.16,
        features: [
            "DLT Compliance Account",
            "Unlimited Sender ID",
            "Validity 1 Year",
            "DLT Template Support",
        ],
    },

    {
        title: "1,00,000 SMS",
        smsCount: 100000,
        rate: 0.13,
        features: [
            "DLT Compliance Account",
            "Unlimited Sender ID",
            "Validity 1 Year",
            "DLT Template Support",
        ],
    },
];

// const emails = [
//     {
//         title: "1,00,000 Email",
//         price: "₹0.06 / Email",
//         total: "₹7,080",
//         features: [
//             "Validity 1 Year",

//         ],
//     },

//     {
//         title: "2,00,000 Email",
//         price: "₹0.05 / Email",
//         total: "₹11,800",
//         features: [
//             "Validity 1 Year",
//         ],
//     },



//     {
//         title: "5,00,000 Email",
//         price: "₹0.04 / Email",
//         total: "₹23,600",
//         features: [

//             "Validity 1 Year",

//         ],
//     },

//     {
//         title: "10,00,000 Email",
//         price: "₹0.03 / Email",
//         total: "₹35,400",
//         features: [
//             "Validity 1 Year",
//         ],
//     },
// ];

// const smtpEmails = [
//     {
//         title: "1,00,000 SMTP",
//         price: "₹0.08/ SMTP",
//         total: "₹9,440",
//         features: [
//             "Validity 1 Year",

//         ],
//     },

//     {
//         title: "2,00,000 SMTP",
//         price: "₹0.07/ SMTP",
//         total: "₹16,520",
//         features: [
//             "Validity 1 Year",
//         ],
//     },



//     {
//         title: "5,00,000 SMTP",
//         price: "₹0.06/ SMTP",
//         total: "₹35,400",
//         features: [

//             "Validity 1 Year",

//         ],
//     },

//     {
//         title: "10,00,000 SMTP",
//         price: "₹0.05/ SMTP",
//         total: "₹59,000",
//         features: [
//             "Validity 1 Year",
//         ],
//     },
// ];

const emails = [
    {
        title: "1,00,000 Email",
        emailCount: 100000,
        rate: 0.06,
        features: [
            "Validity 1 Year",
        ],
    },

    {
        title: "2,00,000 Email",
        emailCount: 200000,
        rate: 0.05,
        features: [
            "Validity 1 Year",
        ],
    },

    {
        title: "5,00,000 Email",
        emailCount: 500000,
        rate: 0.04,
        features: [
            "Validity 1 Year",
        ],
    },

    {
        title: "10,00,000 Email",
        emailCount: 1000000,
        rate: 0.03,
        features: [
            "Validity 1 Year",
        ],
    },
];



const smtpEmails = [
    {
        title: "1,00,000 SMTP",
        smtpCount: 100000,
        rate: 0.08,
        features: [
            "Validity 1 Year",
        ],
    },

    {
        title: "2,00,000 SMTP",
        smtpCount: 200000,
        rate: 0.07,
        features: [
            "Validity 1 Year",
        ],
    },

    {
        title: "5,00,000 SMTP",
        smtpCount: 500000,
        rate: 0.06,
        features: [
            "Validity 1 Year",
        ],
    },

    {
        title: "10,00,000 SMTP",
        smtpCount: 1000000,
        rate: 0.05,
        features: [
            "Validity 1 Year",
        ],
    },
];
// const rcsServices = [
//     {
//         title: "100,000 RCS",
//         price: "₹0.18 / RCS",
//         total: "₹21,240",
//         features: [
//             "Rich Interactive Messages",
//             "Verified Business Branding",
//             "Interactive Call-to-Action Buttons",
//             "Real-Time Analytics & Engagement Tracking"
//         ],
//     },

//     {
//         title: "200,000 RCS",
//         price: "₹0.16 / RCS",
//         total: "₹37,760",
//         features: [
//             "Rich Interactive Messages",
//             "Verified Business Branding",
//             "Interactive Call-to-Action Buttons",
//             "Real-Time Analytics & Engagement Tracking"
//         ],
//     },

//     {
//         title: "500,000 RCS",
//         price: "₹0.14 / RCS",
//         total: "₹82,600",
//         features: [
//             "Rich Interactive Messages",
//             "Verified Business Branding",
//             "Interactive Call-to-Action Buttons",
//             "Real-Time Analytics & Engagement Tracking"
//         ],
//     },


// ];


const rcsServices = [
    {
        title: "100,000 RCS",
        rcsCount: 100000,
        rate: 0.18,
        features: [
            "Rich Interactive Messages",
            "Verified Business Branding",
            "Interactive Call-to-Action Buttons",
            "Real-Time Analytics & Engagement Tracking"
        ],
    },

    {
        title: "200,000 RCS",
        rcsCount: 200000,
        rate: 0.16,
        features: [
            "Rich Interactive Messages",
            "Verified Business Branding",
            "Interactive Call-to-Action Buttons",
            "Real-Time Analytics & Engagement Tracking",
        ],
    },

    {
        title: "500,000 RCS",
        rcsCount: 500000,
        rate: 0.14,
        features: [
            "Rich Interactive Messages",
            "Verified Business Branding",
            "Interactive Call-to-Action Buttons",
            "Real-Time Analytics & Engagement Tracking",
        ],
    },
];

// const whatsappMarketing = [
//     {
//         title: "100,000 WhatsApp",
//         price: "₹0.98/ WhatsApp",
//         total: "₹115,640",
//         features: [
//             "Instant Communication",
//             "Personalized Engagement",
//             "Rich Media Support",
//             "Automated Notifications & Campaigns",

//         ],
//     },

//     {
//         title: "200,000 WhatsApp",
//         price: "₹0.95/ WhatsApp",
//         total: "₹224,200",
//         features: [
//             "Instant Communication",
//             "Personalized Engagement",
//             "Rich Media Support",
//             "Automated Notifications & Campaigns",

//         ],
//     },

//     {
//         title: "500,000 WhatsApp",
//         price: "₹0.91/ WhatsApp",
//         total: "₹536,900",
//         features: [
//             "Instant Communication",
//             "Personalized Engagement",
//             "Rich Media Support",
//             "Automated Notifications & Campaigns",

//         ],
//     },


// ];


const whatsappMarketing = [
    {
        title: "100,000 WhatsApp",
        whatsappCount: 100000,
        rate: 0.98,
        features: [
            "Instant Communication",
            "Personalized Engagement",
            "Rich Media Support",
            "Automated Notifications & Campaigns",
        ],
    },

    {
        title: "200,000 WhatsApp",
        whatsappCount: 200000,
        rate: 0.95,
        features: [
            "Instant Communication",
            "Personalized Engagement",
            "Rich Media Support",
            "Automated Notifications & Campaigns",
        ],
    },

    {
        title: "500,000 WhatsApp",
        whatsappCount: 500000,
        rate: 0.91,
        features: [
            "Instant Communication",
            "Personalized Engagement",
            "Rich Media Support",
            "Automated Notifications & Campaigns",
        ],
    },
];



// const missedCall = [
//     {
//         title: "3 Month Missed Call Number",
//         price: "₹3,813/ Month",
//         total: "₹11,440",
//         features: [
//             // "Missed Call Data",
//             "Auto Reply Sms",
//             // "Welcome SMS",
//             "Reports",
//             "Number of Choice",
//         ],
//     },

//     {
//         title: "6 Month Missed Call Number",
//         price: "₹2,693/ Month",
//         total: "₹16,160",
//         features: [
//             // "Missed Call Data",
//             "Auto Reply Sms",
//             // "Welcome SMS",
//             "Reports",
//             "Number of Choice",
//         ],
//     },

//     {
//         title: "12 Month Missed Call Number",
//         price: "₹1,936/ Month",
//         total: "₹23,240",
//         features: [
//             // "Missed Call Data",
//             "Auto Reply Sms",
//             // "Welcome SMS",
//             "Reports",
//             "Number of Choice",
//         ],
//     },


// ];

const missedCall = [
    {
        title: "3 Month Missed Call Number",
        months: 3,
        rate: 3813,
        features: [
            "Auto Reply Sms",
            "Reports",
            "Number of Choice",
        ],
    },

    {
        title: "6 Month Missed Call Number",
        months: 6,
        rate: 2693,
        features: [
            "Auto Reply Sms",
            "Reports",
            "Number of Choice",
        ],
    },

    {
        title: "12 Month Missed Call Number",
        months: 12,
        rate: 1936,
        features: [
            "Auto Reply Sms",
            "Reports",
            "Number of Choice",
        ],
    },
];


const Pricing = () => {
    const [activeTab, setActiveTab] = useState("email");
    const [showModal, setShowModal] = useState(false);

    const [selectedPlan, setSelectedPlan] = useState(null);

    const [processing, setProcessing] = useState(false);

    const [showInvoice, setShowInvoice] = useState(false);
    const [paymentId, setPaymentId] = useState("");
    const [orderNumber, setOrderNumber] = useState("");

    const [emailVerified, setEmailVerified] = useState(false);
    const [verificationPassword, setVerificationPassword] = useState("");
    const [emailSent, setEmailSent] = useState(false);

    const [loading, setLoading] = useState(false);

    //  auth model
    const [authModal, setAuthModal] = useState(false);
    const [tab, setTab] = useState("login");

    const { auth } = usePage().props;


    const [customer, setCustomer] = useState({
        name: "",
        email: "",
        mobile: "",
        company_name: "",
        gst_number: "",
        address: ""
    });


    useEffect(() => {
        if (auth?.user) {
            setCustomer({
                name: auth.user.name || "",
                email: auth.user.email || "",
                mobile: auth.user.phone_number || "",
                company_name: auth.user.company_name || "",
                address: auth.user.address || "",
            });
        }
    }, [auth]);


    // Reset function
    const resetForm = () => {
        setCustomer({
            name: "",
            email: "",
            mobile: "",
            company_name: "",
            gst_number: "",
            address: ""
        });

        setSelectedPlan(null);
        setVerificationPassword("");
        setEmailVerified(false);
    };

    // Close function
    const handleCloseModal = () => {
        resetForm();
        setShowModal(false);
    };


    const handlePayment = async () => {
    try {
        const amount = Number(selectedPlan?.total ?? 0);

        const options = {
            key: import.meta.env.VITE_RAZORPAY_KEY,
            amount: amount * 100,
            currency: "INR",

            name: "Bulk SMS Shop",
            description: selectedPlan?.title,

            prefill: {
                name: customer.name,
                email: customer.email,
                contact: customer.mobile,
            },

            modal: {
                ondismiss: function () {
                    Swal.fire({
                        icon: "info",
                        title: "Payment Cancelled",
                    });
                },
            },

            handler: async function (response) {
                try {
                    setProcessing(true);

                    Swal.fire({
                        title: "Processing...",
                        didOpen: () => Swal.showLoading(),
                    });

                    const res = await axios.post("/payment/store", {
                        ...customer,
                        plan_name: selectedPlan.title,
                        amount,
                        payment_id: response.razorpay_payment_id,
                    });

                    Swal.close();

                    setPaymentId(response.razorpay_payment_id);
                    setOrderNumber(res.data.order.order_number);

                    setShowModal(false);
                    setShowInvoice(true);

                } catch (error) {
                    Swal.fire({
                        icon: "error",
                        title: "Error",
                        text: "Failed to save order.",
                    });
                } finally {
                    setProcessing(false);
                }
            },
        };

        const razor = new window.Razorpay(options);
        razor.open();

    } catch (error) {
        Swal.fire({
            icon: "error",
            title: "Error",
            text: error?.message || "Something went wrong",
        });
    }
};

// const handlePayment = async () => {
//     try {
//         const isLoggedIn = !!auth?.user?.id;

//         // 1. VALIDATION
//         // if (!customer.name || !customer.email || !customer.mobile || !customer.address) {
//         //     Swal.fire({
//         //         icon: "warning",
//         //         title: "Missing Details",
//         //         text: "Please fill all details before proceeding.",
//         //     });
//         //     return;
//         // }
//         // if (!isLoggedIn) {
//         //     Swal.fire({
//         //         title: "Creating Account...",
//         //         allowOutsideClick: false,
//         //         didOpen: () => Swal.showLoading(),
//         //     });

//         //     const res = await axios.post("/register-price", {
//         //         name: customer.name,
//         //         email: customer.email,
//         //         mobile: customer.mobile,
//         //         company_name: customer.company_name,
//         //         gst_number: customer.gst_number,
//         //         address: customer.address,
//         //         password: customer.mobile,
//         //     });

//         //     Swal.close();

//         //    window.location.reload();
//         //     return;
//         //             }

    
//         const amount = Number(selectedPlan?.total ?? 0);

//         // 4. RAZORPAY OPTIONS
//         const options = {
//             key: import.meta.env.VITE_RAZORPAY_KEY,
//             amount: amount * 100,
//             currency: "INR",

//             name: "Bulk SMS Shop",
//             description: selectedPlan?.title,

//             prefill: {
//                 name: customer.name,
//                 email: customer.email,
//                 contact: customer.mobile,
//             },

//             modal: {
//                 ondismiss: function () {
//                     Swal.fire({
//                         icon: "info",
//                         title: "Payment Cancelled",
//                     });
//                 },
//             },

//             handler: async function (response) {
//                 try {
//                     setProcessing(true);

//                     Swal.fire({
//                         title: "Processing...",
//                         didOpen: () => Swal.showLoading(),
//                     });

//                     const res = await axios.post("/payment/store", {
//                         ...customer,
//                         plan_name: selectedPlan.title,
//                         amount: amount,
//                         payment_id: response.razorpay_payment_id,
//                     });

//                     Swal.close();

//                     setPaymentId(response.razorpay_payment_id);
//                     setOrderNumber(res.data.order.order_number);

//                     setShowModal(false);
//                     setShowInvoice(true);

//                 } catch (error) {
//                     Swal.fire({
//                         icon: "error",
//                         title: "Error",
//                         text: "Failed to save order.",
//                     });
//                 } finally {
//                     setProcessing(false);
//                 }
//             },
//         };

//         const razor = new window.Razorpay(options);

//         // FAILED PAYMENT
//         razor.on("payment.failed", async function (response) {
//             try {
//                 setProcessing(true);

//                 await axios.post("/payment/failed", {
//                     ...customer,
//                     plan_name: selectedPlan.title,
//                     amount: amount,
//                     failure_code: response.error.code,
//                     failure_reason: response.error.description,
//                 });

//                 Swal.fire({
//                     icon: "error",
//                     title: "Payment Failed",
//                     text: response.error.description,
//                 });

//             } finally {
//                 setProcessing(false);
//             }
//         });

//         razor.open();

//     } catch (error) {
//         Swal.fire({
//             icon: "error",
//             title: "Error",
//             text: error?.response?.data?.message || "Something went wrong",
//         });
//     }
// };

    return (
        <PageLayout title="Pricing - BULK SMS SHOP">

            <div className="bg-white overflow-hidden">

                {/* HERO */}
                <section className="relative overflow-hidden bg-white py-24 lg:py-32">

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
                            className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-200/40 rounded-full blur-[120px]"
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
                            className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[120px]"
                        />

                        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

                        {/* WAVE */}
                        <motion.div
                            animate={{
                                x: [0, 80, 0],
                            }}
                            transition={{
                                duration: 5,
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
                                    fillOpacity="1"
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

                    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="grid lg:grid-cols-2 gap-16 items-center">

                            {/* LEFT */}
                            <motion.div
                                initial={{ opacity: 0, x: -40 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.7 }}
                            >

                                <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">

                                    <Sparkles size={18} />

                                    Affordable Messaging Plans

                                </div>

                                <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">

                                    Flexible
                                    <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent pb-4">
                                        Pricing Plans
                                    </span>

                                </h1>

                                <p className="text-gray-600 text-lg leading-relaxed mt-8 max-w-2xl">

                                    Choose affordable Promotional SMS, Transactional SMS,
                                    Voice Calls and enterprise communication solutions
                                    for your business growth.

                                </p>

                                <p className="text-gray-500 text-lg leading-relaxed mt-5">

                                    High delivery success, instant activation,
                                    DLT compliance and enterprise-grade infrastructure.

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
                                        src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1200&auto=format&fit=crop"
                                        alt=""
                                        className="w-full h-[520px] object-cover rounded-[30px]"
                                    />

                                    <motion.div
                                        animate={{
                                            y: [0, -12, 0],
                                        }}
                                        transition={{
                                            duration: 3,
                                            repeat: Infinity,
                                        }}
                                        className="absolute bottom-10 -right-2 bg-white rounded-3xl shadow-2xl p-5 flex items-center gap-4 border border-gray-100"
                                    >

                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg">

                                            <Wallet size={24} />

                                        </div>

                                        <div>

                                            <p className="text-gray-900 font-black text-lg">
                                                Best Pricing
                                            </p>

                                            <span className="text-blue-600 font-semibold">
                                                Enterprise Plans Available
                                            </span>

                                        </div>

                                    </motion.div>

                                </div>

                            </motion.div>

                        </div>

                    </div>

                </section>



                {/* SMS PRICING */}
                <section className="py-24 bg-white">

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center mb-12">
                            <span className="inline-block px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold tracking-wide uppercase">
                                Affordable Pricing
                            </span>

                            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight leading-tight text-gray-900">
                                Promotional /  <span className="mt-2 pb-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                                    Transactional
                                </span> SMS
                            </h2>

                            <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
                                Choose the perfect SMS package for your business & reach your customers at scale.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

                            {smsPlans.map((plan, index) => {
                                const subtotal = plan.smsCount * plan.rate;
                                const gstAmount = subtotal * 0.18;
                                const total = subtotal + gstAmount;

                                return (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -10 }}
                                        className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-xl relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 opacity-60" />

                                        <div className="relative z-10">

                                            <h3 className="text-xl font-bold text-gray-900">
                                                {plan.title}
                                            </h3>

                                            <p className="text-cyan-600 font-semibold mt-6">
                                                ₹{plan.rate.toFixed(2)} / SMS
                                            </p>

                                            <h4 className="text-3xl font-bold text-gray-900 mt-3">
                                                ₹{Math.round(total).toLocaleString("en-IN")}
                                            </h4>

                                            <span className="text-gray-500 text-sm block">
                                                Inclusive GST 18%
                                            </span>


                                            <div className="space-y-4 mt-8">
                                                {plan.features.map((item, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-3"
                                                    >
                                                        <CheckCircle2
                                                            size={20}
                                                            className="text-cyan-600"
                                                        />

                                                        <span className="text-gray-700">
                                                            {item}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>

                                            {/* <button
                                                onClick={() => {
                                                    if (!auth?.user) {
                                                        setTab("login");
                                                        setAuthModal(true);
                                                        return;
                                                    }

                                                    setSelectedPlan({
                                                        ...plan,
                                                        subtotal,
                                                        gstAmount,
                                                        total,
                                                    });

                                                    setShowModal(true);
                                                }}
                                                 className={`mt-10 w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all
                                                   ${auth?.user
                                                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:scale-[1.02] active:scale-95"
                                                        : "bg-gray-300 text-gray-500 cursor-pointer opacity-80"
                                                    }
                                                  `}
                                            >
                                                {auth?.user ? (
                                                    <>
                                                        <ShoppingCart className="w-5 h-5" />
                                                        Buy Now
                                                    </>
                                                ) : (
                                                    <>
                                                        <LogIn className="w-5 h-5" />
                                                        Login to Buy
                                                    </>
                                                )}
                                            </button> */}


                                            <button
                                                onClick={() => {
                                                    if (!auth?.user) {
                                                        setSelectedPlan({
                                                            ...plan,
                                                            subtotal,
                                                            gstAmount,
                                                            total,
                                                        });

                                                        setShowModal(true); 
                                                        return;
                                                    }

                                                    setSelectedPlan({
                                                        ...plan,
                                                        subtotal,
                                                        gstAmount,
                                                        total,
                                                    });

                                                    setShowModal(true);
                                                }}
                                                className={`mt-10 w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all
                                                       ${auth?.user
                                                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:scale-[1.02] active:scale-95"
                                                        : "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:scale-[1.02] active:scale-95"
                                                    }
                                    `}
                                            >
                                                {auth?.user ? (
                                                    <>
                                                        <ShoppingCart className="w-5 h-5" />
                                                        Buy Now
                                                    </>
                                                ) : (
                                                    <>
                                                       <ShoppingCart className="w-5 h-5" />
                                                        Buy Now
                                                    </>
                                                )}
                                            </button>


                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>

                    </div>

                </section>


                {/* Email PRICING */}
                <section className="py-24 bg-white">

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center mb-12">
                            <span className="inline-block px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold tracking-wide uppercase">
                                High Delivery Rate
                            </span>

                            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                                Email <span className="mt-2 pb-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                                    Services
                                </span>
                            </h2>

                            <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
                                Reach thousands of customers instantly with reliable, scalable, and cost effective Bulk Email campaigns.
                            </p>
                        </div>

                        <div className="flex justify-center mt-10">
                            <div className="bg-gray-100 p-2 rounded-2xl flex gap-2">

                                <button
                                    onClick={() => setActiveTab("email")}
                                    className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all ${activeTab === "email"
                                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
                                        : "text-gray-600 hover:bg-white"
                                        }`}
                                >
                                    <Mail size={18} />
                                    Bulk Email
                                </button>

                                <button
                                    onClick={() => setActiveTab("smtp")}
                                    className={`flex items-center gap-2 px-8 py-3 rounded-xl font-semibold transition-all ${activeTab === "smtp"
                                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
                                        : "text-gray-600 hover:bg-white"
                                        }`}
                                >
                                    <Server size={18} />
                                    SMTP Email
                                </button>

                            </div>
                        </div>



                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

                            {(activeTab === "email" ? emails : smtpEmails).map((plan, index) => {

                                const count = plan.emailCount || plan.smtpCount;
                                const subtotal = count * plan.rate;
                                const gstAmount = subtotal * 0.18;
                                const total = subtotal + gstAmount;

                                return (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -10 }}
                                        className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-xl relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 opacity-60" />

                                        <div className="relative z-10">

                                            <h3 className="text-xl font-bold text-gray-900">
                                                {plan.title}
                                            </h3>

                                            <p className="text-cyan-600 font-semibold mt-6">
                                                ₹{plan.rate.toFixed(2)} / {activeTab === "email" ? "Email" : "SMTP Email"}
                                            </p>

                                            <h4 className="text-3xl font-bold text-gray-900 mt-3">
                                                ₹{Math.round(total).toLocaleString("en-IN")}
                                            </h4>

                                            <span className="text-gray-500 text-sm">
                                                Inclusive GST 18%
                                            </span>

                                            <div className="space-y-4 mt-8">
                                                {plan.features.map((item, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-3"
                                                    >
                                                        <CheckCircle2
                                                            size={20}
                                                            className="text-cyan-600"
                                                        />

                                                        <span className="text-gray-700">
                                                            {item}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>

                                            <button
                                                onClick={() => {
                                                    if (!auth?.user) {
                                                        setTab("login");
                                                        setAuthModal(true);
                                                        return;
                                                    }

                                                    setSelectedPlan({
                                                        ...plan,
                                                        subtotal,
                                                        gstAmount,
                                                        total,
                                                    });

                                                    setShowModal(true);
                                                }}
                                                className={`mt-10 w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all
        ${auth?.user
                                                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:scale-[1.02] active:scale-95"
                                                        : "bg-gray-300 text-gray-500 cursor-pointer opacity-80"
                                                    }
    `}
                                            >
                                                {auth?.user ? (
                                                    <>
                                                        <ShoppingCart className="w-5 h-5" />
                                                        Buy Now
                                                    </>
                                                ) : (
                                                    <>
                                                        <LogIn className="w-5 h-5" />
                                                        Login to Buy
                                                    </>
                                                )}
                                            </button>

                                        </div>
                                    </motion.div>
                                );
                            })}

                        </div>

                    </div>

                </section>

                {/* RCS */}
                <section className="py-24 bg-white">

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center mb-12">
                            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-100 bg-blue-50 text-blue-600 text-sm font-semibold">
                                Instant Communication Messaging
                            </span>

                            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                                Rich  <span className="mt-2 pb-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                                    Communication
                                </span> Messaging
                            </h2>

                            <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
                                Deliver automated voice messages, alerts, reminders, and promotional campaigns to thousands of customers in seconds.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

                            {rcsServices.map((plan, index) => {

                                const subtotal = plan.rcsCount * plan.rate;
                                const gstAmount = subtotal * 0.18;
                                const total = subtotal + gstAmount;

                                return (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -10 }}
                                        className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-xl relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 opacity-60" />

                                        <div className="relative z-10">

                                            <h3 className="text-xl font-bold text-gray-900">
                                                {plan.title}
                                            </h3>

                                            <p className="text-cyan-600 font-semibold mt-6">
                                                ₹{plan.rate.toFixed(2)} / RCS
                                            </p>

                                            <h4 className="text-3xl font-bold text-gray-900 mt-3">
                                                ₹{Math.round(total).toLocaleString("en-IN")}
                                            </h4>

                                            <span className="text-gray-500 text-sm">
                                                Inclusive GST 18%
                                            </span>

                                            <div className="space-y-4 mt-8">

                                                {plan.features.map((item, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-3"
                                                    >
                                                        <CheckCircle2
                                                            size={20}
                                                            className="text-cyan-600"
                                                        />

                                                        <span className="text-gray-700">
                                                            {item}
                                                        </span>
                                                    </div>
                                                ))}

                                            </div>
                                            <button
                                                onClick={() => {
                                                    if (!auth?.user) {
                                                        setTab("login");
                                                        setAuthModal(true);
                                                        return;
                                                    }

                                                    setSelectedPlan({
                                                        ...plan,
                                                        subtotal,
                                                        gstAmount,
                                                        total,
                                                    });

                                                    setShowModal(true);
                                                }}
                                                className={`mt-10 w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all
                                                        ${auth?.user
                                                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:scale-[1.02] active:scale-95"
                                                        : "bg-gray-300 text-gray-500 cursor-pointer opacity-80"
                                                    }
                                                    `}
                                            >
                                                {auth?.user ? (
                                                    <>
                                                        <ShoppingCart className="w-5 h-5" />
                                                        Buy Now
                                                    </>
                                                ) : (
                                                    <>
                                                        <LogIn className="w-5 h-5" />
                                                        Login to Buy
                                                    </>
                                                )}
                                            </button>

                                        </div>

                                    </motion.div>
                                );
                            })}

                        </div>
                    </div>

                </section>


                {/* Whatsapp Marketing*/}
                <section className="py-24 bg-white">

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center mb-12">
                            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-100 bg-blue-50 text-blue-600 text-sm font-semibold">
                                Smart Business Communication
                            </span>

                            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                                WhatsApp  <span className="mt-2 pb-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                                    Marketing
                                </span>
                            </h2>

                            <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
                                Establish a professional business presence with dedicated virtual numbers for calls, customer support, and lead management.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

                            {whatsappMarketing.map((plan, index) => {

                                const subtotal = plan.whatsappCount * plan.rate;
                                const gstAmount = subtotal * 0.18;
                                const total = subtotal + gstAmount;

                                return (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -10 }}
                                        className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-xl relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 opacity-60" />

                                        <div className="relative z-10">

                                            <h3 className="text-xl font-bold text-gray-900">
                                                {plan.title}
                                            </h3>

                                            <p className="text-cyan-600 font-semibold mt-6">
                                                ₹{plan.rate.toFixed(2)} / WhatsApp
                                            </p>

                                            <h4 className="text-3xl font-bold text-gray-900 mt-3">
                                                ₹{Math.round(total).toLocaleString("en-IN")}
                                            </h4>

                                            <span className="text-gray-500 text-sm">
                                                Inclusive GST 18%
                                            </span>

                                            <div className="space-y-4 mt-8">

                                                {plan.features.map((item, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-3"
                                                    >
                                                        <CheckCircle2
                                                            size={20}
                                                            className="text-cyan-600"
                                                        />

                                                        <span className="text-gray-700">
                                                            {item}
                                                        </span>
                                                    </div>
                                                ))}

                                            </div>

                                            <button
                                                onClick={() => {
                                                    if (!auth?.user) {
                                                        setTab("login");
                                                        setAuthModal(true);
                                                        return;
                                                    }

                                                    setSelectedPlan({
                                                        ...plan,
                                                        subtotal,
                                                        gstAmount,
                                                        total,
                                                    });

                                                    setShowModal(true);
                                                }}
                                                className={`mt-10 w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all
                                                        ${auth?.user
                                                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:scale-[1.02] active:scale-95"
                                                        : "bg-gray-300 text-gray-500 cursor-pointer opacity-80"
                                                    }
                                                    `}
                                            >
                                                {auth?.user ? (
                                                    <>
                                                        <ShoppingCart className="w-5 h-5" />
                                                        Buy Now
                                                    </>
                                                ) : (
                                                    <>
                                                          <ShoppingCart className="w-5 h-5" />
                                                        Buy Now
                                                    </>
                                                )}
                                            </button>

                                        </div>

                                    </motion.div>
                                );
                            })}

                        </div>

                    </div>

                </section>


                {/* MISSED CALL NUMBER*/}
                <section className="py-24 bg-white">

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                        <div className="text-center mb-12">
                            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-100 bg-blue-50 text-blue-600 text-sm font-semibold">
                                Lead Generation Solution
                            </span>

                            <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                                Missed Call <span className="mt-2 pb-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                                    Numbers
                                </span>
                            </h2>

                            <p className="mt-4 text-gray-600 max-w-2xl mx-auto text-lg">
                                Capture customer inquiries, generate qualified leads, and run engagement campaigns with dedicated missed call numbers.
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

                            {missedCall.map((plan, index) => {

                                const subtotal = plan.months * plan.rate;
                                const gstAmount = subtotal * 0.18;
                                const total = subtotal + gstAmount;

                                return (
                                    <motion.div
                                        key={index}
                                        whileHover={{ y: -10 }}
                                        className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-xl relative overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 opacity-60" />

                                        <div className="relative z-10">

                                            <h3 className="text-xl font-bold text-gray-900">
                                                {plan.title}
                                            </h3>

                                            <p className="text-cyan-600 font-semibold mt-6">
                                                ₹{plan.rate.toLocaleString("en-IN")} / Month
                                            </p>

                                            <h4 className="text-3xl font-bold text-gray-900 mt-3">
                                                ₹{Math.round(total).toLocaleString("en-IN")}
                                            </h4>

                                            <span className="text-gray-500 text-sm">
                                                Inclusive GST 18%
                                            </span>

                                            <div className="space-y-4 mt-8">
                                                {plan.features.map((item, i) => (
                                                    <div
                                                        key={i}
                                                        className="flex items-center gap-3"
                                                    >
                                                        <CheckCircle2
                                                            size={20}
                                                            className="text-cyan-600"
                                                        />

                                                        <span className="text-gray-700">
                                                            {item}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>

                                            <button
                                                onClick={() => {
                                                    if (!auth?.user) {
                                                        setTab("login");
                                                        setAuthModal(true);
                                                        return;
                                                    }

                                                    setSelectedPlan({
                                                        ...plan,
                                                        subtotal,
                                                        gstAmount,
                                                        total,
                                                    });

                                                    setShowModal(true);
                                                }}
                                                className={`mt-10 w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all
                                                        ${auth?.user
                                                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:scale-[1.02] active:scale-95"
                                                        : "bg-gray-300 text-gray-500 cursor-pointer opacity-80"
                                                    }
                                                    `}
                                            >
                                                {auth?.user ? (
                                                    <>
                                                        <ShoppingCart className="w-5 h-5" />
                                                        Buy Now
                                                    </>
                                                ) : (
                                                    <>
                                                        <LogIn className="w-5 h-5" />
                                                        Login to Buy
                                                    </>
                                                )}
                                            </button>

                                        </div>

                                    </motion.div>
                                );
                            })}

                        </div>

                    </div>

                </section>

            </div>

            <PurchaseModal
                isOpen={showModal}
                onClose={handleCloseModal}
                plan={selectedPlan}
                customer={customer}
                setCustomer={setCustomer}
                onPay={handlePayment}
                authUser={auth?.user}
                loading={processing}
                emailSent={emailSent}
                emailVerified={emailVerified}
            // verificationPassword={verificationPassword}
            // setVerificationPassword={setVerificationPassword}
            // sendVerification={sendVerification}
            // verifyPassword={verifyPassword}
            />


            <InvoiceModal

                isOpen={showInvoice}
                onClose={() => setShowInvoice(false)}
                customer={customer}
                plan={selectedPlan}
                paymentId={paymentId}
                orderNumber={orderNumber}
            />


            {/* <AuthModal
                open={authModal}
                setOpen={setAuthModal}
                tab={tab}
                setTab={setTab}
            /> */}
        </PageLayout>
    );
};

export default Pricing;
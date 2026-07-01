import {
    CheckCircle,
    Zap,
    BarChart3,
    Smartphone,
    Headphones,
    Users,
    Gift,
    TrendingUp,
    Repeat,
    Megaphone,
    Building2,
    HeartPulse,
    Utensils,
    Plane,
    Home,
    User,
    Phone,
    Mail,
    MessageSquare,
    LayoutDashboard,
    IndianRupee,
    ShoppingCart,
    ShoppingBag,
    GraduationCap, ChevronDown, CreditCard, FileText, Send, Rocket, PhoneCall, Star
} from "lucide-react";

import PageLayout from "@/Components/PageLayout";
import AuthModal from "@/Components/Auth/AuthModal";
import PurchaseModal from "@/Components/PurchaseModal";
import Swal from "sweetalert2";
import InvoiceModal from "@/Components/InvoiceModal";
import { usePage, useForm } from "@inertiajs/react";

import { useState, useEffect } from "react";

import { motion } from "framer-motion";

export default function BulkSMSLanding({ razorpayKey }) {
    const { flash, settings } = usePage().props;

    const { data, setData, post, errors, reset } = useForm({
        name: "",
        email: "",
        mobile: "",
        product: "",
        message: "",
        captcha: "",
    });

    const [captchaQ, setCaptchaQ] = useState("");
    const [captchaInput, setCaptchaInput] = useState("");
    const [captchaError, setCaptchaError] = useState("");




    const loadCaptcha = () => {
        fetch(route("captcha-top"))
            .then((res) => res.json())
            .then((data) => {
                setCaptchaQ(data.question);
                setCaptchaInput("");
                setCaptchaError("");
            });
    };

    useEffect(() => {
        loadCaptcha();
    }, []);


    const [bottomCaptchaQ, setBottomCaptchaQ] = useState("");

    const loadBottomCaptcha = () => {
        fetch(route("captcha-bottom"))
            .then((res) => res.json())
            .then((data) => {
                setBottomCaptchaQ(data.question);
                leadForm.setData("captcha", "");
            });
    };

    useEffect(() => {
        loadBottomCaptcha();
    }, []);




    const submit = (e) => {
        e.preventDefault();

         // Name
    if (!data.name.trim()) {
        Swal.fire("Error", "Name is required.", "error");
        return;
    }

    if (data.name.trim().length > 33) {
        Swal.fire("Error", "Name must be maximum 33 characters.", "error");
        return;
    }

    // Email
    if (!data.email.trim()) {
        Swal.fire("Error", "Email is required.", "error");
        return;
    }

    if (data.email.length > 30) {
        Swal.fire("Error", "Email must be maximum 30 characters.", "error");
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(data.email)) {
        Swal.fire("Error", "Please enter a valid email address.", "error");
        return;
    }

    // Mobile
    if (!/^[0-9]{10}$/.test(data.mobile)) {
        Swal.fire("Error", "Mobile number must be exactly 10 digits.", "error");
        return;
    }

    // Product
    if (!data.product) {
        Swal.fire("Error", "Please select SMS Requirement.", "error");
        return;
    }

    // Message
    if (!data.message.trim()) {
        Swal.fire("Error", "Message is required.", "error");
        return;
    }

    if (data.message.length > 500) {
        Swal.fire("Error", "Message must be maximum 500 characters.", "error");
        return;
    }

    // Captcha
    if (!data.captcha) {
        Swal.fire("Error", "Please enter captcha answer.", "error");
        return;
    }

        post(route("enquiry.store"), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
            },
        });
    };


    const leadForm = useForm({
        name: "",
        company_name: "",
        mobile: "",
        email: "",
        sms_requirement: "",
        captcha: "",
    });

    const submitLeadForm = (e) => {
        e.preventDefault();

          const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!leadForm.data.name.trim()) {
        Swal.fire({
            icon: "error",
            title: "Validation Error",
            text: "Please enter your name.",
        });
        return;
    }

    if (leadForm.data.name.length > 33) {
        Swal.fire({
            icon: "error",
            title: "Validation Error",
            text: "Name should not exceed 33 characters.",
        });
        return;
    }

    if (!leadForm.data.company_name.trim()) {
        Swal.fire({
            icon: "error",
            title: "Validation Error",
            text: "Please enter organisation name.",
        });
        return;
    }

    if (leadForm.data.company_name.length > 50) {
        Swal.fire({
            icon: "error",
            title: "Validation Error",
            text: "Organisation name should not exceed 50 characters.",
        });
        return;
    }

    if (!/^\d{10}$/.test(leadForm.data.mobile)) {
        Swal.fire({
            icon: "error",
            title: "Validation Error",
            text: "Please enter a valid 10-digit mobile number.",
        });
        return;
    }

    if (!emailRegex.test(leadForm.data.email)) {
        Swal.fire({
            icon: "error",
            title: "Validation Error",
            text: "Please enter a valid email address.",
        });
        return;
    }

    if (leadForm.data.email.length > 30) {
        Swal.fire({
            icon: "error",
            title: "Validation Error",
            text: "Email should not exceed 30 characters.",
        });
        return;
    }

    if (!leadForm.data.sms_requirement) {
        Swal.fire({
            icon: "error",
            title: "Validation Error",
            text: "Please select SMS requirement.",
        });
        return;
    }

    if (!leadForm.data.captcha) {
        Swal.fire({
            icon: "error",
            title: "Validation Error",
            text: "Please enter captcha answer.",
        });
        return;
    }


        leadForm.post(route("lead.store"), {
            preserveScroll: true,
            onSuccess: () => {
                leadForm.reset();
            },
        });
    };


    useEffect(() => {
        if (flash.success) {
            Swal.fire({
                icon: "success",
                title: "Success",
                text: flash.success,
                confirmButtonText: "OK",
            });
        }

        if (flash.error) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: flash.error,
                confirmButtonText: "OK",
            });
        }
    }, [flash]);

    const [openIndex, setOpenIndex] = useState(null);

    //  auth model
    const [authModal, setAuthModal] = useState(false);
    const [tab, setTab] = useState("login");

    const faqs = [
        {
            q: "Do I need DLT registration?",
            a: "Yes, for sending SMS in India. Our team can guide you through the process.",
        },
        {
            q: "How soon can I start sending SMS?",
            a: "After account activation and DLT compliance.",
        },
        {
            q: "Can I schedule campaigns?",
            a: "Yes, you can schedule messages in advance.",
        },
        {
            q: "Do unused SMS credits expire?",
            a: "Please mention your actual validity policy (e.g., 365 days).",
        },
        {
            q: "Can I upload contacts in bulk?",
            a: "Yes, through Excel or CSV files.",
        },
    ];

    const fadeUp = {
        hidden: { opacity: 0, y: 40 },
        show: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };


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

    const { auth } = usePage().props;



    const handlePayment = async () => {
        try {
            const amount = Number(selectedPlan?.total ?? 0);

            const options = {
                key: razorpayKey,
                // key: import.meta.env.VITE_RAZORPAY_KEY,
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


    const containerVariants = {
        hidden: {},
        show: {
            transition: {
                staggerChildren: 0.12,
            },
        },
    };

    const itemVariants = {
        hidden: {
            opacity: 0,
            y: 25,
        },
        show: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.5,
            },
        },
    };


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


    const plans = [
        {
            name: "Starter",
            sms: 1000,
            price: 365,
            popular: false,
            planId: "starter_1000",
        },
        {
            name: "Business",
            sms: 10000,
            price: 2000,
            popular: true,
            planId: "business_10000",
        },
        {
            name: "Growth",
            sms: 20000,
            price: 3500,
            popular: false,
            planId: "growth_20000",
        },
    ];


    const [customer, setCustomer] = useState({
        name: "",
        email: "",
        mobile: "",
        company_name: "",
        gst_number: "",
        address: ""
    });


    const openModal = (plan) => {
        console.log(plan)
        const count =
            plan.sms ??
            0;

        const title = `${plan.sms} SMS`;
        const smsCount = Number(count);
        const total = Math.round(plan.price);

        setSelectedPlan({
            ...plan,
            smsCount,
            title,
            total,
        });

        setCustomer({
            name: auth?.user?.name || "",
            email: auth?.user?.email || "",
            mobile: auth?.user?.phone_number || "",
            company_name: auth?.user?.company_name || "",
            gst_number: auth?.user?.gst_no || "",
            address: auth?.user?.address || "",
        });

        setShowModal(true);

    };

    return (
        <PageLayout title="Bulk SMS Shop">
            <div className="bg-white text-gray-900">

                {/* ================= HERO ================= */}
                <motion.section
                    initial="hidden"
                    animate="show"
                    variants={fadeUp}
                    className="relative overflow-hidden py-8 px-6 bg-gradient-to-br from-blue-50 via-white to-indigo-50"
                >

                    {/* 🌈 MODERN ANIMATED BACKGROUND */}
                    <div className="absolute inset-0 overflow-hidden">

                        {/* Gradient Base Animation */}
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-100 via-white to-indigo-100 animate-gradient-x"></div>

                        {/* Floating Blobs */}
                        <div className="absolute w-[500px] h-[500px] bg-blue-400/20 rounded-full blur-3xl top-[-120px] left-[-120px] animate-float-slow"></div>

                        <div className="absolute w-[450px] h-[450px] bg-indigo-400/20 rounded-full blur-3xl bottom-[-150px] right-[-120px] animate-float-medium"></div>

                        <div className="absolute w-[300px] h-[300px] bg-purple-400/20 rounded-full blur-2xl top-[40%] left-[60%] animate-float-fast"></div>

                        {/* Soft Grid Overlay */}
                        <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(to_right,#3b82f6_1px,transparent_1px),linear-gradient(to_bottom,#3b82f6_1px,transparent_1px)] bg-[size:60px_60px]"></div>

                    </div>

                    <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center relative z-10">

                        {/* LEFT CONTENT */}
                        <div>

                            <motion.h1
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight"
                            >
                                Buy Bulk SMS As Low As{" "}
                                <span className="text-blue-600">₹0.13/SMS</span>
                            </motion.h1>

                            <motion.p
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                                className="mt-6 text-lg text-gray-600 max-w-xl"
                            >
                                Reach your customers instantly with reliable and affordable Bulk SMS services.
                                Run campaigns, promotions, alerts & marketing messages in seconds.
                            </motion.p>

                            {/* CTA */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6 }}
                                className="mt-8 flex flex-col sm:flex-row gap-4"
                            >
                                <button onClick={() => {
                                    setTab("register");
                                    setAuthModal(true);
                                }} className="flex items-center justify-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:scale-105 transition shadow-lg">
                                    <Rocket size={18} />
                                    Get Started Now
                                </button>

                                <a
                                    href="tel:+919810699052"
                                    className="flex items-center justify-center gap-2 border border-gray-300 px-6 py-3 rounded-xl hover:bg-white transition"
                                >
                                    <PhoneCall size={18} />
                                    Talk to Expert
                                </a>
                            </motion.div>
                            {/* TRUST BADGES */}
                            <div className="mt-8 flex flex-wrap gap-3 text-sm text-gray-600">

                                {/* DLT */}
                                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow hover:shadow-md transition">
                                    <CheckCircle size={16} className="text-green-500" />
                                    <span>DLT Compliant</span>
                                </div>

                                {/* FAST DELIVERY */}
                                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow hover:shadow-md transition">
                                    <Zap size={16} className="text-yellow-500" />
                                    <span>Fast Delivery</span>
                                </div>

                                {/* REPORTS */}
                                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow hover:shadow-md transition">
                                    <BarChart3 size={16} className="text-blue-500" />
                                    <span>Real-Time Reports</span>
                                </div>

                                {/* CAMPAIGN MANAGEMENT */}
                                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow hover:shadow-md transition">
                                    <Smartphone size={16} className="text-purple-500" />
                                    <span>Easy Campaign Management</span>
                                </div>

                                {/* SUPPORT */}
                                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow hover:shadow-md transition">
                                    <Headphones size={16} className="text-indigo-500" />
                                    <span>Dedicated Support</span>
                                </div>

                            </div>

                        </div>


                        {/* RIGHT FORM SECTION */}
                        <motion.div
                            initial={{ opacity: 0, x: 80 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            whileHover={{ y: -5 }}
                            className="relative"
                        >
                            <motion.div
                                animate={{
                                    y: [0, -8, 0],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="bg-white rounded-3xl shadow-xl p-8 border border-slate-100"
                            >
                                <motion.h3
                                    variants={itemVariants}
                                    initial="hidden"
                                    animate="show"
                                    className="text-2xl font-bold mb-2"
                                >
                                    Get Started Today
                                </motion.h3>

                                <motion.p
                                    variants={itemVariants}
                                    initial="hidden"
                                    animate="show"
                                    className="text-gray-500 mb-6"
                                >
                                    Request a free SMS pricing quote.
                                </motion.p>

                                <motion.form
                                    onSubmit={submit}
                                    variants={containerVariants}
                                    initial="hidden"
                                    animate="show"
                                    className="space-y-4"
                                >
                                    <div>
                                        <motion.input
                                            variants={itemVariants}
                                            whileFocus={{ scale: 1.02 }}
                                            type="text"
                                            maxLength={33}
                                            value={data.name}
                                             onChange={(e) =>
                                                setData("name", e.target.value.replace(/[^a-zA-Z\s]/g, ""))
                                            }
                                            placeholder="Full Name"
                                            className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                        />

                                        {errors.name && (
                                            <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                                        )}
                                    </div>

                                    <div>
                                        <motion.input
                                            variants={itemVariants}
                                            whileFocus={{ scale: 1.02 }}
                                            type="email"
                                            value={data.email}
                                            maxLength={30}
                                            onChange={(e) => setData("email", e.target.value.trim())}
                                            placeholder="Email Address"
                                            className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        {errors.email && (
                                            <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                                        )}
                                    </div>

                                    <div>
                                        <motion.input
                                            variants={itemVariants}
                                            whileFocus={{ scale: 1.02 }}
                                            type="tel"
                                            maxLength={10}
                                            value={data.mobile}
                                             onChange={(e) => {
                                               const value = e.target.value.replace(/\D/g, "");
                                                 setData("mobile", value);
                                                }}
                                            placeholder="Mobile Number"
                                            className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                        />
                                        {errors.mobile && (
                                            <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>
                                        )}
                                    </div>

                                    <div>
                                        <motion.select
                                            variants={itemVariants}
                                            value={data.product}
                                            onChange={(e) => setData("product", e.target.value)}
                                            whileFocus={{ scale: 1.02 }}
                                            className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                        >
                                          <option value="">Select SMS Volume</option>
                                            <option value="1000 SMS">1,000 SMS</option>
                                            <option value="10000 SMS">10,000 SMS</option>
                                            <option value="20000 SMS">20,000 SMS</option>
                                            <option value="50000 SMS">50,000 SMS</option>
                                            <option value="100000 SMS">1,00,000 SMS</option>
                                            <option value="more_than_1_lakh">More than 1 Lakh</option>
                                        </motion.select>

                                        {errors.product && (
                                            <p className="text-red-500 text-sm mt-1">{errors.product}</p>
                                        )}
                                    </div>


                                       <div>
                                    <motion.textarea
                                        variants={itemVariants}
                                        whileFocus={{ scale: 1.02 }}
                                        value={data.message}
                                        maxLength={500}
                                        onChange={(e) => setData("message", e.target.value)}
                                        rows="4"
                                        placeholder="Your Message"
                                        className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                                    />

                                     <span className="text-gray-400 text-sm text-right block">
                                        {data.message.length}/500
                                        </span>
                                        </div>

                                    <div className="flex items-center gap-3">
                                        <div className="bg-gray-100 px-4 py-2 rounded-xl font-bold">
                                            {captchaQ}
                                        </div>

                                        <button
                                            type="button"
                                            onClick={loadCaptcha}
                                            className="text-blue-600 text-sm"
                                        >
                                            Refresh
                                        </button>
                                    </div>

                                    <input
                                        type="number"
                                        value={data.captcha}
                                        onChange={(e) => setData("captcha", e.target.value)}
                                        placeholder="Answer"
                                        className="border p-3 rounded-xl w-fit"
                                    />

                                    {errors.captcha && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.captcha}
                                        </p>
                                    )}

                                    <motion.button
                                        variants={itemVariants}
                                        disabled={processing}
                                        whileHover={{
                                            scale: 1.03,
                                            boxShadow: "0 20px 40px rgba(37,99,235,0.25)",
                                        }}
                                        whileTap={{ scale: 0.97 }}
                                        type="submit"
                                        className="group w-full bg-gradient-to-r from-cyan-500 to-blue-600 h-14 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 shadow-2xl text-white"
                                    >
                                        {processing ? "Submitting..." : "Get Pricing"}

                                        <Send
                                            className="group-hover:translate-x-1 transition-transform"
                                            size={18}
                                        />
                                    </motion.button>
                                </motion.form>
                            </motion.div>
                        </motion.div>

                     

                    </div>

                </motion.section>

                {/* ================= PRICING ================= */}
                <section className="py-16 px-6 bg-gray-50">
                    <div className="max-w-6xl mx-auto text-center">

                        <h2 className="text-3xl font-bold mb-10">
                            Pricing Plans
                        </h2>

                        <div className="grid md:grid-cols-3 gap-8">

                            {plans.map((plan, i) => (
                                <motion.div
                                    key={plan.planId}
                                    whileHover={{ scale: 1.06, y: -10 }}
                                    transition={{ type: "spring", stiffness: 200 }}
                                    className={`relative p-6 rounded-2xl bg-white shadow-lg border transition-all
                                                ${plan.popular ? "border-blue-600 shadow-blue-200 scale-105" : ""}
                                            `}
                                >

                                    {/* ⭐ Most Popular */}
                                    {plan.popular && (
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                            <span className="flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-black text-xs font-bold px-4 py-1 rounded-full shadow-md animate-pulse">
                                                <Star size={14} />
                                                Most Popular
                                            </span>
                                        </div>
                                    )}

                                    {/* PLAN NAME */}
                                    <h3 className="text-xl font-semibold mt-2 flex items-center justify-center gap-2">
                                        <TrendingUp size={18} className="text-blue-500" />
                                        {plan.name}
                                    </h3>

                                    {/* SMS */}
                                    <p className="text-gray-500 mt-2">
                                        {plan.sms.toLocaleString()} SMS
                                    </p>

                                    {/* PRICE */}
                                    <p className={`text-3xl font-bold mt-3 ${plan.popular ? "text-blue-600" : ""}`}>
                                        ₹{plan.price}
                                    </p>

                                    {plan.popular && (
                                        <p className="text-sm text-gray-500 mt-2">
                                            Best value for growing businesses
                                        </p>
                                    )}

                                    {/* CTA (IMPORTANT FOR PAYMENT) */}
                                    <button
                                        onClick={() => openModal(plan)}
                                        className={`mt-6 w-full flex items-center justify-center gap-2 py-3 rounded-xl text-white transition
                                           ${plan.popular
                                                ? "bg-gradient-to-r from-blue-600 to-indigo-600 hover:scale-105 shadow-lg"
                                                : "bg-blue-600 hover:bg-blue-700"
                                            }
                                            `}
                                    >
                                        <ShoppingCart size={18} />
                                        Buy Now
                                    </button>

                                </motion.div>
                            ))}

                        </div>
                    </div>
                </section>
                {/* ================= HOW IT WORKS ================= */}
                <section className="py-20 px-6 bg-gradient-to-b from-white to-gray-50">
                    <div className="max-w-6xl mx-auto text-center">

                        <h2 className="text-3xl md:text-4xl font-bold mb-14">
                            How It Works
                        </h2>

                        <div className="grid md:grid-cols-5 gap-6 relative">

                            {/* LINE (desktop) */}
                            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-[2px] bg-blue-100 -z-10"></div>

                            {[
                                {
                                    icon: Phone,
                                    title: "Contact Us"
                                },
                                {
                                    icon: CreditCard,
                                    title: "Choose a Plan"
                                },
                                {
                                    icon: FileText,
                                    title: "Share Documents"
                                },
                                {
                                    icon: Send,
                                    title: "Send SMS Campaigns"
                                },
                                {
                                    icon: BarChart3,
                                    title: "Track Results"
                                }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    whileHover={{ scale: 1.08, y: -8 }}
                                    transition={{ type: "spring", stiffness: 200 }}
                                    className="relative bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition border"
                                >

                                    {/* STEP NUMBER */}
                                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs px-3 py-1 rounded-full shadow">
                                        Step {i + 1}
                                    </div>

                                    {/* ICON */}
                                    <div className="flex justify-center mb-4 mt-3">
                                        <item.icon size={28} className="text-blue-600" />
                                    </div>

                                    {/* TITLE */}
                                    <h3 className="font-semibold text-gray-800">
                                        {item.title}
                                    </h3>

                                </motion.div>
                            ))}

                        </div>
                    </div>
                </section>

                {/* ================= LEAD FORM ================= */}
                <section className="py-20 px-6 bg-gradient-to-b from-blue-50 to-white">
                    <div className="max-w-5xl mx-auto text-center">

                        {/* Heading */}
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Start Sending Bulk SMS Today
                        </h2>

                        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                            Get affordable SMS credits and reach thousands of customers instantly.
                        </p>

                        {/* Form Card */}
                        <div className="mt-10 bg-white shadow-xl rounded-2xl p-8 md:p-10">
                            <div className="mt-12 relative">

                                {/* Glow background */}
                                <div className="relative inset-0 bg-gradient-to-r from-blue-100 via-indigo-100 to-purple-100 blur-3xl opacity-40 rounded-3xl"></div>

                                <form className="grid md:grid-cols-2 gap-6 text-left" onSubmit={submitLeadForm}>

                                    {/* NAME */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold mb-2 text-gray-700">
                                            <User size={16} className="text-blue-600" /> Name
                                        </label>
                                        <input
                                            type="text"
                                            value={leadForm.data.name}
                                            maxLength={33}
                                             onChange={(e) => {
                                            const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                                            leadForm.setData("name", value);
                                        }}
                                           placeholder="Enter your name"
                                            className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition group-hover:border-blue-300"
                                        />
                                        {leadForm.errors.name && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {leadForm.errors.name}
                                            </p>
                                        )}
                                    </div>

                                    {/* ORGANISATION */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold mb-2 text-gray-700">
                                            <Building2 size={16} className="text-indigo-600" /> Organisation
                                        </label>
                                        <input
                                            type="text"
                                            placeholder="Company / Business name"
                                            maxLength={50}
                                            value={leadForm.data.company_name}
                                            onChange={(e) => leadForm.setData("company_name", e.target.value)}
                                            className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                                        />
                                        {leadForm.errors.company_name && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {leadForm.errors.company_name}
                                            </p>
                                        )}
                                    </div>

                                    {/* MOBILE */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold mb-2 text-gray-700">
                                            <Phone size={16} className="text-green-600" /> Mobile Number
                                        </label>
                                        <input
                                            type="tel"
                                            maxLength={10}
                                            value={leadForm.data.mobile}
                                             onChange={(e) => {
                                                    const value = e.target.value.replace(/\D/g, "");
                                                    leadForm.setData("mobile", value);
                                                }}
                                            
                                            placeholder="Enter mobile number"
                                            className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-green-500 transition"
                                        />
                                        {leadForm.errors.mobile && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {leadForm.errors.mobile}
                                            </p>
                                        )}
                                    </div>

                                    {/* EMAIL */}
                                    <div className="group">
                                        <label className="flex items-center gap-2 text-sm font-semibold mb-2 text-gray-700">
                                            <Mail size={16} className="text-purple-600" /> Email Address
                                        </label>
                                        <input
                                            type="email"
                                            value={leadForm.data.email}
                                             maxLength={30}
                                            onChange={(e) => leadForm.setData("email", e.target.value)}
                                            placeholder="Enter email address"
                                            className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-purple-500 transition"
                                        />
                                        {leadForm.errors.email && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {leadForm.errors.email}
                                            </p>
                                        )}
                                    </div>

                                    {/* SMS REQUIREMENT */}
                                    <div className="md:col-span-2 group">
                                        <label className="flex items-center gap-2 text-sm font-semibold mb-2 text-gray-700">
                                            <MessageSquare size={16} className="text-pink-600" /> Monthly SMS Requirement
                                        </label>
                                        <select
                                            value={leadForm.data.sms_requirement}
                                            onChange={(e) =>
                                                leadForm.setData("sms_requirement", e.target.value)
                                            }

                                            className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500 transition"
                                        >
                                            <option value="">Select SMS Volume</option>
                                            <option value="1000 SMS">1,000 SMS</option>
                                            <option value="10000 SMS">10,000 SMS</option>
                                            <option value="20000 SMS">20,000 SMS</option>
                                            <option value="50000 SMS">50,000 SMS</option>
                                            <option value="100000 SMS">1,00,000 SMS</option>
                                            <option value="more_than_1_lakh">More than 1 Lakh</option>
                                        </select>

                                        {leadForm.errors.sms_requirement && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {leadForm.errors.sms_requirement}
                                            </p>
                                        )}
                                    </div>

                                    {/* CAPTCHA */}
                                    <div className="md:col-span-2">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className="bg-gray-100 px-4 py-2 rounded-xl font-bold">
                                                {bottomCaptchaQ}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={loadBottomCaptcha}
                                                className="text-blue-600 text-sm hover:underline"
                                            >
                                                Refresh
                                            </button>
                                        </div>

                                        <input
                                            type="number"
                                            value={leadForm.data.captcha}
                                            onChange={(e) => leadForm.setData("captcha", e.target.value)}
                                            placeholder="Enter Captcha Answer"
                                            className="w-fit border border-gray-200 rounded-xl p-3"
                                        />

                                        {leadForm.errors.captcha && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {leadForm.errors.captcha}
                                            </p>
                                        )}
                                    </div>

                                    {/* CTA */}
                                    <div className="md:col-span-2 mt-2">
                                        <button
                                            type="submit"
                                            disabled={leadForm.processing}
                                            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:scale-[1.02] transition shadow-lg"
                                        >
                                            <Rocket size={18} />
                                            {leadForm.processing ? "Submitting..." : "Get Started Now"}
                                        </button>

                                        <p className="text-xs text-gray-500 text-center mt-3">
                                            No spam • Quick response • Free consultation
                                        </p>
                                    </div>

                                </form>

                            </div>
                        </div>
                    </div>
                </section>

                {/* /* ================= WHY CHOOSE =================  */}
                <section className="py-20 px-6 bg-gradient-to-b from-white to-gray-50">
                    <div className="max-w-6xl mx-auto text-center">

                        {/* Heading */}
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Why Choose Bulk SMS Shop?
                        </h2>

                        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                            Powerful features designed to help your business grow faster with SMS marketing.
                        </p>

                        {/* Cards */}
                        <div className="mt-14 grid md:grid-cols-3 gap-8 text-left">

                            {[
                                { icon: Zap, title: "Instant Customer Reach", desc: "Deliver messages directly to your customers' mobile phones instantly.", color: "from-yellow-400 to-orange-500" },
                                { icon: IndianRupee, title: "Affordable Pricing", desc: "Cost-effective plans designed for startups and small businesses.", color: "from-green-400 to-emerald-600" },
                                { icon: TrendingUp, title: "High Delivery Rate", desc: "Reliable routes ensure your messages reach customers quickly.", color: "from-blue-400 to-indigo-600" },
                                { icon: LayoutDashboard, title: "User-Friendly Dashboard", desc: "Upload contacts, create campaigns, and track performance easily.", color: "from-purple-400 to-pink-500" },
                                { icon: BarChart3, title: "Real-Time Reports", desc: "Monitor delivery status and campaign performance instantly.", color: "from-cyan-400 to-blue-600" },
                                { icon: Headphones, title: "Dedicated Support", desc: "Get assistance whenever you need help from our support team.", color: "from-red-400 to-rose-600" },
                            ].map((item, i) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={i}
                                        className="group p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-gray-100"
                                    >
                                        {/* Icon */}
                                        <div className={`w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-r ${item.color} text-white shadow-md group-hover:scale-110 transition`}>
                                            <Icon size={20} />
                                        </div>

                                        {/* Title */}
                                        <h3 className="font-semibold text-lg mt-4 group-hover:text-blue-600 transition">
                                            {item.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </section>


                {/* /* ================= INDUSTRIES ================= */}
                <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
                    <div className="max-w-6xl mx-auto text-center">

                        {/* Heading */}
                        <h2 className="text-3xl md:text-4xl font-bold">
                            Who Can Use Bulk SMS?
                        </h2>

                        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
                            Bulk SMS is perfect for all types of businesses to connect with customers instantly.
                        </p>

                        {/* Cards */}
                        <div className="mt-14 grid sm:grid-cols-2 md:grid-cols-4 gap-6">

                            {[
                                { icon: ShoppingBag, title: "Retail Stores", color: "from-blue-400 to-indigo-600" },
                                { icon: ShoppingCart, title: "E-commerce Businesses", color: "from-purple-400 to-pink-500" },
                                { icon: GraduationCap, title: "Coaching Institutes", color: "from-yellow-400 to-orange-500" },
                                { icon: HeartPulse, title: "Healthcare Clinics", color: "from-green-400 to-emerald-600" },
                                { icon: Utensils, title: "Restaurants", color: "from-red-400 to-rose-600" },
                                { icon: Plane, title: "Travel Agencies", color: "from-sky-400 to-blue-600" },
                                { icon: Home, title: "Real Estate Companies", color: "from-indigo-400 to-purple-600" },
                                { icon: Megaphone, title: "Local Service Providers", color: "from-teal-400 to-cyan-600" },
                            ].map((item, i) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={i}
                                        className="group bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                                    >
                                        {/* Icon */}
                                        <div className={`w-12 h-12 mx-auto flex items-center justify-center rounded-xl bg-gradient-to-r ${item.color} text-white shadow-md group-hover:scale-110 transition`}>
                                            <Icon size={20} />
                                        </div>

                                        {/* Title */}
                                        <h3 className="mt-4 font-semibold group-hover:text-blue-600 transition">
                                            {item.title}
                                        </h3>
                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </section>

                {/* ================= BENEFITS ================= */}
                <section className="py-20 px-6 bg-gradient-to-b from-white to-gray-50">
                    <div className="max-w-6xl mx-auto text-center">

                        {/* Heading */}
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            Benefits of Bulk SMS
                        </h2>

                        <p className="text-gray-500 mb-12">
                            Grow your business faster with powerful SMS marketing
                        </p>

                        {/* Grid */}
                        <div className="grid md:grid-cols-2 gap-8 text-left">

                            {[
                                {
                                    icon: Gift,
                                    title: "Promote Offers & Discounts",
                                    desc: "Notify customers about sales, discounts and special offers instantly.",
                                    color: "from-blue-400 to-indigo-600"
                                },
                                {
                                    icon: Users,
                                    title: "Improve Customer Retention",
                                    desc: "Stay connected with your customers through regular updates.",
                                    color: "from-green-400 to-emerald-600"
                                },
                                {
                                    icon: TrendingUp,
                                    title: "Generate More Leads",
                                    desc: "Drive more inquiries and sales using targeted SMS campaigns.",
                                    color: "from-purple-400 to-pink-500"
                                },
                                {
                                    icon: Repeat,
                                    title: "Increase Repeat Business",
                                    desc: "Keep customers informed about your latest products and services.",
                                    color: "from-orange-400 to-red-500"
                                },
                            ].map((item, i) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={i}
                                        className="group relative p-6 rounded-2xl border border-gray-100 bg-white shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden"
                                    >
                                        {/* Glow background */}
                                        <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-r ${item.color} transition`} />

                                        {/* Icon */}
                                        <div className={`w-12 h-12 flex items-center justify-center rounded-xl bg-gradient-to-r ${item.color} text-white shadow-md group-hover:scale-110 transition`}>
                                            <Icon size={20} />
                                        </div>

                                        {/* Title */}
                                        <h3 className="font-semibold text-lg mt-4 group-hover:text-blue-600 transition">
                                            {item.title}
                                        </h3>

                                        {/* Description */}
                                        <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </section>


                <section className="py-20 px-6 bg-gradient-to-b from-gray-50 to-white">
                    <div className="max-w-5xl mx-auto">

                        {/* Heading */}
                        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
                            Frequently Asked Questions
                        </h2>

                        {/* FAQ Items */}
                        <div className="space-y-4">

                            {faqs.map((item, index) => {
                                const isOpen = openIndex === index;

                                return (
                                    <div
                                        key={index}
                                        className="group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-lg transition overflow-hidden"
                                    >
                                        {/* Question */}
                                        <button
                                            onClick={() =>
                                                setOpenIndex(isOpen ? null : index)
                                            }
                                            className="w-full flex justify-between items-center p-5 text-left"
                                        >
                                            <span className="font-medium text-gray-800 group-hover:text-blue-600 transition">
                                                {item.q}
                                            </span>

                                            <ChevronDown
                                                className={`transition-transform duration-300 text-gray-500 ${isOpen ? "rotate-180 text-blue-600" : ""
                                                    }`}
                                            />
                                        </button>

                                        {/* Answer (animated) */}
                                        <div
                                            className={`px-5 text-gray-600 text-sm leading-relaxed transition-all duration-300 ${isOpen
                                                ? "max-h-40 pb-5 opacity-100"
                                                : "max-h-0 opacity-0 overflow-hidden"
                                                }`}
                                        >
                                            {item.a}
                                        </div>

                                        {/* Accent line */}
                                        <div className={`h-1 bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 ${isOpen ? "opacity-100" : "opacity-0"
                                            }`} />
                                    </div>
                                );
                            })}

                        </div>
                    </div>
                </section>

            </div>

            <AuthModal
                open={authModal}
                setOpen={setAuthModal}
                tab={tab}
                setTab={setTab}
            />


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
            />

            <InvoiceModal
                isOpen={showInvoice}
                onClose={() => setShowInvoice(false)}
                customer={customer}
                plan={selectedPlan}
                paymentId={paymentId}
                orderNumber={orderNumber}
            />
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
        </PageLayout>
    );
}
import { X, ShieldCheck, MapPin, Loader2, Mail, LogIn } from "lucide-react";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import AuthModal from "@/Components/Auth/AuthModal";

import { useForm, usePage } from "@inertiajs/react";


export default function PurchaseModal({
    isOpen,
    onClose,
    plan,
    customer,
    setCustomer,
    onPay,
    loading,
    authUser,
    emailVerified,
    verificationPassword,
    setVerificationPassword,
    sendVerification,
    verifyPassword,
    emailSent
}) {
    // const isLoggedIn = Boolean(authUser?.id || authUser?.email);

    //  auth model
    // const [authModal, setAuthModal] = useState(false);

    // const [tab, setTab] = useState("form");

const { auth } = usePage().props;

const form = useForm({
    name: "",
    email: "",
    phone_number: "",
    company_name: "",
    gst_no: "",
    address: "",
    password: "",
});
const handlePayClick = async () => {
    try {
        // 1. VALIDATION (use form data, NOT customer)
        if (
            !form.data.name ||
            !form.data.email ||
            !form.data.phone_number ||
            !form.data.address
        ) {
            Swal.fire({
                icon: "warning",
                title: "Missing Details",
                text: "Please fill all fields",
            });
            return;
        }

        const isLoggedIn = !!authUser?.id;

        // 2. REGISTER IF NOT LOGGED IN
        if (!isLoggedIn) {
            await form.post("/register-price", {
                preserveScroll: true,

                onStart: () => {
                    Swal.fire({
                        title: "Creating Account...",
                        allowOutsideClick: false,
                        didOpen: () => Swal.showLoading(),
                    });
                },

                onSuccess: () => {
                    Swal.close();

                    Swal.fire({
                        icon: "success",
                        title: "Account Created",
                        timer: 1500,
                        showConfirmButton: false,
                    });

                    window.location.reload(); // simple safe fix
                },

                onError: () => {
                    Swal.close();

                    Swal.fire({
                        icon: "error",
                        title: "Registration Failed",
                    });
                },
            });

            return; // 🔥 IMPORTANT: stop execution
        }

        // 3. PAYMENT
        onPay();

    } catch (error) {
        console.log("FULL ERROR:", error);
        console.log("RESPONSE:", error?.response?.data);

        Swal.fire({
            icon: "error",
            title: "Error",
            text: "Something went wrong",
        });
    }
};


    // useEffect(() => {
    //     if (authUser && !customer.name) {
    //         setCustomer({
    //             name: authUser.name || "",
    //             email: authUser.email || "",
    //             mobile: authUser.phone_number || "",
    //             company_name: authUser.company_name || "",
    //             gst_number: authUser.gst_number || "",
    //             address: authUser.address || "",
    //         });
    //     }
    // }, [authUser]);

    useEffect(() => {
    if (auth?.user) {
        form.setData({
            name: auth.user.name || "",
            email: auth.user.email || "",
            phone_number: auth.user.phone_number || "",
            company_name: auth.user.company_name || "",
            gst_no: auth.user.gst_no || "",
            address: auth.user.address || "",
        });
    }
}, [auth]);


    if (!isOpen) return null;



    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.9,
                            y: 30,
                        }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            y: 0,
                        }}
                        exit={{
                            opacity: 0,
                            scale: 0.9,
                            y: 30,
                        }}
                        transition={{
                            duration: 0.3,
                            ease: "easeOut",
                        }}
                        onClick={(e) => e.stopPropagation()}
                        className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl p-6 relative"
                    >
                        <button
                            onClick={onClose}
                            className="absolute right-4 top-4 w-10 h-10 rounded-xl hover:bg-gray-100 flex items-center justify-center transition"
                        >
                            <X />
                        </button>

                        <h2 className="text-2xl font-bold mb-6">
                            Purchase Plan
                        </h2>

                        <div className="space-y-4">

                            <input
                                type="text"
                                placeholder="Full Name"
                                value={customer.name}
                                onChange={(e) =>
                                    setCustomer({
                                        ...customer,
                                        name: e.target.value,
                                    })
                                }
                                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Email Address"
                                    value={customer.email}
                                    onChange={(e) =>
                                        setCustomer({
                                            ...customer,
                                            email: e.target.value,
                                        })
                                    }
                                    className="w-full border rounded-xl p-3 pr-28
                                                focus:outline-none focus:ring-2 focus:ring-blue-500
                                                transition"
                                />

                                
                            </div>


                           

                            <div className="grid md:grid-cols-2 gap-4">
                                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-200 focus-within:border-blue-500">
                                    <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border-r">
                                        <span className="font-medium text-gray-700">
                                            +91
                                        </span>
                                    </div>

                                    <input
                                        type="tel"
                                        maxLength={10}
                                        placeholder="Enter mobile number"
                                        value={customer.mobile}
                                        onChange={(e) =>
                                            setCustomer({
                                                ...customer,
                                                mobile: e.target.value.replace(
                                                    /\D/g,
                                                    "",
                                                ),
                                            })
                                        }
                                        className="w-full px-4 py-3 outline-none"
                                    />
                                </div>

                                <input
                                    type="text"
                                    placeholder="Company Name"
                                    value={customer.company_name || ""}
                                    onChange={(e) =>
                                        setCustomer({
                                            ...customer,
                                            company_name: e.target.value,
                                        })
                                    }
                                    className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />
                            </div>

                            <input
                                type="text"
                                placeholder="GST Number (Optional)"
                                value={customer.gst_number || ""}
                                onChange={(e) =>
                                    setCustomer({
                                        ...customer,
                                        gst_number:
                                            e.target.value.toUpperCase(),
                                    })
                                }
                                className="w-full border rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />

                            <div className="space-y-2">
                                <textarea
                                    placeholder="Address..."
                                    value={customer.address || ""}
                                    onChange={(e) =>
                                        setCustomer({
                                            ...customer,
                                            address: e.target.value,
                                        })
                                    }
                                    rows={3}
                                    className="w-full border rounded-xl p-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                                />


                            </div>
                        </div>

                        <div className="mt-6 rounded-2xl bg-gradient-to-r from-cyan-50 to-blue-50 p-4 border border-cyan-100">
                            <h3 className="font-semibold text-gray-700">
                                {plan?.title}
                            </h3>

                            <p className="text-3xl font-bold text-blue-600 mt-2">
                                ₹{Number(plan?.total || 0).toLocaleString("en-IN")}
                            </p>
                        </div>


                        <button
                            onClick={handlePayClick}
                            disabled={loading}
                            className="mt-6 w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2
        bg-gradient-to-r from-cyan-500 to-blue-600 text-white
        hover:scale-[1.02] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Processing...
                                </>
                            ) : !auth?.user? (
                                <>
                                    <LogIn className="w-5 h-5" />
                                    Login / Register to Pay
                                </>
                            ) : (
                                <>
                                    <ShieldCheck className="w-5 h-5" />
                                    Secure Payment
                                </>
                            )}
                        </button>

                        {/* <button
                    onClick={handlePayClick}
                    className={`mt-6 w-full py-3 rounded-xl font-semibold transition-all flex items-center justify-center gap-2
                        ${isLoggedIn 
                            ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:scale-[1.02] active:scale-95"
                            : "bg-slate-500 text-white hover:bg-slate-600"
                        }`}
                >
                    {loading ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Processing...
                        </>
                    ) : isLoggedIn ? (
                        <>
                            <ShieldCheck className="w-5 h-5" />
                            Secure Payment
                        </>
                    ) : (
                        <>
                            <LogIn className="w-5 h-5" />
                            Login to Continue
                        </>
                    )}
                </button> */}
                    </motion.div>
                </motion.div>
            )}

            {/* <AuthModal
                            open={authModal}
                            setOpen={setAuthModal}
                            tab={tab}
                            setTab={setTab}
                        /> */}
        </AnimatePresence>
    );
}
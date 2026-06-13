import { X, ShieldCheck, MapPin, Loader2, Mail,LogIn  } from "lucide-react";
import Swal from "sweetalert2";


import { motion, AnimatePresence } from "framer-motion";
import { useEffect,useState } from "react";
import AuthModal from "@/Components/Auth/AuthModal";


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
    const isLoggedIn = Boolean(authUser?.id || authUser?.email);

    //  auth model
    const [authModal, setAuthModal] = useState(false);

    const [tab, setTab] = useState("form");

        const handlePayClick = () => {

       if (!isLoggedIn) {
            setAuthModal(true);
            setTab("login");
            return;
}

        // if (!emailVerified) {
        //     Swal.fire({
        //         icon: "warning",
        //         title: "Verify Email First",
        //         text: "Please verify your email before payment.",
        //     });
        //     return;
        // }

        onPay();
    };
   


    useEffect(() => {
        if (authUser && !customer.name) {
            setCustomer({
                name: authUser.name || "",
                email: authUser.email || "",
                mobile: authUser.phone_number || "",
                company_name: authUser.company_name || "",
                gst_number: authUser.gst_number || "",
                address: authUser.address || "",
            });
        }
    }, [authUser]);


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

                                    {/* {!isLoggedIn && (
                                    <button
                                        type="button"
                                        onClick={sendVerification}
                                        disabled={
                                            loading ||
                                            !customer.email ||
                                            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)
                                        }
                                        className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                Sending
                                            </>
                                        ) : (
                                            <>
                                                <Mail className="w-4 h-4" />
                                                Send
                                            </>
                                        )}
                                    </button>
                                )} */}
                                </div>
                           

                            {/* Email Verification */}
                            {/* {emailSent && (
                            <div className="mt-4">
                                <div className="flex items-stretch gap-2">
                                    <input
                                        type="text"
                                        placeholder="Enter code received in email"
                                        value={verificationPassword}
                                        onChange={(e) =>
                                            setVerificationPassword(
                                                e.target.value,
                                            )
                                        }
                                        className="flex-1 border border-gray-300 rounded-xl px-4 py-3
                                            focus:outline-none focus:ring-2 focus:ring-blue-500
                                             transition"
                                    />

                                    <button
                                        type="button"
                                        onClick={verifyPassword}
                                        disabled={
                                            !verificationPassword || loading
                                        }
                                        className="px-5 py-3 rounded-xl font-semibold text-white
                                            bg-green-600 hover:bg-green-700 active:scale-95
                                            transition disabled:opacity-50 disabled:cursor-not-allowed
                                            flex items-center gap-2 whitespace-nowrap"
                                    >
                                        {loading ? (
                                            <>
                                                <Loader2 className="w-4 h-4 animate-spin" />
                                                Verifying
                                            </>
                                        ) : (
                                            <>✓ Verify</>
                                        )}
                                    </button>
                                </div>

                                {emailVerified && (
                                    <div className="mt-2 flex items-center gap-2 text-green-600 text-sm">
                                        <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
                                        Email verified successfully
                                    </div>
                                )}
                            </div>
                            )} */}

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
                </button>
                    </motion.div>
                </motion.div>
            )}

              <AuthModal
                            open={authModal}
                            setOpen={setAuthModal}
                            tab={tab}
                            setTab={setTab}
                        />
        </AnimatePresence>
    );
}

import { X, ShieldCheck, MapPin, Loader2, Mail, LogIn, CreditCard, UserPlus } from "lucide-react";
import Swal from "sweetalert2";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import AuthModal from "@/Components/Auth/AuthModal";
import { usePage, router, useForm } from "@inertiajs/react";



export default function PurchaseModal({
    isOpen,
    onClose,
    plan,
    customer,
    setCustomer,
    onPay,
    authUser,

}) {


    const { auth }=usePage().props;
    const [isRegistering, setIsRegistering]=useState(false);

    const form=useForm({
        name: "",
        email: "",
        phone_number: "",
        company_name: "",
        gst_no: "",
        address: "",
        password: "",
    });

    const handlePayClick=async () => {
        try {

            if (
                !customer.name||
                !customer.email||
                !customer.mobile||
                !customer.address
            ) {
                Swal.fire({
                    icon: "warning",
                    title: "Missing Details",
                    text: "Please fill all fields",
                });
                return;
            }

            const isLoggedIn=!!authUser?.id;

            if (!isLoggedIn) {

                router.post(
                    "/register-price",
                    {
                        name: customer.name,
                        email: customer.email,
                        phone_number: customer.mobile,
                        company_name: customer.company_name,
                        gst_no: customer.gst_number,
                        address: customer.address,
                    },
                    {
                        preserveScroll: true,

                        onStart: () => {
                            setIsRegistering(true);

                        },

                        onSuccess: async (response) => {
                            setIsRegistering(false);
                            await onPay({
                                payment: response,
                                plan: selectedPlan,
                            });
                            onClose();

                        },

                        onError: (errors) => {

                            setIsRegistering(false);
                            Swal.fire({
                                icon: "error",
                                title: "Registration Failed",
                                text: Object.values(errors)[0]||"Something went wrong",
                            });
                        },
                        onFinish: () => {
                            setIsRegistering(false);
                        },
                    }
                );

                return;
            }

            onPay();

        } catch (error) {
            console.log("FULL ERROR:", error);

            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Something went wrong",
            });
        }
    };


    useEffect(() => {
        if (auth?.user) {
            setCustomer({
                name: auth.user.name||"",
                email: auth.user.email||"",
                mobile: auth.user.phone_number||"",
                company_name: auth.user.company_name||"",
                gst_number: auth.user.gst_no||"",
                address: auth.user.address||"",
            });
        }
    }, [auth]);


    if (!isOpen) return null;



    return (
        <AnimatePresence>
            {isOpen&&(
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
                                    value={customer.company_name||""}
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
                                value={customer.gst_number||""}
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
                                    value={customer.address||""}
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

                        <div className="mt-6 rounded-2xl bg-gradient-to-r from-cyan-50 to-blue-50 p-4 border border-cyan-100 mb-6">
                            <h3 className="font-semibold text-gray-700">
                                {plan?.title}
                            </h3>

                            <p className="text-3xl font-bold text-blue-600 mt-2">
                                ₹{Number(plan?.total||0).toLocaleString("en-IN")}
                            </p>
                        </div>


                        <button
                            onClick={handlePayClick}
                            disabled={isRegistering}
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isRegistering? (
                                <>
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                    Creating Account...
                                </>
                            ):(
                                <>
                                    <CreditCard className="h-5 w-5" />
                                    Pay Now
                                </>
                            )}
                        </button>


                    </motion.div>
                </motion.div>
            )}

        </AnimatePresence>
    );
}

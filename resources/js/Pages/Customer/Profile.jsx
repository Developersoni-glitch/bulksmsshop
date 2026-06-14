import React, { useState } from "react";
import { User, Mail, Phone, MapPin, Shield, Edit3, Building2, Receipt, Camera } from "lucide-react";
import { usePage } from "@inertiajs/react";
import CustomerLayout from "@/Layouts/CustomerLayout";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";
import { router } from "@inertiajs/react";



export default function Profile() {
    const { auth }=usePage().props;
    const [open, setOpen]=useState(false);
    const user=auth?.user||{};
    const [loading, setLoading]=useState(false);
    const [passwordOpen, setPasswordOpen]=useState(false);
    const [errors, setErrors]=useState({});

    const [passwordForm, setPasswordForm]=useState({
        current_password: "",
        password: "",
        password_confirmation: "",
    });



    const [form, setForm]=useState({
        name: auth.user?.name||"",
        phone_number: auth.user?.phone_number||"",
        address: auth.user?.address||"",
        profile_pic: null,
    });

    const validatePassword=() => {
        let newErrors={};

        if (!passwordForm.current_password) {
            newErrors.current_password="Current password is required";
        }

        if (!passwordForm.password) {
            newErrors.password="New password is required";
        } else if (passwordForm.password.length<6) {
            newErrors.password="Password must be at least 6 characters";
        }

        if (!passwordForm.password_confirmation) {
            newErrors.password_confirmation="Please confirm password";
        } else if (passwordForm.password!==passwordForm.password_confirmation) {
            newErrors.password_confirmation="Passwords do not match";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length===0;
    };

    const handleUpdate=() => {
        setLoading(true);

        router.post("/profile/update", form, {
            onSuccess: () => {
                Swal.fire({
                    icon: "success",
                    title: "Profile Updated",
                    timer: 2000,
                    showConfirmButton: false,
                });

                setOpen(false);
            },

            onError: () => {
                Swal.fire({
                    icon: "error",
                    title: "Update Failed",
                });
            },

            onFinish: () => {
                setLoading(false);
            },
        });
    };


    const handlePasswordUpdate=() => {
        if (!validatePassword()) return;

        setLoading(true);

        router.post("/profile/change-password", passwordForm, {
            onSuccess: () => {
                Swal.fire({
                    icon: "success",
                    title: "Password Updated",
                    timer: 2000,
                    showConfirmButton: false,
                });

                setPasswordOpen(false);
                setPasswordForm({
                    current_password: "",
                    password: "",
                    password_confirmation: "",
                });
                setErrors({});
            },

            onError: () => {
                Swal.fire({
                    icon: "error",
                    title: "Failed",
                    text: "Check your current password",
                });
            },

            onFinish: () => {
                setLoading(false);
            },
        });
    };
    return (
        <CustomerLayout title="My Profile">
            <div className="space-y-6">
                {/* Header */}
                <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">
                    <div className="flex items-center gap-5">
                        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 text-3xl font-bold">
                            {auth?.user?.name?.charAt(0)?.toUpperCase()}
                        </div>

                        <div>
                            <h1 className="text-3xl font-bold">
                                {auth?.user?.name}
                            </h1>

                            <p className="mt-1 text-white/90">
                                Manage your account information and security settings.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Profile Cards */}
                <div className="grid gap-6 lg:grid-cols-3">
                    {/* Personal Info */}
                    <div className="lg:col-span-2 rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
                        <div className="mb-6 flex items-center justify-between">
                            <h2 className="text-xl font-bold">
                                Personal Information
                            </h2>

                            <button
                                onClick={() => setOpen(true)}
                                className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                            >
                                <Edit3 size={16} />
                                Edit Profile
                            </button>
                        </div>

                        <div className="grid gap-6 md:grid-cols-2">
                            <div>
                                <label className="text-sm text-gray-500">
                                    Full Name
                                </label>

                                <div className="mt-2 flex items-center gap-3 rounded-2xl border p-4">
                                    <User size={18} className="text-indigo-600" />
                                    <span>{auth?.user?.name}</span>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">
                                    Email Address
                                </label>

                                <div className="mt-2 flex items-center gap-3 rounded-2xl border p-4">
                                    <Mail size={18} className="text-indigo-600" />
                                    <span>{auth?.user?.email}</span>
                                </div>
                            </div>

                            {auth?.user?.phone_number&&(
                                <div>
                                    <label className="text-sm text-gray-500">
                                        Mobile Number
                                    </label>

                                    <div className="mt-2 flex items-center gap-3 rounded-2xl border p-4">
                                        <Phone size={18} className="text-indigo-600" />
                                        <span>+91-{auth?.user?.phone_number}</span>
                                    </div>
                                </div>
                            )}


                            {auth?.user?.address&&(
                                <div>
                                    <label className="text-sm text-gray-500">
                                        Location
                                    </label>

                                    <div className="mt-2 flex items-center gap-3 rounded-2xl border p-4">
                                        <MapPin size={18} className="text-indigo-600" />
                                        <span>{auth?.user?.address}</span>
                                    </div>
                                </div>
                            )}


                            {auth?.user?.company_name&&(
                                <div>
                                    <label className="text-sm text-gray-500">
                                        Company Name
                                    </label>

                                    <div className="mt-2 flex items-center gap-3 rounded-2xl border p-4">
                                        <Building2 size={18} className="text-indigo-600" />
                                        <span>{auth?.user?.company_name}</span>
                                    </div>
                                </div>
                            )}


                            {auth?.user?.gst_no&&(
                                <div>
                                    <label className="text-sm text-gray-500">
                                        GST Number
                                    </label>

                                    <div className="mt-2 flex items-center gap-3 rounded-2xl border p-4">
                                        <Receipt size={18} className="text-indigo-600" />
                                        <span>{auth?.user?.gst_no}</span>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Account Summary */}
                    <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
                        <h2 className="mb-6 text-xl font-bold">Account Status</h2>

                        <div className="space-y-4">

                            {/* Email Verification */}
                            <div className={`rounded-2xl p-4 ${user.email_verified_at? "bg-green-50":"bg-red-50"
                                }`}>
                                <p className="text-sm text-gray-500">Email Verification</p>

                                <p className={`mt-1 font-semibold ${user.email_verified_at? "text-green-700":"text-red-700"
                                    }`}>
                                    {user.email_verified_at? "Verified":"Not Verified"}
                                </p>
                            </div>

                            {/* Account Type */}
                            <div className="rounded-2xl bg-indigo-50 p-4">
                                <p className="text-sm text-gray-500">Account Type</p>

                                <p className="mt-1 font-semibold text-indigo-700">
                                    {user.role
                                        ? user.role.charAt(0).toUpperCase()+user.role.slice(1)
                                        :"Customer"}
                                </p>
                            </div>

                            {/* Member Since */}
                            <div className="rounded-2xl bg-yellow-50 p-4">
                                <p className="text-sm text-gray-500">Member Since</p>

                                <p className="mt-1 font-semibold text-yellow-700">
                                    {user.created_at
                                        ? new Date(user.created_at).toLocaleDateString("en-IN", {
                                            month: "long",
                                            year: "numeric",
                                        })
                                        :"N/A"}
                                </p>
                            </div>

                        </div>
                    </div>
                </div>

                {/* Security Section */}
                <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
                    <div className="mb-6 flex items-center gap-3">
                        <Shield className="text-indigo-600" />
                        <h2 className="text-xl font-bold">
                            Security Settings
                        </h2>
                    </div>

                    <div className="flex flex-col gap-4 md:flex-row">
                        <button
                            onClick={() => setPasswordOpen(true)}
                            className="rounded-2xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700"
                        >
                            Change Password
                        </button>


                    </div>
                </div>
            </div>

            {/* modal Edit account */}
            <AnimatePresence>
                {open&&(
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl"
                            initial={{ scale: 0.8, y: 40, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.8, y: 40, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                        >

                            {/* Header */}
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="text-xl font-bold">Edit Profile</h2>

                                <button
                                    onClick={() => setOpen(false)}
                                    className="text-gray-500 hover:text-black"
                                >
                                    ✕
                                </button>
                            </div>



                            {/* Form */}
                            <div className="space-y-5">

                                {/* Profile Image */}
                                <div className="flex justify-center">
                                    <div className="relative">

                                        <img
                                            src={
                                                form.profile_pic
                                                    ? URL.createObjectURL(form.profile_pic)
                                                    :auth.user?.profile_pic
                                                        ? `/storage/${auth.user.profile_pic}`
                                                        :`https://ui-avatars.com/api/?name=${encodeURIComponent(
                                                            auth.user?.name||"User"
                                                        )}&background=2563eb&color=fff`
                                            }
                                            alt="Profile"
                                            className="w-28 h-28 rounded-full object-cover border-4 border-indigo-100 shadow-lg"
                                        />
                                        <label className="absolute bottom-0 right-0 bg-gradient-to-r from-indigo-600 to-blue-600 text-white p-2.5 rounded-full cursor-pointer shadow-lg hover:scale-110 transition-all duration-200 flex items-center justify-center">
                                            <Camera size={16} />

                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) =>
                                                    setForm({
                                                        ...form,
                                                        profile_pic: e.target.files[0],
                                                    })
                                                }
                                            />
                                        </label>

                                    </div>
                                </div>

                                {/* Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Full Name
                                    </label>

                                    <input
                                        type="text"
                                        value={form.name}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                name: e.target.value,
                                            })
                                        }
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
                                        placeholder="Enter your name"
                                    />
                                </div>

                                {/* Mobile */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Mobile Number
                                    </label>

                                    <input
                                        type="text"
                                        value={form.phone_number}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                phone_number: e.target.value,
                                            })
                                        }
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
                                        placeholder="Enter mobile number"
                                    />
                                </div>

                                {/* Address */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">
                                        Address
                                    </label>

                                    <textarea
                                        rows={4}
                                        value={form.address}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                address: e.target.value,
                                            })
                                        }
                                        className="w-full rounded-xl border border-gray-300 px-4 py-3 resize-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none"
                                        placeholder="Enter your address"
                                    />
                                </div>

                                {/* Save Button */}
                                <button
                                    type="button"
                                    onClick={handleUpdate}
                                    disabled={loading}
                                    className={`w-full rounded-xl py-3 text-white font-semibold transition-all ${loading
                                        ? "bg-indigo-400 cursor-not-allowed"
                                        :"bg-indigo-600 hover:bg-indigo-700"
                                        }`}
                                >
                                    {loading? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg
                                                className="animate-spin h-5 w-5"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                />
                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                                />
                                            </svg>

                                            Saving...
                                        </span>
                                    ):(
                                        "Save Changes"
                                    )}
                                </button>

                            </div>


                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>



            {/* modal Password Change */}
            <AnimatePresence>
                {passwordOpen&&(
                    <motion.div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-xl"
                            initial={{ scale: 0.8, y: 40, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.8, y: 40, opacity: 0 }}
                            transition={{ duration: 0.25 }}
                        >

                            {/* Header */}
                            <div className="mb-4 flex items-center justify-between">
                                <h2 className="text-xl font-bold">Change Password</h2>

                                <button
                                    onClick={() => setPasswordOpen(false)}
                                    className="text-gray-500 hover:text-black"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Form */}
                            <div className="space-y-4">

                                <input
                                    type="password"
                                    placeholder="Current Password"
                                    value={passwordForm.current_password}
                                    onChange={(e) =>
                                        setPasswordForm({
                                            ...passwordForm,
                                            current_password: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                />
                                {errors.current_password&&(
                                    <p className="text-red-500 text-sm">
                                        {errors.current_password}
                                    </p>
                                )}

                                <input
                                    type="password"
                                    placeholder="New Password"
                                    value={passwordForm.password}
                                    onChange={(e) =>
                                        setPasswordForm({
                                            ...passwordForm,
                                            password: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                />

                                {errors.password&&(
                                    <p className="text-red-500 text-sm">
                                        {errors.password}
                                    </p>
                                )}

                                <input
                                    type="password"
                                    placeholder="Confirm Password"
                                    value={passwordForm.password_confirmation}
                                    onChange={(e) =>
                                        setPasswordForm({
                                            ...passwordForm,
                                            password_confirmation: e.target.value,
                                        })
                                    }
                                    className="w-full rounded-xl border p-3"
                                />

                                {errors.password_confirmation&&(
                                    <p className="text-red-500 text-sm">
                                        {errors.password_confirmation}
                                    </p>
                                )}


                                <button
                                    onClick={handlePasswordUpdate}
                                    disabled={loading}
                                    className={`w-full rounded-xl p-3 text-white transition ${loading
                                        ? "bg-indigo-400 cursor-not-allowed"
                                        :"bg-indigo-600 hover:bg-indigo-700"
                                        }`}
                                >
                                    {loading? (
                                        <span className="flex items-center justify-center gap-2">
                                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></span>
                                            Updating...
                                        </span>
                                    ):(
                                        "Update Password"
                                    )}
                                </button>

                            </div>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </CustomerLayout>
    );
}

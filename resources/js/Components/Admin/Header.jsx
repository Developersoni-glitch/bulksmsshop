import React, { useState } from 'react';
import { Bell, User, Settings, LogOut, LayoutDashboard, Menu, Camera } from 'lucide-react';
import { router, usePage, useForm } from "@inertiajs/react";
import Swal from "sweetalert2";


const Header = ({ setOpen }) => {
    const { auth } = usePage().props;
    const [showSettings, setShowSettings] = useState(false);

    const { data, setData, post, processing, errors, reset } = useForm({
        name: auth.user?.name || "",
        email: auth.user?.email || "",
        phone_number: auth.user?.phone_number || "",
        password: "",
        password_confirmation: "",
        profile_pic: null,
    });

    const submitProfile = (e) => {
        e.preventDefault();
        post(route("admin.profile.update"), {

            forceFormData: true,
            preserveScroll: true,

            onSuccess: () => {
                reset("password", "password_confirmation");

                Swal.fire({
                    icon: "success",
                    title: "Profile Updated",
                    text: "Profile updated successfully",
                    timer: 2000,
                    showConfirmButton: false,
                });

                setShowSettings(false);
            },

            onError: (errors) => {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text:
                        Object.values(errors)[0] ||
                        "Something went wrong",
                });
            },
        });
    };
    return (
        <>
            <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm flex items-center justify-between px-6">

                <button
                    className="md:hidden p-2 text-gray-700"
                    onClick={() => setOpen(true)}
                >
                    <Menu size={22} />
                </button>

                <div></div>


                {/* Right Side */}
                <div className="flex items-center gap-4">

                    {/* Notification Bell */}
                    {/* <button className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center">
                        <Bell className="w-5 h-5 text-gray-700" />
                    </button> */}

                    {/* Profile Dropdown */}
                    <div className="relative group cursor-pointer">
                        {/* Profile */}
                        <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl hover:bg-gray-100 transition">

                            <img
                                src={
                                    auth.user?.profile_pic
                                        ? `/storage/${auth.user.profile_pic}`
                                        : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                            auth.user?.name || "Admin"
                                        )}&background=3b82f6&color=fff`
                                }
                                alt={auth.user?.name}
                                className="w-9 h-9 rounded-full object-cover"
                                onError={(e) => {
                                    e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                        auth.user?.name || "Admin"
                                    )}&background=3b82f6&color=fff`;
                                }}
                            />

                            <div className="hidden md:block leading-tight">
                                <p className="text-sm font-medium text-gray-700">
                                    {auth.user?.name}
                                </p>

                                <p className="text-xs text-gray-500">
                                    {auth.user?.email}
                                </p>
                            </div>

                        </div>

                        {/* Dropdown */}
                        <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">

                            <ul className="py-2 text-sm text-gray-700">



                                <li>
                                    <button
                                        onClick={() => setShowSettings(true)}
                                        className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 transition"
                                    >
                                        <Settings className="w-4 h-4" />
                                        Profile Settings
                                    </button>
                                </li>

                                <li className="border-t my-1"></li>

                                <li>
                                    <button onClick={() => router.post("/logout")} className="flex items-center gap-2 w-full px-4 py-2 hover:bg-red-50 text-red-600 transition">
                                        <LogOut className="w-4 h-4" />
                                        Logout
                                    </button>
                                </li>

                            </ul>

                        </div>

                    </div>

                </div>

            </header>


            {/* Setting Modal */}
            {showSettings && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center p-4"
                    onClick={() => setShowProfile(false)}
                >
                    {/* Backdrop */}
                    <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

                    {/* Modal */}
                    <div
                        onClick={(e) => e.stopPropagation()}
                        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                            <h2 className="text-2xl font-bold">
                                My Profile
                            </h2>

                            <p className="text-blue-100 mt-1">
                                Manage your account information
                            </p>
                        </div>

                        <form onSubmit={submitProfile}>

                            <div className="p-6 space-y-5">

                                {/* Profile Image */}
                                <div className="flex justify-center">
                                    <div className="relative">
                                        <img
                                            src={
                                                data.profile_pic
                                                    ? URL.createObjectURL(data.profile_pic)
                                                    : auth.user?.profile_pic
                                                        ? `/storage/${auth.user.profile_pic}`
                                                        : "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                                            }
                                            alt="Profile"
                                            className="w-28 h-28 rounded-full object-cover border-4 border-blue-100"
                                            onError={(e) => {
                                                e.currentTarget.src =
                                                    "https://cdn-icons-png.flaticon.com/512/149/149071.png";
                                            }}
                                        />

                                        <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer shadow-lg hover:bg-blue-700 transition">
                                            <Camera size={18} />

                                            <input
                                                type="file"
                                                accept="image/*"
                                                className="hidden"
                                                onChange={(e) =>
                                                    setData("profile_pic", e.target.files?.[0] || null)
                                                }
                                            />
                                        </label>
                                    </div>
                                </div>
                                <div className='flex justify-between gap-4'>
                                    {/* Name */}
                                    <div className='w-full'>
                                        <label className="block text-sm font-medium mb-2">
                                            Full Name
                                        </label>

                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) =>
                                                setData("name", e.target.value)
                                            }
                                            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
                                        />

                                        {errors.name && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>

                                    {/* Email */}
                                    <div className='w-full'>
                                        <label className="block text-sm font-medium mb-2">
                                            Email Address
                                        </label>

                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
                                        />

                                        {errors.email && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className='flex justify-between gap-4'>
                                    {/* Mobile */}
                                    <div className='w-full'>
                                        <label className="block text-sm font-medium mb-2">
                                            Mobile Number
                                        </label>

                                        <input
                                            type="text"
                                            value={data.phone_number}
                                            onChange={(e) =>
                                                setData(
                                                    "phone_number",
                                                    e.target.value
                                                )
                                            }
                                            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
                                        />

                                        {errors.phone_number && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.phone_number}
                                            </p>
                                        )}
                                    </div>

                                    {/* Password */}
                                    <div className='w-full'>
                                        <label className="block text-sm font-medium mb-2">
                                            New Password
                                        </label>

                                        <input
                                            type="password"
                                            value={data.password}
                                            onChange={(e) =>
                                                setData("password", e.target.value)
                                            }
                                            placeholder="Enter new password"
                                            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500"
                                        />

                                        {errors.password && (
                                            <p className="text-red-500 text-sm mt-1">
                                                {errors.password}
                                            </p>
                                        )}
                                    </div>

                                </div>

                                <div className='flex justify-between gap-4'>

                                    {/* Confirm Password */}
                                    <div className='w-full'>
                                        <label className="block text-sm font-medium mb-2">
                                            Confirm Password
                                        </label>

                                        <input
                                            type="password"
                                            value={data.password_confirmation}
                                            onChange={(e) =>
                                                setData(
                                                    "password_confirmation",
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Confirm new password"
                                            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 placeholder:text-gray-400"
                                        />
                                    </div>

                                    <div className='w-full'></div>

                                </div>

                            </div>

                            {/* Footer */}
                            <div className="border-t p-5 flex flex-col sm:flex-row gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowSettings(false)}
                                    className="flex-1 py-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex-1 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:opacity-90 transition disabled:opacity-60"
                                >
                                    {processing ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg
                                                className="animate-spin h-5 w-5"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                    fill="none"
                                                    opacity="0.25"
                                                />
                                                <path
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                                />
                                            </svg>

                                            Updating...
                                        </span>
                                    ) : (
                                        "Save Changes"
                                    )}
                                </button>
                            </div>

                        </form>
                    </div>
                </div>
            )}
        </>
    )
}

export default Header

import React from "react";
import { User, Mail, Phone, MapPin, Shield, Edit3 } from "lucide-react";
import { usePage } from "@inertiajs/react";
import CustomerLayout from "@/Layouts/CustomerLayout";

export default function Profile() {
    const { auth } = usePage().props;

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

                            <button className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">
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

                            <div>
                                <label className="text-sm text-gray-500">
                                    Mobile Number
                                </label>

                                <div className="mt-2 flex items-center gap-3 rounded-2xl border p-4">
                                    <Phone size={18} className="text-indigo-600" />
                                    <span>+91 9876543210</span>
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-gray-500">
                                    Location
                                </label>

                                <div className="mt-2 flex items-center gap-3 rounded-2xl border p-4">
                                    <MapPin size={18} className="text-indigo-600" />
                                    <span>Delhi, India</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Account Summary */}
                    <div className="rounded-3xl bg-white p-6 shadow-sm border border-gray-100">
                        <h2 className="mb-6 text-xl font-bold">
                            Account Status
                        </h2>

                        <div className="space-y-4">
                            <div className="rounded-2xl bg-green-50 p-4">
                                <p className="text-sm text-gray-500">
                                    Email Verification
                                </p>

                                <p className="mt-1 font-semibold text-green-700">
                                    Verified
                                </p>
                            </div>

                            <div className="rounded-2xl bg-indigo-50 p-4">
                                <p className="text-sm text-gray-500">
                                    Account Type
                                </p>

                                <p className="mt-1 font-semibold text-indigo-700">
                                    Customer
                                </p>
                            </div>

                            <div className="rounded-2xl bg-yellow-50 p-4">
                                <p className="text-sm text-gray-500">
                                    Member Since
                                </p>

                                <p className="mt-1 font-semibold text-yellow-700">
                                    June 2026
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
                        <button className="rounded-2xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700">
                            Change Password
                        </button>

                        <button className="rounded-2xl border px-5 py-3 hover:bg-gray-50">
                            Enable Two-Factor Authentication
                        </button>
                    </div>
                </div>
            </div>
        </CustomerLayout>
    );
}
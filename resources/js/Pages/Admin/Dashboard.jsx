import React from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head } from "@inertiajs/react";
import { Users, ShoppingCart, Package, DollarSign } from "lucide-react";

export default function Dashboard({ totalOrders,totalUsers }) {
    return (
        <AdminLayout>

            <Head title="Dashboard - Admin" />

            <div className="p-6 space-y-6">

                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Dashboard
                    </h1>
                    <p className="text-sm text-gray-500">
                        Welcome back, manage your store overview here
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                    <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition">
                        <div className="p-3 rounded-xl bg-blue-50">
                            <Users className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Users</p>
                            <h3 className="text-xl font-bold text-gray-800">{totalUsers}</h3>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition">
                        <div className="p-3 rounded-xl bg-green-50">
                            <ShoppingCart className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Orders</p>
                            <h3 className="text-xl font-bold text-gray-800">{totalOrders}</h3>
                        </div>
                    </div>

                    {/* <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition">
                        <div className="p-3 rounded-xl bg-purple-50">
                            <Package className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Products</p>
                            <h3 className="text-xl font-bold text-gray-800">540</h3>
                        </div>
                    </div> */}

                    {/* <div className="bg-white rounded-2xl shadow-sm p-5 flex items-center gap-4 hover:shadow-md transition">
                        <div className="p-3 rounded-xl bg-yellow-50">
                            <DollarSign className="w-6 h-6 text-yellow-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Revenue</p>
                            <h3 className="text-xl font-bold text-gray-800">₹85,000</h3>
                        </div>
                    </div> */}

                </div>

                {/* Bottom Section */}
                {/* <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-5">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Recent Activity
                        </h2>

                        <div className="space-y-3">

                            <div className="p-3 rounded-xl bg-gray-50">
                                New order received from customer
                            </div>

                            <div className="p-3 rounded-xl bg-gray-50">
                                Product added successfully
                            </div>

                            <div className="p-3 rounded-xl bg-gray-50">
                                User registered on platform
                            </div>

                        </div>
                    </div>
                    <div className="bg-white rounded-2xl shadow-sm p-5">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Quick Actions
                        </h2>

                        <div className="space-y-3">

                            <button className="w-full py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-700 transition">
                                Add Product
                            </button>

                            <button className="w-full py-2 rounded-xl bg-green-600 text-white hover:bg-green-700 transition">
                                View Orders
                            </button>

                            <button className="w-full py-2 rounded-xl bg-gray-800 text-white hover:bg-black transition">
                                Manage Users
                            </button>

                        </div>
                    </div>

                </div> */}

            </div>

        </AdminLayout>
    );
}

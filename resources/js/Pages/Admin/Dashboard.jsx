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
                </div>

            </div>

        </AdminLayout>
    );
}

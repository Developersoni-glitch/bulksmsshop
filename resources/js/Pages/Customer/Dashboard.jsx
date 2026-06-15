
import React, { useState } from 'react'
import {
    User,
    ShoppingBag,
    CreditCard,
    Bell,
    ArrowRight,
    Package,
    Headphones,
    Settings,
} from "lucide-react";

import { Link, usePage } from "@inertiajs/react";
import CustomerLayout from "@/Layouts/CustomerLayout";

export default function Dashboard() {

    const { auth, stats={}, recentActivities=[], recentOrders=[] }=usePage().props;
    const [imageError, setImageError] = useState(false);
    const statCards=[
        {
            title: "Total Orders",
            value: stats.total_orders,
            icon: ShoppingBag,
        },
        {
            title: "Paid",
            value: stats.paid_orders,
            icon: CreditCard,
        },
        {
            title: "Unpaid",
            value: stats.unpaid_orders,
            icon: Bell,
        },
        {
            title: "Total Spent",
            value: `₹${Number(stats.total_spent??0).toLocaleString("en-IN")}`,
            icon: User,
        }
    ];

    return (
        <CustomerLayout title="Dashboard">
            <div className="space-y-8">

                {/* Welcome */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">

                    <div className="flex flex-col md:flex-row md:items-center gap-5">

                        {/* Profile Image */}
                    <img
                        src={
                            auth?.user?.profile_pic && !imageError
                                ? `/storage/${auth.user.profile_pic}`
                                : `https://ui-avatars.com/api/?name=${encodeURIComponent(
                                    auth?.user?.name || "User"
                                )}&background=ffffff&color=2563eb&size=200`
                        }
                        alt={auth?.user?.name}
                        className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                        onError={() => setImageError(true)}
                    />

                        {/* Content */}
                        <div>
                            <h1 className="text-3xl font-bold">
                                Welcome Back, {auth?.user?.name} 👋
                            </h1>

                            <p className="mt-2 text-white/90">
                                Manage your account and orders from dashboard
                            </p>
                        </div>

                    </div>

                </div>

                {/* Stats */}
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((item, index) => {
                        const Icon=item.icon;

                        return (
                            <div key={index} className="rounded-3xl bg-white p-6 shadow-sm border">
                                <p className="text-sm text-gray-500">{item.title}</p>

                                <h3 className="mt-2 text-3xl font-bold">
                                    {item.value}
                                </h3>

                                <Icon className="mt-4 text-indigo-600" size={22} />
                            </div>
                        );
                    })}
                </div>



                {/* Quick Actions */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Link
                        href="/orders"
                        className="p-4 border rounded-xl bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        My Orders
                    </Link>

                    <Link
                        href="/profile"
                        className="p-4 border rounded-xl bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        Profile
                    </Link>

                    <Link
                        href="/billing"
                        className="p-4 border rounded-xl bg-white hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                    >
                        Billing
                    </Link>

                </div>

                {/* Recent Orders */}
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-4">
                        Recent Orders
                    </h2>

                    <table className="w-full">
                        <thead>
                            <tr className="border-b">
                                <th className="text-left p-3">Order Number</th>
                                <th className="text-left p-3">Service</th>
                                <th className="text-left p-3">Status</th>
                                <th className="text-left p-3">Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            {recentOrders?.length>0? (
                                recentOrders.map((order, i) => (
                                    <tr key={i} className="border-b">
                                        <td className="p-3">#{order.id}</td>

                                        <td className="p-3">
                                            {order.service}
                                        </td>

                                        <td className="p-3">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status==="paid"
                                                    ? "bg-green-100 text-green-700"
                                                    :"bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {order.status?.charAt(0).toUpperCase()+
                                                    order.status?.slice(1)}
                                            </span>
                                        </td>

                                        <td className="p-3">
                                            {order.amount}
                                        </td>
                                    </tr>
                                ))
                            ):(
                                <tr>
                                    <td
                                        colSpan="4"
                                        className="py-10 text-center text-gray-500"
                                    >
                                        <div className="flex flex-col items-center">
                                            <p className="text-lg font-semibold">
                                                No Orders Found
                                            </p>

                                            <p className="text-sm text-gray-400 mt-1">
                                                There are no orders available.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

            </div>
        </CustomerLayout>
    );
}

import React from "react";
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

const { auth, stats = {}, recentActivities = [], recentOrders = [] } = usePage().props;
    const statCards = [
        {
            title: "Total Orders",
            value: stats.total_orders,
            icon: ShoppingBag,
        },
        {
            title: "Completed",
            value: stats.completed_orders,
            icon: CreditCard,
        },
        {
            title: "Pending",
            value: stats.pending_orders,
            icon: Bell,
        },
        {
            title: "Processing",
            value: stats.processing_orders,
            icon: User,
        },
    ];

    return (
        <CustomerLayout title="Dashboard">
            <div className="space-y-8">

                {/* Welcome */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">
                    <h1 className="text-3xl font-bold">
                        Welcome Back, {auth?.user?.name} 👋
                    </h1>

                    <p className="mt-3 text-white/90">
                        Manage your account and orders from dashboard
                    </p>

                    <Link
                        href="/profile"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-semibold text-indigo-600"
                    >
                        View Profile <ArrowRight size={18} />
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {statCards.map((item, index) => {
                        const Icon = item.icon;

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

                {/* Recent Activity */}
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-4">
                        Recent Activity
                    </h2>

                    <div className="space-y-3">
                        {recentActivities.map((item, i) => (
                            <div key={i} className="p-3 border rounded-xl">
                                {item}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <Link href="/orders" className="p-4 border rounded-xl">My Orders</Link>
                    <Link href="/profile" className="p-4 border rounded-xl">Profile</Link>
                    <Link href="/billing" className="p-4 border rounded-xl">Billing</Link>
                    <Link href="/support" className="p-4 border rounded-xl">Support</Link>
                </div>

                {/* Recent Orders */}
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-4">
                        Recent Orders
                    </h2>

                    <table className="w-full">
                        <thead>
                            <tr className="border-b">
                                <th className="text-left p-3">ID</th>
                                <th className="text-left p-3">Service</th>
                                <th className="text-left p-3">Status</th>
                                <th className="text-left p-3">Amount</th>
                            </tr>
                        </thead>

                        <tbody>
                            {recentOrders.map((order, i) => (
                                <tr key={i} className="border-b">
                                    <td className="p-3">{order.id}</td>
                                    <td className="p-3">{order.service}</td>
                                    <td className="p-3">{order.status}</td>
                                    <td className="p-3">{order.amount}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            </div>
        </CustomerLayout>
    );
}
import React from "react";
import {
    Search,
    Eye,
    ShoppingBag,
    IndianRupee,
    CheckCircle2,
    Clock3,
} from "lucide-react";

import CustomerLayout from "@/Layouts/CustomerLayout";

export default function MyOrders({ orders }) {
    const statusColor = {
        Completed: "bg-green-100 text-green-700",
        Pending: "bg-yellow-100 text-yellow-700",
        Processing: "bg-blue-100 text-blue-700",
        Cancelled: "bg-red-100 text-red-700",
    };

    return (
        <CustomerLayout title="My Orders">
            <div className="space-y-6">

                {/* Header */}
                <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="rounded-2xl bg-white/20 p-4">
                            <ShoppingBag size={32} />
                        </div>

                        <div>
                            <h1 className="text-3xl font-bold">
                                My Orders
                            </h1>

                            <p className="mt-2 text-white/90">
                                View, track and manage all your orders in one place.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Stats (optional static ya DB se later) */}
                <div className="grid gap-6 md:grid-cols-3">
                    <div className="rounded-3xl bg-white p-6 shadow-sm border">
                        <p className="text-sm text-gray-500">Total Orders</p>
                        <h3 className="mt-2 text-3xl font-bold">
                            {orders.length}
                        </h3>
                    </div>

                    <div className="rounded-3xl bg-white p-6 shadow-sm border">
                        <p className="text-sm text-gray-500">Completed</p>
                        <h3 className="mt-2 text-3xl font-bold text-green-600">
                            {orders.filter(o => o.status === "Completed").length}
                        </h3>
                    </div>

                    <div className="rounded-3xl bg-white p-6 shadow-sm border">
                        <p className="text-sm text-gray-500">Processing</p>
                        <h3 className="mt-2 text-3xl font-bold text-blue-600">
                            {orders.filter(o => o.status === "Processing").length}
                        </h3>
                    </div>
                </div>

                {/* Filters (same UI) */}
                <div className="rounded-3xl bg-white border p-5 shadow-sm">
                    <div className="flex flex-col gap-4 md:flex-row">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-4 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search Order ID..."
                                className="w-full rounded-xl border py-3 pl-11 pr-4"
                            />
                        </div>

                        <select className="rounded-xl border px-4 py-3">
                            <option>All Status</option>
                            <option>Completed</option>
                            <option>Pending</option>
                            <option>Processing</option>
                            <option>Cancelled</option>
                        </select>
                    </div>
                </div>

                {/* Orders Table */}
                <div className="overflow-hidden rounded-3xl border bg-white shadow-sm">

                    <div className="border-b p-6">
                        <h2 className="text-xl font-bold">
                            Order History
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50 border-b">
                                    <th className="p-5 text-left">Order ID</th>
                                    <th className="p-5 text-left">Service</th>
                                    <th className="p-5 text-left">Amount</th>
                                    <th className="p-5 text-left">Date</th>
                                    <th className="p-5 text-left">Status</th>
                                    <th className="p-5 text-center">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders.length > 0 ? (
                                    orders.map((order) => (
                                        <tr key={order.id} className="border-b hover:bg-gray-50">

                                            <td className="p-5">
                                                <span className="rounded-lg bg-indigo-50 px-3 py-1 font-semibold text-indigo-600">
                                                    {order.id}
                                                </span>
                                            </td>

                                            <td className="p-5">{order.service}</td>

                                            <td className="p-5 font-semibold">{order.amount}</td>

                                            <td className="p-5 text-gray-500">{order.date}</td>

                                            <td className="p-5">
                                                <span className={`px-3 py-1 rounded-full text-sm ${statusColor[order.status]}`}>
                                                    {order.status}
                                                </span>
                                            </td>

                                            <td className="p-5 text-center">
                                                <button className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2 text-indigo-600">
                                                    <Eye size={16} />
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6" className="p-10 text-center text-gray-500">
                                            No orders found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                </div>

            </div>
        </CustomerLayout>
    );
}
import { useState } from "react";
import {
    Search,
    Eye,
    ShoppingBag,
    IndianRupee,
    CheckCircle2,
    Clock3,
} from "lucide-react";

import CustomerLayout from "@/Layouts/CustomerLayout";
import { motion, AnimatePresence } from "framer-motion";

export default function MyOrders({ orders }) {
    const statusColor={
        paid: "bg-green-100 text-green-700 border-green-200",
        unpaid: "bg-red-100 text-red-700 border-red-200",
    };


    const [selectedOrder, setSelectedOrder]=useState(null);
    const [search, setSearch]=useState("");
    const [statusFilter, setStatusFilter]=useState("all");

    const filteredOrders=orders.filter((order) => {
        const matchesSearch=order.id
            .toString()
            .includes(search);

        const matchesStatus=
            statusFilter==="all"
                ? true
                :order.status===statusFilter;

        return matchesSearch&&matchesStatus;
    });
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



                {/* Filters (same UI) */}
                <div className="rounded-3xl bg-white border p-5 shadow-sm">
                    <div className="flex flex-col gap-4 md:flex-row">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-4 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search Order ID..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full rounded-xl border py-3 pl-11 pr-4"
                            />
                        </div>

                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="rounded-xl border px-4 py-3"
                        >
                            <option value="all">All Status</option>
                            <option value="paid">Paid</option>
                            <option value="unpaid">Unpaid</option>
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
                                    <th className="p-5 text-left">Order Number</th>
                                    <th className="p-5 text-left">Service</th>
                                    <th className="p-5 text-left">Amount</th>
                                    <th className="p-5 text-left">Date</th>
                                    <th className="p-5 text-left">Status</th>
                                    <th className="p-5 text-center">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredOrders.length>0? (
                                    filteredOrders.map((order, i) => (
                                        <tr key={order.id} className="border-b hover:bg-gray-50">

                                            <td className="p-5">
                                                <span className="rounded-lg bg-indigo-50 px-3 py-1 font-semibold text-indigo-600">
                                                    #{order.id}
                                                </span>
                                            </td>

                                            <td className="p-5">{order.service}</td>

                                            <td className="p-5 font-semibold">{order.amount}</td>

                                            <td className="p-5 text-gray-500">{order.date}</td>

                                            <td className="p-5">
                                                <span
                                                    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${statusColor[order.status]}`}
                                                >
                                                    {order.status
                                                        ? order.status.charAt(0).toUpperCase()+order.status.slice(1)
                                                        :"N/A"}
                                                </span>
                                            </td>

                                            <td className="p-5 text-center">
                                                <button
                                                    onClick={() => setSelectedOrder(order)}
                                                    className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2 text-indigo-600 hover:bg-indigo-100 transition"
                                                >
                                                    <Eye size={16} />
                                                    View
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ):(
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

            {/*
            Modal View Orders */}
            <AnimatePresence>
                {selectedOrder&&(
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4"
                        onClick={() => setSelectedOrder(null)}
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
                                y: 20,
                            }}
                            transition={{
                                duration: 0.3,
                                ease: "easeOut",
                            }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden"
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between border-b p-5">
                                <h2 className="text-xl font-bold">
                                    Order Details
                                </h2>

                                <button
                                    onClick={() => setSelectedOrder(null)}
                                    className="text-gray-500 hover:text-red-500"
                                >
                                    ✕
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-6 space-y-4">
                                <div>
                                    <p className="text-sm text-gray-500">Order ID</p>
                                    <p className="font-semibold">
                                        #{selectedOrder.id}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Amount</p>
                                    <p className="font-semibold">
                                        {selectedOrder?.amount||0}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Status</p>

                                    <span
                                        className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${selectedOrder.status==="paid"
                                            ? "bg-green-100 text-green-700"
                                            :"bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {selectedOrder.status?.charAt(0).toUpperCase()+
                                            selectedOrder.status?.slice(1)}
                                    </span>
                                </div>

                                <div>
                                    <p className="text-sm text-gray-500">Date</p>
                                    <p className="font-semibold">
                                        {selectedOrder.date??''}
                                    </p>
                                </div>
                            </div>

                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </CustomerLayout>
    );
}

import React, { useState, useEffect } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router, Link } from "@inertiajs/react";
import { Eye } from "lucide-react";

export default function Orders({ orders, filters }) {
    const [isOpen, setIsOpen] = useState(false);
    const [selectedOrder, setSelectedOrder] = useState(null);

    const [search, setSearch] = useState(filters?.search || "");

    const [fromDate, setFromDate] = useState(filters?.from_date || "");
    const [toDate, setToDate] = useState(filters?.to_date || "");


    const openModal = (order) => {
        setSelectedOrder(order);
        setIsOpen(true);
    };


    const statusBadge = (status) => {
        switch (status) {
            case "paid":
                return "bg-green-100 text-green-700";
            case "unpaid":
                return "bg-red-100 text-red-700";
            default:
                return "bg-gray-100 text-gray-700";
        }
    };


    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                route("admin.orders"),
                {
                    search,
                    from_date: fromDate,
                    to_date: toDate,
                },
                {
                    preserveState: true,
                    replace: true,
                    preserveScroll: true,
                }
            );
        }, 500);

        return () => clearTimeout(timeout);
    }, [search, fromDate, toDate]);

    return (
        <AdminLayout>

            <Head title="Orders - Admin" />

            <div className="p-6 space-y-6">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Orders
                        </h1>
                        <p className="text-sm text-gray-500">
                            Manage all customer orders here
                        </p>
                    </div>


                    <div className="flex flex-wrap items-center gap-3">

                        {/* Search */}
                        <input
                            type="text"
                            placeholder="Search order, customer, email..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full md:w-80 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* From Date */}
                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        />

                        {/* To Date */}
                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        />

                        {/* Reset */}
                        <button
                            onClick={() => {
                                setSearch("");
                                setFromDate("");
                                setToDate("");
                            }}
                             className="px-4 py-2 bg-gray-200 rounded-xl hover:bg-gray-300"
                        >
                            Reset
                        </button>

                    </div>

                </div>


                {/* Mobile Orders */}
                <div className="block md:hidden space-y-4">
                    {orders?.data?.length > 0 ? (
                        orders.data.map((order) => (
                            <div
                                key={order.id}
                                className="bg-white rounded-2xl shadow-sm border p-4"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <div>
                                        <h3 className="font-semibold text-gray-800">
                                            #{order.order_number}
                                        </h3>
                                        <p className="text-sm text-gray-500">
                                            {order.user?.name}
                                        </p>
                                    </div>

                                    <span
                                        className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusBadge(
                                            order.status
                                        )}`}
                                    >
                                        {order.status}
                                    </span>
                                </div>

                                <div className="space-y-2 text-sm">
                                    <p>
                                        <span className="font-medium">Email:</span>{" "}
                                        {order.user?.email}
                                    </p>

                                    <p>
                                        <span className="font-medium">Mobile:</span>{" "}
                                        +91-{order.user?.phone_number}
                                    </p>

                                    <p>
                                        <span className="font-medium">Plan:</span>{" "}
                                        {order.plan_name}
                                    </p>

                                    <p>
                                        <span className="font-medium">Amount:</span>{" "}
                                        ₹{new Intl.NumberFormat("en-IN").format(order.amount)}
                                    </p>

                                    <p>
                                        <span className="font-medium">Date:</span>{" "}
                                        {new Date(order.created_at).toLocaleDateString(
                                            "en-IN",
                                            {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                            }
                                        )}
                                    </p>
                                </div>

                                <button
                                    onClick={() => openModal(order)}
                                    className="mt-4 w-full py-2 rounded-xl bg-blue-50 text-blue-600 font-medium"
                                >
                                    View Details
                                </button>
                            </div>
                        ))
                    ) : (
                        <div className="bg-white rounded-2xl p-8 text-center">
                            No Orders Found
                        </div>
                    )}
                </div>


                {/* Desktop View */}
                <div className="hidden md:block bg-white rounded-2xl shadow-sm overflow-hidden">

                    <div className="overflow-x-auto">

                        <table className="w-full">

                            <thead className="bg-slate-700">
                                <tr className="text-left text-white text-sm">
                                    <th className="p-4">Order No.</th>
                                    <th className="p-4">Customer</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Mobile</th>
                                    <th className="p-4">Address</th>
                                    <th className="p-4">Plan</th>
                                    <th className="p-4">Amount</th>
                                    <th className="p-4">Status</th>
                                    <th className="p-4">Date</th>
                                    <th className="p-4 text-center">Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {orders?.data?.length > 0 ? (
                                    orders.data.map((order) => (
                                        <tr
                                            key={order.id}
                                            className="border-b hover:bg-gray-50 transition"
                                        >
                                            <td className="p-4 text-sm font-medium text-blue-600">
                                                #{order.order_number}
                                            </td>

                                            <td className="p-4 font-medium text-gray-700">
                                                {order.user?.name}
                                            </td>

                                            <td className="p-4 text-sm text-gray-500">
                                                {order.user?.email}
                                            </td>

                                            <td className="p-4 text-sm text-gray-500">
                                                +91-{order.user?.phone_number}
                                            </td>

                                            <td className="p-4 text-sm text-gray-500 max-w-[200px] truncate">
                                                {order.user?.address || "-"}
                                            </td>

                                            <td className="p-4 text-sm text-gray-700">
                                                {order.plan_name}
                                            </td>

                                            <td className="p-4 font-semibold text-gray-800">
                                                ₹{new Intl.NumberFormat("en-IN").format(order.amount)}
                                            </td>

                                            <td className="p-4">
                                                <span
                                                    className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusBadge(
                                                        order.status
                                                    )}`}
                                                >
                                                    {order.status}
                                                </span>
                                            </td>

                                            <td className="p-4 text-sm text-gray-500 whitespace-nowrap">
                                                {new Date(order.created_at).toLocaleString(
                                                    "en-IN",
                                                    {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric",
                                                        hour: "2-digit",
                                                        minute: "2-digit",
                                                    }
                                                )}
                                            </td>

                                            <td className="p-4 text-center">
                                                <button
                                                    onClick={() => openModal(order)}
                                                    className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition"
                                                >
                                                    <Eye size={18} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="10"
                                            className="py-16 text-center text-gray-500"
                                        >
                                            <div className="flex flex-col items-center">
                                                <p className="text-lg font-semibold">
                                                    No Orders Found
                                                </p>

                                                {search && (
                                                    <p className="text-sm text-gray-400 mt-1">
                                                        No results found for "{search}"
                                                    </p>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>

                    </div>

                    {/* Pagination */}
                    {orders.last_page > 1 && (
                        <div className="flex justify-between items-center p-4 border-t">

                            <p className="text-sm text-gray-500">
                                Showing {orders.from} to {orders.to} of {orders.total} orders
                            </p>

                            <div className="flex items-center gap-2">
                                {orders.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || "#"}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                        className={`px-3 py-2 rounded-lg border text-sm ${link.active
                                            ? "bg-blue-600 text-white border-blue-600"
                                            : "bg-white text-gray-700"
                                            } ${!link.url
                                                ? "opacity-50 pointer-events-none"
                                                : "hover:bg-gray-100"
                                            }`}
                                    />
                                ))}
                            </div>

                        </div>
                    )}

                </div>




            </div>

            {/* modal orders  */}
            {selectedOrder && (
                <div
                    className={`fixed inset-0 z-50 flex items-center justify-center bg-black/40 transition-opacity duration-300
        ${isOpen ? "opacity-100" : "opacity-0"}`}
                >

                    {/* Modal Box */}
                    <div
                        className={`bg-white w-full max-w-xl rounded-2xl shadow-xl p-6 transform transition-all duration-300
            ${isOpen ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}
                    >

                        {/* Header */}
                        <div className="flex justify-between items-center mb-4 mb-8">
                            <h2 className="text-lg font-semibold text-gray-800 border-b w-full pb-4">
                                Order Details
                            </h2>

                            <button
                                onClick={() => {
                                    setIsOpen(false);
                                    setTimeout(() => setSelectedOrder(null), 200);
                                }}
                                className="text-gray-500 hover:text-red-500 text-xl"
                            >
                                ×
                            </button>
                        </div>

                        {/* Content */}
                        <div className="space-y-4 text-sm">

                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-gray-500 mb-3">Order No.(#)</p>
                                    <span className="font-medium font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                                        {selectedOrder.order_number}
                                    </span>
                                </div>

                                <div>

                                    <p className="text-gray-500 mb-3">Payment ID</p>

                                    {selectedOrder.razorpay_payment_id ? (
                                        <span className="font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded-md">
                                            {selectedOrder.razorpay_payment_id}
                                        </span>
                                    ) : (
                                        <span className="font-medium text-red-600 bg-red-50 px-2 py-1 rounded-md">
                                            Not Available
                                        </span>
                                    )}
                                </div>


                            </div>



                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-gray-500">Customer</p>
                                    <p className="font-medium">{selectedOrder.user?.name || "-"}</p>
                                </div>

                                <div>
                                    <p className="text-gray-500">Email</p>
                                    <p className="font-medium">    {selectedOrder.user?.email || "-"}</p>
                                </div>


                            </div>



                            <div className="grid md:grid-cols-2 gap-4">

                                {/* Mobile */}
                                <div>
                                    <p className="text-gray-500 mb-1">Mobile Number</p>
                                    <p className="font-medium">
                                        +91-{selectedOrder.user?.phone_number || " "}
                                    </p>
                                </div>

                                {/* Company Name */}
                                {selectedOrder.user?.company_name && (
                                    <div>
                                        <p className="text-gray-500 mb-1">Company Name</p>
                                        <p className="font-medium">
                                            {selectedOrder.user.company_name}
                                        </p>
                                    </div>
                                )}

                            </div>


                            <div className="grid md:grid-cols-2 gap-4">

                                {/* GST No */}
                                {selectedOrder.user?.gst_no && (
                                    <div>
                                        <p className="text-gray-500 mb-1">GST No</p>
                                        <p className="font-medium">
                                            {selectedOrder.user.gst_no}
                                        </p>
                                    </div>
                                )}
                                {/* Address */}
                                {selectedOrder.address && (
                                    <div>
                                        <p className="text-gray-500 mb-1">Address</p>
                                        <p className="font-medium break-words">
                                            {selectedOrder.user?.address || "-"}
                                        </p>
                                    </div>
                                )}

                                {/* Plan */}
                                <div>
                                    <p className="text-gray-500 mb-1">Plan Name</p>
                                    <span className="inline-flex px-3 py-1 rounded-md bg-indigo-50 text-indigo-600 font-medium">
                                        {selectedOrder.plan_name}
                                    </span>
                                </div>

                            </div>



                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-gray-500">Amount</p>
                                    <p className="font-medium">₹{new Intl.NumberFormat("en-IN").format(selectedOrder.amount)}</p>
                                </div>

                                {selectedOrder.failure_code && (
                                    <div>
                                        <p className="text-gray-500 mb-1">Failure Code</p>

                                        <span className="inline-flex px-3 py-1 rounded-md bg-red-50 text-red-600 font-medium">
                                            {selectedOrder.failure_code}
                                        </span>
                                    </div>
                                )}

                                <div>
                                    <p className="text-gray-500 mb-1">Status</p>

                                    <span
                                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold capitalize ${selectedOrder.status === "paid"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-red-100 text-red-700"
                                            }`}
                                    >
                                        {selectedOrder.status}
                                    </span>
                                </div>

                            </div>



                            <div>
                                <p className="text-gray-500">Date</p>
                                <p className="font-medium">
                                    {new Date(selectedOrder.created_at).toLocaleString("en-IN", {
                                        day: "2-digit",
                                        month: "short",
                                        year: "numeric",
                                        hour: "2-digit",
                                        minute: "2-digit",
                                    })}</p>
                            </div>

                        </div>



                    </div>

                </div>
            )}

        </AdminLayout>
    );
}


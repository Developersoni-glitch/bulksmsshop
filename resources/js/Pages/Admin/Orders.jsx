import React, { useState,useEffect } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head,router,Link  } from "@inertiajs/react";
import { Eye} from "lucide-react";

export default function Orders({ orders,filters }) {
const [isOpen, setIsOpen] = useState(false);
const [selectedOrder, setSelectedOrder] = useState(null);

const [search, setSearch] = useState(filters?.search || "");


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
            { search },
            {
                preserveState: true,
                replace: true,
                preserveScroll: true,
            }
        );
    }, 500); // 500ms delay

    return () => clearTimeout(timeout);
}, [search]);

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


                <input
                    type="text"
                    placeholder="Search order, customer, email..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full md:w-80 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

            </div>

                {/* Table */}
                <div className="bg-white rounded-2xl shadow-sm overflow-x-auto">

                    <table className="w-full min-w-[700px]">
                        <thead className="bg-slate-700 border-b">
                            <tr className="text-left text-md text-white">
                                <th className="p-4">Order No.(#)</th>
                                <th>Customer</th>
                                <th>Email</th>
                                <th>Mobile No.</th>
                                <th>Address</th>
                                <th>Plan Name</th>
                                <th>Amount</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th className="text-center">Action</th>
                            </tr>
                        </thead>

                     <tbody>
                        {orders?.data?.length > 0 ? (
                            orders.data.map((order, index) => (
                                <tr
                                    key={order.id}
                                    className="border-b hover:bg-gray-50 transition"
                                >
                                    <td className="p-4 text-sm text-gray-700">
                                        #{order.order_number}
                                    </td>

                                    <td className="text-gray-700">
                                        {order.user?.name}
                                    </td>

                                    <td className="text-gray-500 text-sm">
                                        {order.user?.email}
                                    </td>

                                    <td className="text-gray-500 text-sm">
                                        +91-{order.user?.phone_number}
                                    </td>

                                    <td className="text-gray-500 text-sm">
                                        {order.user?.address}
                                    </td>

                                    <td className="text-gray-500 text-sm">
                                        {order.plan_name}
                                    </td>

                                    <td className="font-semibold text-gray-800">
                                        ₹{new Intl.NumberFormat("en-IN").format(order.amount)}
                                    </td>

                                    <td>
                                        <span
                                            className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusBadge(order.status)}`}
                                        >
                                            {order.status}
                                        </span>
                                    </td>

                                    <td className="text-gray-500 text-sm">
                                        {new Date(order.created_at).toLocaleString("en-IN", {
                                            day: "2-digit",
                                            month: "short",
                                            year: "numeric",
                                            hour: "2-digit",
                                            minute: "2-digit",
                                        })}
                                    </td>

                                    <td className="text-center">
                                        <button
                                            onClick={() => openModal(order)}
                                            className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="10" className="py-12 text-center">
                                    <div className="flex flex-col items-center">
                                        <p className="text-lg font-semibold text-gray-600">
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

                    {orders.last_page > 1 && (
                        <div className="flex justify-between items-center mb-4 pl-4">
                            <p className="text-sm text-gray-500">
                                Showing {orders.from} to {orders.to} of {orders.total} orders
                            </p>

                            <div className="flex items-center justify-center gap-2 p-4">
                                {orders.links.map((link, index) => (
                                    <Link
                                        key={index}
                                        href={link.url || "#"}
                                        dangerouslySetInnerHTML={{ __html: link.label }}
                                        className={`px-3 py-2 rounded-lg border text-sm ${
                                            link.active
                                                ? "bg-blue-600 text-white border-blue-600"
                                                : "bg-white text-gray-700"
                                        } ${
                                            !link.url
                                                ? "opacity-50 cursor-not-allowed pointer-events-none"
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
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold capitalize ${
                            selectedOrder.status === "paid"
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


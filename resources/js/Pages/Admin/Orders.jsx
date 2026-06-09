import React, { useState } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head } from "@inertiajs/react";
import { Eye} from "lucide-react";

export default function Orders({ orders }) {
const [isOpen, setIsOpen] = useState(false);
const [selectedOrder, setSelectedOrder] = useState(null);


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

    return (
        <AdminLayout>

            <Head title="Orders - Admin" />

            <div className="p-6 space-y-6">

                {/* Header */}
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Orders
                    </h1>
                    <p className="text-sm text-gray-500">
                        Manage all customer orders here
                    </p>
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

                            {orders.map((order, index) => (
                                <tr
                                    key={index}
                                    className="border-b hover:bg-gray-50 transition"
                                >

                                    <td className="p-4 text-sm text-gray-700">
                                        
                                        #{order.order_number}
                                    </td>

                                    <td className="text-gray-700">
                                        {order.name}
                                    </td>

                                    <td className="text-gray-500 text-sm">
                                        {order.email}
                                    </td>

                                     <td className="text-gray-500 text-sm">
                                        +91-{order.mobile}
                                    </td>

                                    <td className="text-gray-500 text-sm">
                                        {order.address}
                                    </td>

                                    <td className="text-gray-500 text-sm">
                                        {order.plan_name}
                                    </td>

                                    <td className="font-semibold text-gray-800">
                                       <td className="font-semibold text-gray-800">
                                        ₹{new Intl.NumberFormat("en-IN").format(order.amount)}
                                    </td>
                                    </td>

                                    <td>
                                       <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${statusBadge(order.status)}`}>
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
                            ))}

                        </tbody>

                    </table>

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
                    <p className="font-medium">{selectedOrder.name}</p>
                </div>

                <div>
                    <p className="text-gray-500">Email</p>
                    <p className="font-medium">{selectedOrder.email}</p>
                </div>

             
             </div>

                

                <div className="grid md:grid-cols-2 gap-4">

                          {/* Mobile */}
                    <div>
                        <p className="text-gray-500 mb-1">Mobile Number</p>
                        <p className="font-medium">
                            +91-{selectedOrder.mobile}
                        </p>
                    </div>

                    {/* Company Name */}
                {selectedOrder.company_name && (
                    <div>
                        <p className="text-gray-500 mb-1">Company Name</p>
                        <p className="font-medium">
                            {selectedOrder.company_name}
                        </p>
                    </div>
                )}

                 </div>


                    <div className="grid md:grid-cols-2 gap-4">

                    {/* GST No */}
                    {selectedOrder.gst_no && (
                        <div>
                            <p className="text-gray-500 mb-1">GST No</p>
                            <p className="font-medium">
                                {selectedOrder.gst_no}
                            </p>
                        </div>
                    )}

                    {/* Address */}
                    {selectedOrder.address && (
                        <div>
                            <p className="text-gray-500 mb-1">Address</p>
                            <p className="font-medium break-words">
                                {selectedOrder.address}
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

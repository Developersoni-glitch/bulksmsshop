import React from "react";
import {
    Wallet,
    IndianRupee,
    Receipt,
    Download,
    ArrowDownCircle,
    ArrowUpCircle,
} from "lucide-react";

import CustomerLayout from "@/Layouts/CustomerLayout";
import { usePage } from "@inertiajs/react";

export default function Billing() {

    const { billings=[], company={} }=usePage().props||{};

    console.log(usePage().props);

    // const transactions=[
    //     {
    //         id: "TXN-1025",
    //         date: "09 Jun 2026",
    //         description: "Wallet Recharge",
    //         amount: "₹5,000",
    //         type: "Credit",
    //     },
    //     {
    //         id: "TXN-1024",
    //         date: "08 Jun 2026",
    //         description: "Bulk SMS Package",
    //         amount: "₹2,499",
    //         type: "Debit",
    //     },
    //     {
    //         id: "TXN-1023",
    //         date: "07 Jun 2026",
    //         description: "WhatsApp API Service",
    //         amount: "₹4,999",
    //         type: "Debit",
    //     },
    // ];

    const invoices=[
        {
            invoice: "INV-1025",
            date: "09 Jun 2026",
            amount: "₹2,499",
            status: "Paid",
        },
        {
            invoice: "INV-1024",
            date: "08 Jun 2026",
            amount: "₹4,999",
            status: "Paid",
        },
    ];

    const totalSpent=billings.reduce(
        (sum, item) => sum+Number(item.amount||0),
        0
    );

    return (
        <CustomerLayout title="Billing">
            <div className="space-y-6">
                {/* Header */}
                <div className="rounded-3xl bg-gradient-to-r from-indigo-600 via-blue-600 to-cyan-500 p-8 text-white shadow-xl">
                    <div className="flex items-center gap-4">
                        <div className="rounded-2xl bg-white/20 p-4">
                            <Wallet size={32} />
                        </div>

                        <div>
                            <h1 className="text-3xl font-bold">
                                Billing & Payments
                            </h1>

                            <p className="mt-2 text-white/90">
                                Manage your wallet, transactions and invoices.
                            </p>
                        </div>
                    </div>
                </div>


                {/* Transactions */}
                <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
                    <div className="border-b p-6">
                        <h2 className="text-xl font-bold">Recent Transactions</h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50 border-b">
                                    <th className="p-5 text-left">Order Number</th>
                                    <th className="p-5 text-left">Transaction ID</th>
                                    <th className="p-5 text-left">Description</th>
                                    <th className="p-5 text-left">Amount</th>
                                    <th className="p-5 text-left">Date</th>
                                    <th className="p-5 text-left">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {billings?.length>0? (
                                    billings.map((billing) => (
                                        <tr key={billing.id} className="border-b">
                                            <td className="p-4">#{billing.order_number??"N/A"}</td>

                                            <td className="p-4">
                                                {billing.razorpay_payment_id??"Not Paid"}
                                            </td>

                                            <td className="p-4">
                                                {billing.plan_name??"N/A"}
                                            </td>

                                            <td className="p-4">
                                                ₹{Number(billing.amount??0).toLocaleString("en-IN")}
                                            </td>

                                            <td className="p-4">
                                                {billing.created_at
                                                    ? new Date(billing.created_at).toLocaleDateString("en-IN")
                                                    :"N/A"}
                                            </td>

                                            <td className="p-4">
                                                <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-medium">
                                                    Paid
                                                </span>
                                            </td>
                                        </tr>
                                    ))
                                ):(
                                    <tr>
                                        <td colSpan="5" className="p-6 text-center text-gray-500">
                                            No transactions found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>



                {/* Billing Details */}
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                    <div className="mb-5 flex items-center gap-3">
                        <Receipt className="text-indigo-600" />
                        <h2 className="text-xl font-bold">
                            Billing Information
                        </h2>
                    </div>

                    <div className="grid gap-6 md:grid-cols-2">

                        <div>
                            <label className="text-sm text-gray-500">Name</label>
                            <p className="mt-2 font-medium">{company?.name??"N/A"}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-500">Company Name</label>
                            <p className="mt-2 font-medium">{company?.company_name??"N/A"}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-500">GST Number</label>
                            <p className="mt-2 font-medium">{company?.gst_number??"N/A"}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-500">Billing Email</label>
                            <p className="mt-2 font-medium">{company?.email??"N/A"}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-500">Phone Number</label>
                            <p className="mt-2 font-medium">+91-{company?.phone_number??"N/A"}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-500">Address</label>
                            <p className="mt-2 font-medium">{company?.address??"N/A"}</p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-500">Country</label>
                            <p className="mt-2 font-medium">{company?.country??"India"}</p>
                        </div>

                    </div>
                </div>
            </div>
        </CustomerLayout>
    );
}

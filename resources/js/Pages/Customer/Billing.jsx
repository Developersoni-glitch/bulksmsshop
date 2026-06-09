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

export default function Billing() {
    const transactions = [
        {
            id: "TXN-1025",
            date: "09 Jun 2026",
            description: "Wallet Recharge",
            amount: "₹5,000",
            type: "Credit",
        },
        {
            id: "TXN-1024",
            date: "08 Jun 2026",
            description: "Bulk SMS Package",
            amount: "₹2,499",
            type: "Debit",
        },
        {
            id: "TXN-1023",
            date: "07 Jun 2026",
            description: "WhatsApp API Service",
            amount: "₹4,999",
            type: "Debit",
        },
    ];

    const invoices = [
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

                {/* Summary Cards */}
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                        <p className="text-sm text-gray-500">
                            Wallet Balance
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-indigo-600">
                            ₹5,250
                        </h3>
                    </div>

                    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                        <p className="text-sm text-gray-500">
                            Total Spent
                        </p>

                        <h3 className="mt-2 text-3xl font-bold">
                            ₹25,999
                        </h3>
                    </div>

                    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                        <p className="text-sm text-gray-500">
                            Total Recharge
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-green-600">
                            ₹31,249
                        </h3>
                    </div>

                    <div className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                        <p className="text-sm text-gray-500">
                            Pending Amount
                        </p>

                        <h3 className="mt-2 text-3xl font-bold text-orange-500">
                            ₹999
                        </h3>
                    </div>
                </div>

                {/* Wallet Actions */}
                <div className="rounded-3xl bg-white p-6 shadow-sm">
                    <h2 className="mb-5 text-xl font-bold">
                        Wallet Actions
                    </h2>

                    <div className="flex flex-wrap gap-4">
                        <button className="rounded-2xl bg-indigo-600 px-5 py-3 text-white hover:bg-indigo-700">
                            Add Funds
                        </button>

                        <button className="rounded-2xl border px-5 py-3 hover:bg-gray-50">
                            Withdraw Request
                        </button>
                    </div>
                </div>

                {/* Transactions */}
                <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
                    <div className="border-b p-6">
                        <h2 className="text-xl font-bold">
                            Recent Transactions
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50 border-b">
                                    <th className="p-5 text-left">
                                        Transaction ID
                                    </th>
                                    <th className="p-5 text-left">
                                        Description
                                    </th>
                                    <th className="p-5 text-left">
                                        Date
                                    </th>
                                    <th className="p-5 text-left">
                                        Amount
                                    </th>
                                    <th className="p-5 text-left">
                                        Type
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {transactions.map((item) => (
                                    <tr
                                        key={item.id}
                                        className="border-b hover:bg-gray-50"
                                    >
                                        <td className="p-5 font-medium">
                                            {item.id}
                                        </td>

                                        <td className="p-5">
                                            {item.description}
                                        </td>

                                        <td className="p-5 text-gray-500">
                                            {item.date}
                                        </td>

                                        <td className="p-5 font-semibold">
                                            {item.amount}
                                        </td>

                                        <td className="p-5">
                                            {item.type === "Credit" ? (
                                                <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                                                    <ArrowDownCircle size={14} />
                                                    Credit
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
                                                    <ArrowUpCircle size={14} />
                                                    Debit
                                                </span>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Invoices */}
                <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
                    <div className="border-b p-6">
                        <h2 className="text-xl font-bold">
                            Invoices
                        </h2>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-gray-50 border-b">
                                    <th className="p-5 text-left">
                                        Invoice No
                                    </th>
                                    <th className="p-5 text-left">
                                        Date
                                    </th>
                                    <th className="p-5 text-left">
                                        Amount
                                    </th>
                                    <th className="p-5 text-left">
                                        Status
                                    </th>
                                    <th className="p-5 text-center">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {invoices.map((invoice) => (
                                    <tr
                                        key={invoice.invoice}
                                        className="border-b hover:bg-gray-50"
                                    >
                                        <td className="p-5 font-medium">
                                            {invoice.invoice}
                                        </td>

                                        <td className="p-5 text-gray-500">
                                            {invoice.date}
                                        </td>

                                        <td className="p-5 font-semibold">
                                            {invoice.amount}
                                        </td>

                                        <td className="p-5">
                                            <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                                                {invoice.status}
                                            </span>
                                        </td>

                                        <td className="p-5 text-center">
                                            <button className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2 text-indigo-600 hover:bg-indigo-100">
                                                <Download size={16} />
                                                Download
                                            </button>
                                        </td>
                                    </tr>
                                ))}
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
                            <label className="text-sm text-gray-500">
                                Company Name
                            </label>
                            <p className="mt-2 font-medium">
                                Ravi Enterprises
                            </p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-500">
                                GST Number
                            </label>
                            <p className="mt-2 font-medium">
                                07ABCDE1234F1Z5
                            </p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-500">
                                Billing Email
                            </label>
                            <p className="mt-2 font-medium">
                                ravi@example.com
                            </p>
                        </div>

                        <div>
                            <label className="text-sm text-gray-500">
                                Country
                            </label>
                            <p className="mt-2 font-medium">
                                India
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </CustomerLayout>
    );
}
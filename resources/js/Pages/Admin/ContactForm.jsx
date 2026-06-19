import React, { useState, useEffect } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router, Link } from "@inertiajs/react";
import { Eye } from "lucide-react";

export default function ContactForm({ contacts, filters }) {
    const [search, setSearch] = useState(filters?.search || "");
    const [fromDate, setFromDate] = useState(filters?.from_date || "");
    const [toDate, setToDate] = useState(filters?.to_date || "");

    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                route("admin.contact-form"),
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

            <Head title="Contact Form - Admin" />

            <div className="p-6 space-y-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Contact Form
                        </h1>
                        <p className="text-sm text-gray-500">
                            Manage all contact inquiries here
                        </p>
                    </div>

                    <div className="flex flex-col md:flex-row gap-3">

                        <input
                            type="text"
                            placeholder="Search..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full md:w-72 px-4 py-2 border border-gray-300 rounded-xl"
                        />

                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        />

                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-xl"
                        />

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


                {/* Mobile View */}
                <div className="block md:hidden space-y-4">
                    {contacts?.data?.length > 0 ? (
                        contacts.data.map((item, index) => (
                            <div
                                key={item.id}
                                className="bg-white rounded-2xl shadow-sm border p-4"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-semibold text-gray-800">
                                        {item.name}
                                    </h3>

                                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-lg">
                                        #{index + 1}
                                    </span>
                                </div>

                                <div className="space-y-2 text-sm">

                                    <p>
                                        <span className="font-medium">Mobile:</span>{" "}
                                        +91-{item.mobile_no}
                                    </p>

                                    <p>
                                        <span className="font-medium">Email:</span>{" "}
                                        {item.email}
                                    </p>

                                    <p>
                                        <span className="font-medium">Designation:</span>{" "}
                                        {item.designation || "N/A"}
                                    </p>

                                    <p>
                                        <span className="font-medium">Company:</span>{" "}
                                        {item.company || "N/A"}
                                    </p>

                                    <p>
                                        <span className="font-medium">Product:</span>{" "}
                                        {item.product_interest || "N/A"}
                                    </p>

                                    <p>
                                        <span className="font-medium">Message:</span>{" "}
                                        {item.message || "N/A"}
                                    </p>

                                    <p>
                                        <span className="font-medium">Date:</span>{" "}
                                        {new Date(item.created_at).toLocaleDateString(
                                            "en-IN",
                                            {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                            }
                                        )}
                                    </p>

                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="bg-white rounded-2xl p-8 text-center">
                            <p className="font-semibold text-gray-600">
                                No Contact Messages Found
                            </p>
                        </div>
                    )}
                </div>


                {/* Desktop View */}
                <div className="hidden md:block bg-white rounded-2xl shadow-sm overflow-hidden">

                    <div className="overflow-x-auto">

                        <table className="w-full ">
                            <thead className="bg-slate-700 border-b">
                                <tr className="text-left text-sm text-white">
                                    <th className="p-4">S.No.</th>
                                    <th className="p-4">Name</th>
                                    <th className="p-4">Mobile Number</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Designation</th>
                                    <th className="p-4">Company Name</th>
                                    <th className="p-4">Interested Products</th>
                                    <th className="p-4">Message</th>
                                    <th className="p-4">Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {contacts?.data?.length > 0 ? (
                                    contacts.data.map((item, index) => (
                                        <tr
                                            key={item.id}
                                            className="border-b hover:bg-gray-50 transition"
                                        >
                                            <td className="p-4 text-sm text-gray-700">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-medium text-gray-700">
                                                {item.name}
                                            </td>

                                            <td className="p-4 text-sm text-gray-600">
                                                +91-{item.mobile_no}
                                            </td>

                                            <td className="p-4 text-sm text-gray-600">
                                                {item.email}
                                            </td>

                                            <td className="p-4 text-sm text-gray-600">
                                                {item.designation || "N/A"}
                                            </td>

                                            <td className="p-4 text-sm text-gray-600">
                                                {item.company || "N/A"}
                                            </td>

                                            <td className="p-4 text-sm text-gray-600">
                                                {item.product_interest || "N/A"}
                                            </td>

                                            <td className="p-4 text-sm text-gray-600 max-w-xs">
                                                <div
                                                    className="truncate"
                                                    title={item.message}
                                                >
                                                    {item.message}
                                                </div>
                                            </td>

                                            <td className="p-4 text-sm text-gray-600 whitespace-nowrap">
                                                {new Date(item.created_at).toLocaleDateString(
                                                    "en-IN",
                                                    {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric",
                                                    }
                                                )}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="9"
                                            className="py-12 text-center text-gray-500"
                                        >
                                            No Contact Messages Found
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>

                    </div>

                    {/* Pagination */}
                    {contacts.last_page > 1 && (
                        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 p-4 border-t">

                            <p className="text-sm text-gray-500">
                                Showing {contacts.from} to {contacts.to} of {contacts.total} messages
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {contacts.links.map((link, index) => (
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

        </AdminLayout>
    );
}

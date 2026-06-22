import React, { useState, useEffect } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router, Link } from "@inertiajs/react";
import { Eye } from "lucide-react";

export default function Customers({ customers, filters }) {


    const [search, setSearch] = useState(filters?.search || "");
    const [fromDate, setFromDate] = useState(filters?.from_date || "");
    const [toDate, setToDate] = useState(filters?.to_date || "");


    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                route("admin.customers"),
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

            <Head title="Customers - Admin" />

            <div className="p-6 space-y-6">

                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <div>
                        <h1 className="text-2xl font-bold text-gray-800">
                            Customers
                        </h1>
                        <p className="text-sm text-gray-500">
                            Manage all customer information here
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">

                        {/* Search */}
                        <input
                            type="text"
                            placeholder="Search customers..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full md:w-72 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* From Date */}
                        <input
                            type="date"
                            value={fromDate}
                            onChange={(e) => setFromDate(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* To Date */}
                        <input
                            type="date"
                            value={toDate}
                            onChange={(e) => setToDate(e.target.value)}
                            className="px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                        {/* Reset */}
                        <button
                            onClick={() => {
                                setSearch("");
                                setFromDate("");
                                setToDate("");
                            }}
                            className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl"
                        >
                            Reset
                        </button>

                    </div>

                </div>



                {/* mobile view */}

                <div className="block md:hidden space-y-4">
                    {customers?.data?.length > 0 ? (
                        customers.data.map((customer, index) => (
                            <div
                                key={customer.id}
                                className="bg-white rounded-2xl shadow-sm border p-4"
                            >
                                <div className="flex justify-between items-start mb-3">
                                    <h3 className="font-semibold text-gray-800">
                                        {customer.name}
                                    </h3>

                                    <span className="text-xs bg-blue-50 text-blue-600 px-2 py-1 rounded-lg">
                                        #{index + 1}
                                    </span>
                                </div>

                                <div className="space-y-2 text-sm">
                                    <p className="text-gray-600">
                                        <span className="font-medium">Email:</span>{" "}
                                        {customer.email}
                                    </p>

                                    <p className="text-gray-600">
                                        <span className="font-medium">Mobile:</span>{" "}
                                        +91-{customer.phone_number}
                                    </p>

                                    <p className="text-gray-600">
                                        <span className="font-medium">Address:</span>{" "}
                                        {customer.address || "-"}
                                    </p>

                                    <p className="text-gray-600">
                                        <span className="font-medium">Date:</span>{" "}
                                        {new Date(customer.created_at).toLocaleDateString(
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
                                No Customers Found
                            </p>
                        </div>
                    )}
                </div>



                {/* Dasktop view */}
                <div className="hidden md:block bg-white rounded-2xl shadow-sm overflow-hidden">

                    <div className="overflow-x-auto">

                        <table className="w-full min-w-[900px]">

                            <thead className="bg-slate-700">
                                <tr className="text-left text-white text-sm">
                                    <th className="p-4">S.No.</th>
                                    <th className="p-4">Full Name</th>
                                    <th className="p-4">Email</th>
                                    <th className="p-4">Mobile No.</th>
                                    <th className="p-4">Address</th>
                                    <th className="p-4">Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {customers?.data?.length > 0 ? (
                                    customers.data.map((customer, index) => (
                                        <tr
                                            key={customer.id}
                                            className="border-b hover:bg-gray-50 transition"
                                        >
                                            <td className="p-4 text-sm">
                                                {index + 1}
                                            </td>

                                            <td className="p-4 font-medium text-gray-700">
                                                {customer.name}
                                            </td>

                                            <td className="p-4 text-sm text-gray-500">
                                                {customer.email}
                                            </td>

                                            <td className="p-4 text-sm text-gray-500">
                                                +91-{customer.phone_number}
                                            </td>

                                            <td className="p-4 text-sm text-gray-500 max-w-[200px] whitespace-normal break-words">
                                                {customer.address || "-"}
                                            </td>

                                            <td className="p-4 text-sm text-gray-500">
                                                {new Date(
                                                    customer.created_at
                                                ).toLocaleDateString("en-IN", {
                                                    day: "2-digit",
                                                    month: "short",
                                                    year: "numeric",
                                                })}
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td
                                            colSpan="6"
                                            className="py-12 text-center text-gray-500"
                                        >
                                            No Customers Found
                                        </td>
                                    </tr>
                                )}
                            </tbody>

                        </table>

                    </div>

                    {/* PAGINATION YAHA LAGANI HAI */}

                    {customers.last_page > 1 && (
                        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4 p-4 border-t">

                            <p className="text-sm text-gray-500">
                                Showing {customers.from} to {customers.to} of {customers.total} customers
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {customers.links.map((link, index) => (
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


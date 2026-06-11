import React, { useState, useEffect } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router, Link } from "@inertiajs/react";
import { Eye } from "lucide-react";

export default function ContactForm({ contacts, filters }) {
    const [search, setSearch] = useState(filters?.search || "");

    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                route("admin.contact-form"),
                { search },
                {
                    preserveState: true,
                    replace: true,
                    preserveScroll: true,
                }
            );
        }, 500);

        return () => clearTimeout(timeout);
    }, [search]);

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

                    <input
                        type="text"
                        placeholder="Search name, email, message..."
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
                                <th className="p-4">S.No.</th>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Message</th>
                                <th>Date</th>
                                <th>Action</th>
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

                                        <td className="text-gray-700">
                                            {item.name}
                                        </td>

                                        <td className="text-gray-500 text-sm">
                                            {item.email}
                                        </td>

                                        <td className="text-gray-500 text-sm max-w-xs truncate">
                                            {item.message}
                                        </td>

                                        <td className="text-gray-500 text-sm">
                                            {new Date(item.created_at).toLocaleString("en-IN", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </td>

                                        {/* Action */}
                                        <td className="text-sm">
                                            <button className="text-blue-600 hover:text-blue-800">
                                                <Eye size={18} />
                                            </button>
                                        </td>

                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="py-12 text-center">
                                        <div className="flex flex-col items-center">
                                            <p className="text-lg font-semibold text-gray-600">
                                                No Contact Messages Found
                                            </p>

                                            {search && (
                                                <p className="text-sm text-gray-400 mt-1">
                                                    No results for "{search}"
                                                </p>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                    {/* Pagination */}
                    {contacts.last_page > 1 && (
                        <div className="flex justify-between items-center mb-4 pl-4">

                            <p className="text-sm text-gray-500">
                                Showing {contacts.from} to {contacts.to} of {contacts.total} messages
                            </p>

                            <div className="flex items-center gap-2 p-4">
                                {contacts.links.map((link, index) => (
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

        </AdminLayout>
    );
}
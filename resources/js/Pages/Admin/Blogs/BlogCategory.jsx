import React, { useState, useEffect } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router } from "@inertiajs/react";
import { Pencil, Trash2, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";


// ================= SLUG FUNCTION =================
const generateSlug = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[\s\W-]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

export default function BlogCategory({ categories, filters }) {

    const [search, setSearch] = useState(filters?.search || "");
    const [showTrash, setShowTrash] = useState(filters?.show_trash || false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});

    // ================= MODAL =================
    const [modal, setModal] = useState(false);

    const [form, setForm] = useState({
        id: null,
        name: "",
        slug: "",
    });

    const isEdit = form.id !== null;

    // ================= AUTO SLUG =================
    useEffect(() => {
        if (!isEdit) {
            setForm((prev) => ({
                ...prev,
                slug: generateSlug(prev.name),
            }));
        }
    }, [form.name]);

    // ================= SEARCH =================
    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                route("admin.blog.categories"),
                {
                    search,
                    show_trash: showTrash ? 1 : 0,
                },
                {
                    preserveState: true,
                    replace: true,
                    preserveScroll: true,
                }
            );
        }, 500);

        return () => clearTimeout(timeout);
    }, [search, showTrash]);

    // ================= SUBMIT =================
 const submit = () => {
    setLoading(true);
    setErrors({});

    const action = isEdit
        ? router.put(route("admin.blog.categories.update", form.id), form, {
            preserveScroll: true,
            onSuccess: () => {
                closeModal();
                setLoading(false);
            },
            onError: (err) => {
                setErrors(err);
                setLoading(false);
            },
        })
        : router.post(route("admin.blog.categories"), form, {
            preserveScroll: true,
            onSuccess: () => {
                closeModal();
                setLoading(false);
            },
            onError: (err) => {
                setErrors(err);
                setLoading(false);
            },
        });
};
    const closeModal = () => {
        setModal(false);
        setForm({ id: null, name: "", slug: "" });
    };

    return (
        <AdminLayout>
            <Head title="Blog Categories - Admin" />

            <div className="p-6 space-y-6">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <h1 className="text-2xl font-bold">Blog Categories</h1>

                    <div className="flex items-center gap-3">

                        {/* TRASH TOGGLE */}
                        <label className="flex items-center gap-2 text-sm">
                            <input
                                type="checkbox"
                                checked={showTrash}
                                onChange={(e) => setShowTrash(e.target.checked)}
                            />
                            Trash
                        </label>

                        {/* SEARCH */}
                        <input
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search..."
                            className="border px-3 py-2 rounded-xl"
                        />

                        {/* ADD */}
                        <button
                            onClick={() => {
                                setForm({ id: null, name: "", slug: "" });
                                setModal(true);
                            }}
                            className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2"
                        >
                            <Plus size={16} /> Add
                        </button>

                    </div>
                </div>

                {/* ================= TABLE ================= */}
                <div className="bg-white rounded-2xl shadow overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-slate-700 text-white">
                            <tr>
                                <th className="p-4 text-left">Name</th>
                                <th className="p-4 text-left">Slug</th>
                                <th className="p-4 text-left">Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {/* ================= NOT FOUND ================= */}
                            {categories?.data?.length === 0 ? (
                                <tr>
                                    <td colSpan="3" className="text-center p-8 text-gray-500">
                                        🚫 No Blog Categories Found
                                    </td>
                                </tr>
                            ) : (
                                categories.data.map((cat) => (
                                    <tr key={cat.id} className="border-b hover:bg-gray-50">

                                        <td className="p-4">{cat.name}</td>
                                        <td className="p-4 text-gray-500">{cat.slug}</td>

                                        <td className="p-4 flex gap-3">

                                            {/* EDIT */}
                                            <button
                                                onClick={() => {
                                                    setForm(cat);
                                                    setModal(true);
                                                }}
                                                className="text-blue-600"
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            {/* DELETE / RESTORE */}
                                            {showTrash ? (
                                                <button
                                                    onClick={() =>
                                                        router.post(route("admin.blog.categories.restore", cat.id))
                                                    }
                                                    className="text-green-600"
                                                >
                                                    Restore
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() =>
                                                        router.delete(route("admin.blog.categories.destroy", cat.id))
                                                    }
                                                    className="text-red-600"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            )}

                                        </td>

                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* ================= MODAL ================= */}
            <AnimatePresence>
                {modal && (
                    <div className="fixed inset-0 flex items-center justify-center z-50">

                        {/* BACKDROP */}
                        <motion.div
                            className="absolute inset-0 bg-black/50"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={closeModal}
                        />

                        {/* MODAL BOX */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.8, y: 30 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="relative bg-white w-full max-w-md p-6 rounded-2xl shadow-xl"
                        >

                            <h2 className="text-lg font-bold mb-4">
                                {isEdit ? "Edit Category" : "Add Category"}
                            </h2>

                            {/* NAME */}
                            <input
                                value={form.name}
                                onChange={(e) =>
                                    setForm({ ...form, name: e.target.value })
                                }
                                placeholder="Category Name"
                                className="w-full border p-3 rounded-xl mb-3"
                            />

                            {/* SLUG */}
                            <input
                                value={form.slug}
                                onChange={(e) =>
                                    setForm({ ...form, slug: e.target.value })
                                }
                                placeholder="Slug"
                                className="w-full border p-3 rounded-xl"
                            />

                            {/* BUTTONS */}
                            <div className="flex justify-end gap-3 mt-4">

                                <button
                                    onClick={closeModal}
                                    className="px-4 py-2 bg-gray-200 rounded-xl"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={submit}
                                    disabled={loading}
                                    className={`px-4 py-2 rounded-xl text-white flex items-center justify-center gap-2 ${isEdit ? "bg-green-600" : "bg-blue-600"
                                        } ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
                                >
                                    {loading ? (
                                        <>
                                            <svg
                                                className="w-4 h-4 animate-spin"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                />
                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                                />
                                            </svg>
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            {isEdit ? "Update" : "Save"}
                                        </>
                                    )}
                                </button>

                            </div>

                        </motion.div>

                    </div>
                )}
            </AnimatePresence>

        </AdminLayout>
    );
}
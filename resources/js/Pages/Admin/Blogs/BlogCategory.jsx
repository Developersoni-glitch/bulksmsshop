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
    const [slugTouched, setSlugTouched] = useState(false);

    // ================= MODAL =================
    const [modal, setModal] = useState(false);

    const [form, setForm] = useState({
        id: null,
        name: "",
        slug: "",
        meta_title: "",
        meta_description: "",
    });

    const isEdit = form.id !== null;

    // ================= AUTO SLUG =================
    useEffect(() => {
        if (!slugTouched) {
            setForm((prev) => ({
                ...prev,
                slug: generateSlug(prev.name),
            }));
        }
    }, [form.name, slugTouched]);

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
        setErrors({});

        setForm({
            id: null,
            name: "",
            slug: "",
            meta_title: "",
            meta_description: "",
        });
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

                        <button
                            onClick={() => {
                                setSlugTouched(false);

                                setErrors({});
                                setForm({
                                    id: null,
                                    name: "",
                                    slug: "",
                                    meta_title: "",
                                    meta_description: "",
                                });

                                setModal(true);
                            }}
                            className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-700"
                        >
                            <Plus size={16} />
                            Add Category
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
                                <th className="p-4 text-left">Status</th>
                                <th className="p-4 text-left">Created Date</th>
                                <th className="p-4 text-left">Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {/* ================= NOT FOUND ================= */}
                            {categories?.data?.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center p-8 text-gray-500">
                                        🚫 No Blog Categories Found
                                    </td>
                                </tr>
                            ) : (
                                categories.data.map((cat) => (
                                    <tr key={cat.id} className="border-b hover:bg-gray-50">

                                        <td className="p-4">{cat.name}</td>
                                        <td className="p-4 text-gray-500">{cat.slug}</td>
                                        <td className="p-4">
                                            {cat.status == 1 ? (
                                                <span className="px-2 py-1 rounded bg-green-100 text-green-600 text-xs">
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1 rounded bg-red-100 text-red-600 text-xs">
                                                    Inactive
                                                </span>
                                            )}
                                        </td>
                                        <td className="p-4 text-gray-500">
                                            {new Date(cat.created_at).toLocaleDateString("en-IN", {
                                                day: "2-digit",
                                                month: "short",
                                                year: "numeric",
                                            })}
                                        </td>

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

                                            {showTrash ? (
                                                <>
                                                    {/* RESTORE */}
                                                    <button
                                                        onClick={() =>
                                                            router.post(
                                                                route("admin.blog.categories.restore", cat.id)
                                                            )
                                                        }
                                                        className="text-green-600 font-medium"
                                                    >
                                                        Restore
                                                    </button>

                                                    {/* FORCE DELETE */}
                                                    <button
                                                        onClick={() => {
                                                            if (
                                                                confirm(
                                                                    "Permanently delete this category?"
                                                                )
                                                            ) {
                                                                router.delete(
                                                                    route(
                                                                        "admin.blog.categories.forceDelete",
                                                                        cat.id
                                                                    )
                                                                );
                                                            }
                                                        }}
                                                        className="text-red-600 font-medium inline-flex gap-2 items-center"
                                                    >
                                                        <Trash2 size={18} /> Delete Forever
                                                    </button>
                                                </>
                                            ) : (
                                                <button
                                                    onClick={() => {
                                                        if (confirm("Move to trash?")) {
                                                            router.delete(
                                                                route(
                                                                    "admin.blog.categories.destroy",
                                                                    cat.id
                                                                )
                                                            );
                                                        }
                                                    }}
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

                            {/* ERROR BOX */}
                            {Object.keys(errors).length > 0 && (
                                <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200">
                                    <p className="text-red-600 text-sm font-medium">
                                        Please fix the errors below.
                                    </p>
                                </div>
                            )}

                            {/* NAME */}
                            <div className="mb-3">
                                <input
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            name: e.target.value,
                                        })
                                    }
                                    placeholder="Category Name"
                                    className={`w-full border p-3 rounded-xl transition ${errors.name
                                        ? "border-red-500 focus:ring-2 focus:ring-red-500"
                                        : "border-gray-300 focus:ring-2 focus:ring-blue-500"
                                        }`}
                                />

                                {errors.name && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* SLUG */}
                            <div className="mb-3">
                                <input
                                    value={form.slug}
                                    onChange={(e) => {
                                        setSlugTouched(true);

                                        setForm({
                                            ...form,
                                            slug: e.target.value,
                                        });
                                    }}
                                    placeholder="Slug"
                                    className={`w-full border p-3 rounded-xl transition ${errors.slug
                                        ? "border-red-500 focus:ring-2 focus:ring-red-500"
                                        : "border-gray-300 focus:ring-2 focus:ring-blue-500"
                                        }`}
                                />

                                {errors.slug && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.slug}
                                    </p>
                                )}
                            </div>


                            {/* META TITLE */}
                            <div className="mb-3">
                                <input
                                    value={form.meta_title}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            meta_title: e.target.value,
                                        })
                                    }
                                    placeholder="Meta Title"
                                    className={`w-full border p-3 rounded-xl transition ${errors.meta_title
                                        ? "border-red-500 focus:ring-2 focus:ring-red-500"
                                        : "border-gray-300 focus:ring-2 focus:ring-blue-500"
                                        }`}
                                />

                                {errors.meta_title && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.meta_title}
                                    </p>
                                )}
                            </div>

                            {/* META DESCRIPTION */}
                            <div className="mb-3">
                                <textarea
                                    rows="4"
                                    value={form.meta_description}
                                    onChange={(e) =>
                                        setForm({
                                            ...form,
                                            meta_description: e.target.value,
                                        })
                                    }
                                    placeholder="Meta Description"
                                    className={`w-full border p-3 rounded-xl resize-none transition ${errors.meta_description
                                        ? "border-red-500 focus:ring-2 focus:ring-red-500"
                                        : "border-gray-300 focus:ring-2 focus:ring-blue-500"
                                        }`}
                                />

                                {errors.meta_description && (
                                    <p className="text-red-500 text-sm mt-1">
                                        {errors.meta_description}
                                    </p>
                                )}
                            </div>

                            {/* BUTTONS */}
                            <div className="flex justify-end gap-3 mt-5">

                                <button
                                    onClick={closeModal}
                                    disabled={loading}
                                    className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-xl transition"
                                >
                                    Cancel
                                </button>

                                <button
                                    onClick={submit}
                                    disabled={loading}
                                    className={`px-4 py-2 rounded-xl text-white flex items-center justify-center gap-2 transition ${isEdit
                                        ? "bg-green-600 hover:bg-green-700"
                                        : "bg-blue-600 hover:bg-blue-700"
                                        } ${loading
                                            ? "opacity-70 cursor-not-allowed"
                                            : ""
                                        }`}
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
                                        isEdit ? "Update" : "Save"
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
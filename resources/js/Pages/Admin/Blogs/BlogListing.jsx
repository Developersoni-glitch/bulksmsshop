import React, { useState, useEffect, useRef } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router } from "@inertiajs/react";
import { Pencil, Trash2, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Editor } from "@tinymce/tinymce-react";

import { useForm } from "@inertiajs/react";



// ================= SLUG FUNCTION =================
const generateSlug = (text) => {
    return text
        .toString()
        .toLowerCase()
        .trim()
        .replace(/[\s\W-]+/g, "-")
        .replace(/^-+|-+$/g, "");
};

export default function BlogListing({ blogs, categories, filters }) {

    const [search, setSearch] = useState(filters?.search || "");
    const [showTrash, setShowTrash] = useState(filters?.show_trash || false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});
    const [slugTouched, setSlugTouched] = useState(false);
    const { post } = useForm();


    const quillRef = useRef(null);

    // ================= MODAL =================
    const [modal, setModal] = useState(false);

    const [form, setForm] = useState(() => ({
        id: null,
        title: "",
        slug: "",
        category_id: "",
        image: null,
        meta_title: "",
        meta_description: "",
        description: "",
        status: 1,
    }));
    const isEdit = form.id !== null;

    // ================= AUTO SLUG =================
    useEffect(() => {
        if (!slugTouched) {
            setForm((prev) => ({
                ...prev,
                slug: generateSlug(prev.title),
            }));
        }
    }, [form.title, slugTouched]);

    // ================= SEARCH =================
    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                route("admin.blogs"),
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

        const payload = {
            title: form.title,
            slug: form.slug,
            category_id: form.category_id,
            meta_title: form.meta_title,
            meta_description: form.meta_description,
            description: form.description,
            status: form.status,
        };

        if (form.image instanceof File) {
            payload.image = form.image;
        }

        const url = isEdit
            ? route("admin.blogs.update", form.id)
            : route("admin.blogs.store");

        router.post(url, payload, {
            forceFormData: true,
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
    // ================= CLOSE MODAL =================
    const closeModal = () => {
        setModal(false);
        setErrors({});
        setSlugTouched(false);

        setForm({
            id: null,
            title: "",
            slug: "",
            category_id: "",
            image: null,
            meta_title: "",
            meta_description: "",
            description: "",
            status: 1,
        });
    };


    const imageHandler = () => {
        const input = document.createElement("input");
        input.setAttribute("type", "file");
        input.setAttribute("accept", "image/*");
        input.click();

        input.onchange = () => {
            const file = input.files[0];
            if (!file) return;

            const formData = new FormData();
            formData.append("image", file);

            router.post(route("admin.blogs.editor.upload"), formData, {
                forceFormData: true,
                onSuccess: (page) => {
                    const imageUrl = page.props.url; // backend se return hona chahiye

                    const quill = quillRef.current.getEditor();
                    const range = quill.getSelection(true);

                    quill.insertEmbed(range.index, "image", imageUrl);
                },
            });
        };
    };


    const imagePreview =
        form.image
            ? typeof form.image === "string"
                ? form.image
                : URL.createObjectURL(form.image)
            : null;


    const modules = {
        toolbar: {
            container: [
                [{ header: [1, 2, 3, false] }],
                ["bold", "italic", "underline", "strike"],
                [{ color: [] }, { background: [] }],
                [{ list: "ordered" }, { list: "bullet" }],
                ["blockquote", "code-block"],
                ["link", "image"],
                ["clean"],
            ],
            handlers: {
                image: imageHandler,
            },
        },
    };



    return (
        <AdminLayout>
            <Head title="Blogs - Admin" />

            <div className="p-6 space-y-6">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <h1 className="text-2xl font-bold">All Blogs</h1>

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
                                    title: "",
                                    slug: "",
                                    category_id: "",
                                    image: null,
                                    meta_title: "",
                                    meta_description: "",
                                    description: "",
                                    status: 1,
                                });

                                setModal(true);
                            }}
                            className="bg-blue-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 hover:bg-blue-700"
                        >
                            <Plus size={16} />
                            Add Blog
                        </button>

                    </div>
                </div>

                {/* ================= TABLE ================= */}
                <div className="bg-white rounded-2xl shadow overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-slate-700 text-white">
                            <tr>
                                <th className="p-4">Image</th>
                                <th className="p-4">Title</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Meta Title</th>
                                <th className="p-4">Meta Description</th>
                                <th className="p-4">Description</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Date</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {blogs?.data?.length > 0 ? (
                                blogs.data.map((blog) => (
                                    <tr key={blog.id} className="border-b hover:bg-gray-50">

                                        <td className="p-4">
                                            <img
                                                src={blog.image}
                                                alt={blog.title}
                                                className="w-16 h-12 object-cover rounded"
                                            />
                                        </td>

                                        <td className="p-4 font-medium">
                                            {blog.title}
                                        </td>

                                        <td className="p-4">
                                            {blog.category?.name}
                                        </td>

                                        <td className="p-4 max-w-xs truncate">
                                            {blog.meta_title || "-"}
                                        </td>

                                        <td className="p-4 max-w-sm">
                                            <div className="truncate" title={blog.meta_description}>
                                                {blog.meta_description || "-"}
                                            </div>
                                        </td>

                                        <td className="p-4">
                                            {blog.status ? (
                                                <span className="px-2 py-1 rounded bg-green-100 text-green-600 text-xs">
                                                    Active
                                                </span>
                                            ) : (
                                                <span className="px-2 py-1 rounded bg-red-100 text-red-600 text-xs">
                                                    Inactive
                                                </span>
                                            )}
                                        </td>

                                        <td className="p-4">
                                            {new Date(blog.created_at).toLocaleDateString("en-IN")}
                                        </td>

                                        <td className="p-4 flex gap-3">
                                            {/* EDIT */}
                                            <button
                                                onClick={() => {
                                                    setSlugTouched(true);
                                                    setForm({
                                                        id: blog.id,
                                                        title: blog.title || "",
                                                        slug: blog.slug || "",
                                                        category_id: blog.category_id || "",
                                                        image: null,
                                                        meta_title: blog.meta_title || "",
                                                        meta_description: blog.meta_description || "",
                                                        description: blog.description || "",
                                                        status: blog.status ?? 1,
                                                    });
                                                    setModal(true);
                                                }}
                                                className="text-blue-600"
                                            >
                                                <Pencil size={18} />
                                            </button>

                                            {showTrash ? (
                                                <>
                                                    <button
                                                        onClick={() =>
                                                            router.post(route("admin.blog.restore", blog.id))
                                                        }
                                                        className="text-green-600 font-medium"
                                                    >
                                                        Restore
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            if (confirm("Permanently delete this Blog?")) {
                                                                router.delete(
                                                                    route("admin.blog.forceDelete", blog.id)
                                                                );
                                                            }
                                                        }}
                                                        className="text-red-600 font-medium"
                                                    >
                                                        <Trash2 size={18} /> Delete Forever
                                                    </button>
                                                </>
                                            ) : (
                                                <button
                                                    onClick={() => {
                                                        if (confirm("Move to trash?")) {
                                                            router.delete(route("admin.blog.destroy", blog.id));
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
                            ) : (
                                <tr>
                                    <td colSpan="9" className="py-12 text-center">
                                        <div className="flex flex-col items-center justify-center text-gray-500">

                                            {/* ICON */}
                                            <svg
                                                className="w-12 h-12 mb-3 text-gray-300"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M20 13V7a2 2 0 00-2-2h-4l-2-2H6a2 2 0 00-2 2v14a2 2 0 002 2h8"
                                                />
                                            </svg>

                                            <p className="text-lg font-medium">No Blogs Found</p>
                                            <p className="text-sm text-gray-400">
                                                Try adding a new blog or change search filters
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>

                </div>

            </div>

            {/* ================= MODAL ================= */}
            <AnimatePresence>
                {modal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center">
                        <motion.div
                            className="absolute inset-0 bg-black/50"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}


                        />

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="relative bg-white w-full max-w-4xl p-6 rounded-2xl shadow-xl overflow-y-auto max-h-[90vh]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={closeModal}
                                className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-red-500 hover:text-white transition shadow-sm"
                            >
                                ✕
                            </button>
                            <h2 className="text-xl font-bold mb-6">
                                {isEdit ? "Edit Blog" : "Add Blog"}
                            </h2>

                            <div className="grid md:grid-cols-2 gap-4">

                                {/* TITLE */}
                                <div>
                                    <label className="block mb-1 font-medium">
                                        Blog Title
                                    </label>

                                    <input
                                        type="text"
                                        value={form.title}
                                        placeholder="Enter blog title"
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                title: e.target.value,
                                            }))
                                        }
                                        className="w-full border rounded-xl p-3"
                                    />

                                    {errors.title && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.title}
                                        </p>
                                    )}
                                </div>

                                {/* SLUG */}
                                <div className="mb-3">
                                    <label className="block mb-1 font-medium">
                                        Slug
                                    </label>

                                    <input
                                        type="text"
                                        value={form.slug}
                                        placeholder="Enter blog slug"
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                slug: e.target.value,
                                            }))
                                        }
                                        className="w-full border rounded-xl p-3"
                                    />

                                    {errors.slug && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.slug}
                                        </p>
                                    )}
                                </div>

                                {/* CATEGORY */}
                                <div className="mb-3">
                                    <label className="block mb-1 font-medium">
                                        Category
                                    </label>

                                    <select
                                        value={form.category_id}
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                category_id: e.target.value,
                                            }))
                                        }
                                        className="w-full border rounded-xl p-3"
                                    >
                                        <option value="">
                                            Select Category
                                        </option>

                                        {categories?.map((category) => (
                                            <option
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                {/* STATUS */}
                                <div className="mb-3" >
                                    <label className="block mb-1 font-medium">
                                        Status
                                    </label>

                                    <select
                                        value={form.status}
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                status: Number(e.target.value),
                                            }))
                                        }
                                        className="w-full border rounded-xl p-3"
                                    >
                                        <option value="1">
                                            Active
                                        </option>

                                        <option value="0">
                                            Inactive
                                        </option>
                                    </select>
                                </div>


                                {/* IMAGE UPLOAD */}
                                <div className="md:col-span-2 mb-4">
                                    <label className="block mb-2 font-semibold text-gray-700">
                                        Featured Image
                                    </label>

                                    <div className="relative group border-2 border-dashed border-gray-300 hover:border-blue-500 transition-all duration-300 rounded-2xl bg-gradient-to-b from-gray-50 to-white p-6 cursor-pointer">

                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                setForm((prev) => ({
                                                    ...prev,
                                                    image: e.target.files[0],
                                                }))
                                            }
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />

                                        {/* CONTENT */}
                                        <div className="flex flex-col items-center justify-center text-center space-y-3">

                                            {/* ICON */}
                                            <div className="w-14 h-14 flex items-center justify-center rounded-full bg-blue-50 group-hover:bg-blue-100 transition">
                                                <svg
                                                    className="w-7 h-7 text-blue-500"
                                                    fill="none"
                                                    stroke="currentColor"
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path
                                                        strokeLinecap="round"
                                                        strokeLinejoin="round"
                                                        strokeWidth={2}
                                                        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1M16 12l-4-4m0 0L8 12m4-4v12"
                                                    />
                                                </svg>
                                            </div>

                                            {/* TEXT */}
                                            <div>
                                                <p className="text-gray-700 font-medium">
                                                    Drag & drop your image here
                                                </p>
                                                <p className="text-sm text-gray-400">
                                                    or click to browse (PNG, JPG, JPEG)
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* PREVIEW */}
                                    {imagePreview && (
                                        <div className="mt-4 relative inline-block">
                                            <img
                                                src={imagePreview}
                                                alt="preview"
                                                className="w-48 h-32 object-cover rounded-xl border shadow-md"
                                            />

                                            {/* REMOVE BUTTON */}
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setForm((prev) => ({
                                                        ...prev,
                                                        image: null,
                                                    }))
                                                }
                                                className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs hover:bg-red-600"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    )}
                                </div>


                                {/* BLOG DESCRIPTION */}
                                <div className="md:col-span-2 mb-3">
                                    <label className="block mb-2 font-medium">
                                        Blog Description
                                    </label>
                                    <ReactQuill
                                        theme="snow"
                                        value={form.description}
                                        onChange={(value) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                description: value,
                                            }))
                                        }
                                        modules={modules}
                                    />

                                </div>


                                {/* META TITLE */}
                                <div className="md:col-span-2 mb-3">
                                    <label className="block mb-1 font-medium">
                                        Meta Title
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter SEO meta title"
                                        value={form.meta_title}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                meta_title: e.target.value,
                                            })
                                        }
                                        className="w-full border rounded-xl p-3"
                                    />
                                </div>

                                {/* META DESCRIPTION */}
                                <div className="md:col-span-2">
                                    <label className="block mb-1 font-medium">
                                        Meta Description
                                    </label>

                                    <textarea
                                        rows={4}
                                        placeholder="Enter SEO meta description"
                                        value={form.meta_description}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                meta_description: e.target.value,
                                            })
                                        }
                                        className="w-full border rounded-xl p-3"
                                    />
                                </div>

                            </div>

                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    onClick={submit}
                                    disabled={loading}
                                    className={`px-5 py-2 rounded-xl text-white flex items-center gap-2 transition
                                                ${loading ? "bg-blue-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}
                                            `}
                                >
                                    {loading && (
                                        <svg
                                            className="w-4 h-4 animate-spin"
                                            fill="none"
                                            viewBox="0 0 24 24"
                                        >
                                            <circle
                                                className="opacity-25"
                                                cx="12"
                                                cy="12"
                                                r="10"
                                                stroke="currentColor"
                                                strokeWidth="4"
                                            ></circle>
                                            <path
                                                className="opacity-75"
                                                fill="currentColor"
                                                d="M4 12a8 8 0 018-8v8H4z"
                                            ></path>
                                        </svg>
                                    )}

                                    {loading
                                        ? (isEdit ? "Updating..." : "Saving...")
                                        : (isEdit ? "Update Blog" : "Save Blog")}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </AdminLayout>
    );
}
import React, { useState, useEffect } from "react";
import AdminLayout from "@/Layouts/AdminLayout";
import { Head, router } from "@inertiajs/react";
import { Pencil, Trash2, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "@inertiajs/react";



export default function Certificate({ certificates, filters }) {

    const [search, setSearch] = useState(filters?.search || "");
    const [showTrash, setShowTrash] = useState(filters?.show_trash || false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState({});


    // ================= MODAL =================
    const [modal, setModal] = useState(false);

    const [form, setForm] = useState({
        id: null,
        cert_name: "",
        image: null,
    });


    const isEdit = form.id !== null;



    // ================= SEARCH =================
    useEffect(() => {
        const timeout = setTimeout(() => {
            router.get(
                route("admin.certificate"),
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
            cert_name: form.cert_name,
        };

        if (form.image instanceof File) {
            payload.image = form.image;
        }

        if (isEdit) {
            payload._method = "PUT";
        }

        const url = isEdit
            ? route("admin.certificate.update", form.id)
            : route("admin.certificate.store");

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

        setForm({
            id: null,
            cert_name: "",
            image: null,
        });
    };



    const imagePreview =
        form.image
            ? typeof form.image === "string"
                ? `/storage/${form.image}`
                : URL.createObjectURL(form.image)
            : null;

    const imageHandler = function () {
        const input = document.createElement("input");
        input.setAttribute("type", "file");
        input.setAttribute("accept", "image/*");
        input.click();

        input.onchange = async () => {
            const file = input.files[0];

            const formData = new FormData();
            formData.append("image", file);

            const res = await fetch("/editor/upload-image", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();

            const url = data.url;

            const editor = this.quill;
            const range = editor.getSelection();

            editor.insertEmbed(range.index, "image", url);
        };
    };

    const modules = useMemo(() => ({
        toolbar: {
            container: [
                ["bold", "italic", "underline"],
                [{ list: "ordered" }, { list: "bullet" }],
                ["link", "image"],
                ["clean"],
            ],
            handlers: {
                image: imageHandler,
            },
        },
    }), []);


    return (
        <AdminLayout>
            <Head title="Certifications - Admin" />

            <div className="p-6 space-y-6">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

                    <h1 className="text-2xl font-bold">All Certifications</h1>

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
                            Add Certifcate
                        </button>

                    </div>
                </div>

                {/* ================= TABLE ================= */}
                <div className="bg-white rounded-2xl shadow overflow-hidden">

                    <table className="w-full">

                        <thead className="bg-slate-700 text-white">
                            <tr>
                                <th className="p-4 text-left">Image</th>
                                <th className="p-4 text-left">Certificate Name</th>
                                <th className="p-4 text-left">Date</th>
                                <th className="p-4 text-left">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {certifications?.data?.length > 0 ? (
                                certifications.data.map((certificate) => (
                                    <tr key={certificate.id} className="border-b hover:bg-gray-50">

                                        <td className="p-4">
                                            <img
                                                src={`/storage/${certificate.image}`}
                                                alt={certificate.cert_name}
                                                className="w-16 h-12 object-cover rounded"
                                            />
                                        </td>

                                        <td className="p-4 font-medium truncate">
                                            {certificate.cert_name}
                                        </td>

                                        <td className="p-4">
                                            {new Date(certificate.created_at).toLocaleDateString("en-IN")}
                                        </td>

                                        <td className="p-4 flex gap-3 mt-2">

                                            <button
                                                onClick={() => {

                                                    setForm({
                                                        id: certificate.id,
                                                        cert_name: certificate.cert_name || "",
                                                        image: certificate.image || null,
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
                                                            router.post(
                                                                route(
                                                                    "admin.certificate.restore",
                                                                    certificate.id
                                                                )
                                                            )
                                                        }
                                                        className="text-green-600 font-medium"
                                                    >
                                                        Restore
                                                    </button>

                                                    <button
                                                        onClick={() => {
                                                            if (
                                                                confirm(
                                                                    "Permanently delete this certificate?"
                                                                )
                                                            ) {
                                                                router.delete(
                                                                    route(
                                                                        "admin.certificate.forceDelete",
                                                                        certificate.id
                                                                    )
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
                                                            router.delete(
                                                                route(
                                                                    "admin.certificate.destroy",
                                                                    certificate.id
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
                                        Certificate Name
                                    </label>

                                    <input
                                        type="text"
                                        value={form.title}
                                        placeholder="Enter Certificate Name"
                                        onChange={(e) =>
                                            setForm((prev) => ({
                                                ...prev,
                                                cert_name: e.target.value,
                                            }))
                                        }
                                        className="w-full border rounded-xl p-3"
                                    />

                                    {errors.cert_name && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.cert_name}
                                        </p>
                                    )}
                                </div>



                                {/* IMAGE UPLOAD */}
                                <div className="md:col-span-2 mb-4">
                                    <label className="block mb-2 font-semibold text-gray-700">
                                        Certificate Image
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
                                        : (isEdit ? "Update Certificate" : "Save Certificate")}
                                </button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

        </AdminLayout>
    );
}
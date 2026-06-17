import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm } from "@inertiajs/react";
import Swal from "sweetalert2";
import { Loader2 } from "lucide-react";
import React, { useState, useEffect } from "react";


export default function WebsiteSettings({ settings = {} }) {
    const { data, setData, post, processing, errors } = useForm({
        // Site Info
        site_name: settings.site_name || "",
        contact_email: settings.contact_email || "",
        contact_phone: settings.contact_phone || "",
        address: settings.address || "",


        // Footer
        footer_about: settings.footer_about || "",
        copyright_text: settings.copyright_text || "",

        // Social Links
        facebook_url: settings.facebook_url || "",
        instagram_url: settings.instagram_url || "",
        linkedin_url: settings.linkedin_url || "",
        twitter_url: settings.twitter_url || "",
        youtube_url: settings.youtube_url || "",

        // Images
        logo: null,
        favicon: null,

        stamp1: null,
        stamp2: null,
        stamp3: null,
        stamp4: null,
        stamp5: null,
    });



    // logo
    const [logoPreview, setLogoPreview] = useState(null);
    useEffect(() => {
        if (settings?.logo) {
            setLogoPreview(`/storage/${settings.logo}`);
        }
    }, [settings]);

    const [faviconPreview, setFaviconPreview] = useState(
        settings?.favicon ? `/storage/${settings.favicon}` : null
    );

    // favicon
    useEffect(() => {
        if (settings?.favicon) {
            setFaviconPreview(`/storage/${settings.favicon}`);
        }
    }, [settings]);


    const [stampPreviews, setStampPreviews] = useState({
        1: settings?.stamp1 ? `/storage/${settings.stamp1}` : null,
        2: settings?.stamp2 ? `/storage/${settings.stamp2}` : null,
        3: settings?.stamp3 ? `/storage/${settings.stamp3}` : null,
        4: settings?.stamp4 ? `/storage/${settings.stamp4}` : null,
        5: settings?.stamp5 ? `/storage/${settings.stamp5}` : null,
        6: settings?.stamp6 ? `/storage/${settings.stamp6}` : null,
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("settings.website.update"), {
            forceFormData: true,

            onSuccess: () => {
                Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: "Website settings updated successfully.",
                    timer: 2000,
                    showConfirmButton: false,
                });
            },

            onError: () => {
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Failed to update website settings.",
                });
            },
        });
    };

    return (
        <AdminLayout>
            <Head title="Website Settings" />

            <div className="bg-white rounded-2xl p-6 shadow">
                <h1 className="text-2xl font-bold mb-6">
                    Website Settings
                </h1>

                <form onSubmit={submit} className="space-y-8">

                    {/* ================= SITE INFO ================= */}
                    <div className="bg-white rounded-2xl p-6 shadow space-y-5">

                        <h2 className="text-lg font-semibold text-gray-800 border-b pb-3">
                            Site Information
                        </h2>

                        {/* Site Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Site Name
                            </label>
                            <input
                                type="text"
                                value={data.site_name}
                                onChange={(e) => setData("site_name", e.target.value)}
                                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        {/* Contact Email */}
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Contact Email
                            </label>
                            <input
                                type="email"
                                value={data.contact_email}
                                onChange={(e) => setData("contact_email", e.target.value)}
                                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        {/* Contact Phone */}
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Contact Phone
                            </label>
                            <input
                                type="text"
                                value={data.contact_phone}
                                onChange={(e) => setData("contact_phone", e.target.value)}
                                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        {/* Address */}
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Address
                            </label>
                            <textarea
                                value={data.address}
                                onChange={(e) => setData("address", e.target.value)}
                                rows={3}
                                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>


                    <div className="bg-white rounded-2xl p-6 shadow space-y-5">
                        <h2 className="text-lg font-semibold text-gray-800 border-b pb-3">
                            Branding
                        </h2>

                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Website Logo
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];

                                    setData("logo", file);

                                    if (file) {
                                        setLogoPreview(URL.createObjectURL(file));
                                    }
                                }}
                                className="w-full border rounded-xl p-3"
                            />

                            {/* Preview */}
                            {logoPreview && (
                                <div className="mt-4 w-40 h-40">
                                    <img
                                        src={logoPreview}
                                        alt="Website Logo"
                                        className="w-20 h-20 w-auto object-contain border rounded-lg p-2 bg-white"
                                        onError={(e) => {

                                            e.target.style.display = "none";
                                        }}
                                    />
                                </div>
                            )}


                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Favicon
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => {
                                    const file = e.target.files[0];

                                    setData("favicon", file);

                                    if (file) {
                                        setFaviconPreview(URL.createObjectURL(file));
                                    }
                                }}
                                className="w-full border rounded-xl p-3"
                            />

                            {faviconPreview && (
                                <div className="mt-4">
                                    <img
                                        src={faviconPreview}
                                        alt="Favicon Preview"
                                        className="h-16 w-16 object-contain border rounded-lg p-2 bg-white"
                                        onError={(e) => {
                                            console.log("Favicon not found:", faviconPreview);
                                            e.target.style.display = "none";
                                        }}
                                    />
                                </div>
                            )}


                        </div>
                    </div>


                    <div className="bg-white rounded-2xl p-6 shadow space-y-5">

                        <h2 className="text-lg font-semibold text-gray-800 border-b pb-3">
                            Social Media Links
                        </h2>

                        <input
                            type="url"
                            placeholder="Facebook URL"
                            value={data.facebook_url}
                            onChange={(e) => setData("facebook_url", e.target.value)}
                            className="w-full border rounded-xl p-3"
                        />

                        <input
                            type="url"
                            placeholder="Instagram URL"
                            value={data.instagram_url}
                            onChange={(e) => setData("instagram_url", e.target.value)}
                            className="w-full border rounded-xl p-3"
                        />

                        <input
                            type="url"
                            placeholder="LinkedIn URL"
                            value={data.linkedin_url}
                            onChange={(e) => setData("linkedin_url", e.target.value)}
                            className="w-full border rounded-xl p-3"
                        />

                        <input
                            type="url"
                            placeholder="Twitter/X URL"
                            value={data.twitter_url}
                            onChange={(e) => setData("twitter_url", e.target.value)}
                            className="w-full border rounded-xl p-3"
                        />

                        <input
                            type="url"
                            placeholder="YouTube URL"
                            value={data.youtube_url}
                            onChange={(e) => setData("youtube_url", e.target.value)}
                            className="w-full border rounded-xl p-3"
                        />

                    </div>


                    <div className="bg-white rounded-2xl p-6 shadow space-y-5">

                        <h2 className="text-lg font-semibold text-gray-800 border-b pb-3">
                            Footer Settings
                        </h2>

                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Footer About
                            </label>

                            <textarea
                                rows={4}
                                value={data.footer_about}
                                onChange={(e) => setData("footer_about", e.target.value)}
                                className="w-full border rounded-xl p-3"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Copyright Text
                            </label>

                            <input
                                type="text"
                                value={data.copyright_text}
                                onChange={(e) => setData("copyright_text", e.target.value)}
                                className="w-full border rounded-xl p-3"
                            />
                        </div>

                    </div>


                    <div className="bg-white rounded-2xl p-6 shadow space-y-5">
                        <h2 className="text-lg font-semibold text-gray-800 border-b pb-3">
                            Footer Certificate Stamps
                        </h2>

                        {[1, 2, 3, 4, 5, 6].map((num) => (
                            <div key={num}>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Stamp {num}
                                </label>

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => {
                                        const file = e.target.files[0];

                                        setData(`stamp${num}`, file);

                                        if (file) {
                                            setStampPreviews((prev) => ({
                                                ...prev,
                                                [num]: URL.createObjectURL(file),
                                            }));
                                        }
                                    }}
                                    className="w-full border rounded-xl p-3"
                                />

                                {stampPreviews[num] && (
                                    <div className="mt-3">
                                        <img
                                            src={stampPreviews[num]}
                                            alt={`Stamp ${num}`}
                                            className="h-20 w-auto object-contain border rounded-lg p-2 bg-white"
                                            onError={(e) => {
                                                e.target.style.display = "none";
                                            }}
                                        />
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>



                    {/* ================= SAVE BUTTON ================= */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition flex items-center justify-center gap-2 disabled:opacity-60"
                        >
                            {processing ? (
                                <>
                                    <svg
                                        className="w-5 h-5 animate-spin"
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
                                        />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 018-8v8H4z"
                                        />
                                    </svg>
                                    Saving...
                                </>
                            ) : (
                                "Save Settings"
                            )}
                        </button>
                    </div>

                </form>
            </div>
        </AdminLayout>
    );
}

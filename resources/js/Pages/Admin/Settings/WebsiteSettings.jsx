import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm } from "@inertiajs/react";
import Swal from "sweetalert2";
import { Loader2 } from "lucide-react";


export default function WebsiteSettings({ settings = {} }) {
    const { data, setData, post, processing, errors } = useForm({
        // Site Info
        site_name: settings.site_name || "",
        contact_email: settings.contact_email || "",
        contact_phone: settings.contact_phone || "",
        address: settings.address || "",

        // SEO
        meta_title: settings.meta_title || "",
        meta_description: settings.meta_description || "",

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

    const submit = (e) => {
        e.preventDefault();

        post(route("admin.settings.website.update"), {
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
                                onChange={(e) => setData("logo", e.target.files[0])}
                                className="w-full border rounded-xl p-3"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Favicon
                            </label>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setData("favicon", e.target.files[0])}
                                className="w-full border rounded-xl p-3"
                            />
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

    {[1, 2, 3, 4, 5,6].map((num) => (
        <div key={num}>
            <label className="block text-sm font-medium text-gray-600 mb-2">
                Stamp {num}
            </label>

            <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                    setData(`stamp${num}`, e.target.files[0])
                }
                className="w-full border rounded-xl p-3"
            />
        </div>
    ))}
</div>

                    {/* ================= SEO SETTINGS ================= */}
                    <div className="bg-white rounded-2xl p-6 shadow space-y-5">

                        <h2 className="text-lg font-semibold text-gray-800 border-b pb-3">
                            SEO Settings
                        </h2>

                        {/* Meta Title */}
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Meta Title
                            </label>
                            <input
                                type="text"
                                value={data.meta_title}
                                onChange={(e) => setData("meta_title", e.target.value)}
                                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>

                        {/* Meta Description */}
                        <div>
                            <label className="block text-sm font-medium text-gray-600 mb-2">
                                Meta Description
                            </label>
                            <textarea
                                value={data.meta_description}
                                onChange={(e) => setData("meta_description", e.target.value)}
                                rows={4}
                                className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>

                    {/* ================= SAVE BUTTON ================= */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition"
                        >
                            Save Settings
                        </button>
                    </div>

                </form>
            </div>
        </AdminLayout>
    );
}

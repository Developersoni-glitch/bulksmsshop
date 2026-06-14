import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm } from "@inertiajs/react";

export default function WebsiteSettings({ settings={} }) {
    const { data, setData, post, processing }=useForm({
        site_name: settings.site_name||"",
        contact_email: settings.contact_email||"",
        contact_phone: settings.contact_phone||"",
        address: settings.address||"",
        meta_title: settings.meta_title||"",
        meta_description: settings.meta_description||"",
    });

    const submit=(e) => {
        e.preventDefault();
        post(route("admin.settings.website.update"));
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

import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm } from "@inertiajs/react";

export default function SmtpSettings({ settings={} }) {
    const { data, setData, post, processing }=useForm({
        mail_mailer: settings.mail_mailer||"smtp",
        mail_host: settings.mail_host||"",
        mail_port: settings.mail_port||"",
        mail_username: settings.mail_username||"",
        mail_password: "",
        mail_encryption: settings.mail_encryption||"tls",
        mail_from_address: settings.mail_from_address||"",
        mail_from_name: settings.mail_from_name||"",
    });

    const submit=(e) => {
        e.preventDefault();
        post(route("admin.settings.smtp.update"));
    };

    return (
        <AdminLayout>
            <Head title="SMTP Settings" />

            <div className="bg-white rounded-2xl p-6 shadow">
                <h1 className="text-2xl font-bold mb-6">
                    SMTP Settings
                </h1>

                <form onSubmit={submit} className="space-y-8 w-full">

                    {/* ================= SMTP CONFIG ================= */}
                    <div className="bg-white rounded-2xl p-6 shadow space-y-6 w-full">

                        <h2 className="text-lg font-semibold text-gray-800 border-b pb-3">
                            SMTP Configuration
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* Mailer */}
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Mailer
                                </label>
                                <input
                                    type="text"
                                    value={data.mail_mailer}
                                    onChange={(e) => setData("mail_mailer", e.target.value)}
                                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                            {/* Host */}
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    SMTP Host
                                </label>
                                <input
                                    type="text"
                                    value={data.mail_host}
                                    onChange={(e) => setData("mail_host", e.target.value)}
                                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                            {/* Port */}
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    SMTP Port
                                </label>
                                <input
                                    type="text"
                                    value={data.mail_port}
                                    onChange={(e) => setData("mail_port", e.target.value)}
                                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                            {/* Encryption */}
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Encryption
                                </label>
                                <input
                                    type="text"
                                    value={data.mail_encryption}
                                    onChange={(e) => setData("mail_encryption", e.target.value)}
                                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                        </div>
                    </div>

                    {/* ================= AUTH ================= */}
                    <div className="bg-white rounded-2xl p-6 shadow space-y-6 w-full">

                        <h2 className="text-lg font-semibold text-gray-800 border-b pb-3">
                            Authentication Details
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* Username */}
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Username
                                </label>
                                <input
                                    type="text"
                                    value={data.mail_username}
                                    onChange={(e) => setData("mail_username", e.target.value)}
                                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                            {/* Password */}
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    Password
                                </label>
                                <input
                                    type="password"
                                    value={data.mail_password}
                                    onChange={(e) => setData("mail_password", e.target.value)}
                                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                            {/* From Email */}
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    From Email
                                </label>
                                <input
                                    type="email"
                                    value={data.mail_from_address}
                                    onChange={(e) => setData("mail_from_address", e.target.value)}
                                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                            {/* From Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-600 mb-2">
                                    From Name
                                </label>
                                <input
                                    type="text"
                                    value={data.mail_from_name}
                                    onChange={(e) => setData("mail_from_name", e.target.value)}
                                    className="w-full border rounded-xl p-3 focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>

                        </div>
                    </div>

                    {/* ================= BUTTON ================= */}
                    <div className="flex justify-end w-full">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl transition w-full md:w-auto"
                        >
                            Save SMTP Settings
                        </button>
                    </div>

                </form>
            </div>
        </AdminLayout>
    );
}

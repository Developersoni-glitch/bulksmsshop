import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm } from "@inertiajs/react";
import { Loader2 } from "lucide-react";
import Swal from "sweetalert2";

export default function PaymentSettings({ settings = {} }) {
    const { data, setData, post, processing } = useForm({
        razorpay_key: settings.razorpay_key || "",
        razorpay_secret: settings.razorpay_secret || "",
        currency: settings.currency || "INR",
    });

    const submit = (e) => {
        e.preventDefault();

        post(route("payment.update"), {
            onSuccess: () => {
                Swal.fire({
                    icon: "success",
                    title: "Success!",
                    text: "Razorpay settings updated successfully.",
                    confirmButtonColor: "#2563eb",
                });
            },
            onError: () => {
                Swal.fire({
                    icon: "error",
                    title: "Oops...",
                    text: "Failed to update payment settings.",
                    confirmButtonColor: "#dc2626",
                });
            },
        });
    };

    return (
        <AdminLayout>
            <Head title="Payment Settings" />

            <div className="bg-white rounded-2xl p-6 shadow">
                <h1 className="text-2xl font-bold mb-6">
                    Razorpay Payment Settings
                </h1>

                <form onSubmit={submit} className="space-y-8">

                    {/* ================= RAZORPAY ================= */}
                    <div className="bg-white rounded-2xl p-6 shadow space-y-6">
                        <h2 className="text-lg font-semibold border-b pb-3">
                            Razorpay Configuration
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                            {/* Key */}
                            <div>
                                <label className="text-sm font-medium mb-2 block">
                                    Razorpay Key ID
                                </label>
                                <input
                                    type="text"
                                    value={data.razorpay_key}
                                    onChange={(e) => setData("razorpay_key", e.target.value)}
                                    className="w-full border rounded-xl p-3"
                                    placeholder="rzp_test_xxxxx"
                                />
                            </div>

                            {/* Secret */}
                            <div>
                                <label className="text-sm font-medium mb-2 block">
                                    Razorpay Secret
                                </label>
                                <input
                                    type="password"
                                    value={data.razorpay_secret}
                                    onChange={(e) => setData("razorpay_secret", e.target.value)}
                                    className="w-full border rounded-xl p-3"
                                    placeholder="••••••••••"
                                />
                            </div>

                            {/* Currency */}
                            <div>
                                <label className="text-sm font-medium mb-2 block">
                                    Currency
                                </label>
                                <input
                                    type="text"
                                    value={data.currency}
                                    onChange={(e) => setData("currency", e.target.value)}
                                    className="w-full border rounded-xl p-3"
                                    placeholder="INR"
                                />
                            </div>

                        </div>
                    </div>

                    {/* ================= BUTTON ================= */}
                    <div className="flex justify-end">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl flex items-center gap-2"
                        >
                            {processing ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                "Save Razorpay Settings"
                            )}
                        </button>
                    </div>

                </form>
            </div>
        </AdminLayout>
    );
}
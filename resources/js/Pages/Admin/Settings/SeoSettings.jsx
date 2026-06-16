import AdminLayout from "@/Layouts/AdminLayout";
import { Head, useForm } from "@inertiajs/react";
import Swal from "sweetalert2";
import { useEffect } from "react";

export default function SeoSettings({ settings }) {

    const { data, setData, post, processing, errors } = useForm({
        page_key: "home",
        meta_title: settings?.home?.meta_title || "",
        meta_description: settings?.home?.meta_description || "",
        // meta_keywords: settings?.home?.meta_keywords || "",
    });

    useEffect(() => {
        const pageData = settings?.[data.page_key];

        setData((prev) => ({
            ...prev,
            meta_title: pageData?.meta_title || "",
            meta_description: pageData?.meta_description || "",
        }));
    }, [data.page_key]);

    const submit = (e) => {
        e.preventDefault();

        post(route("settings.seo.update"), {
            onSuccess: () => {
                Swal.fire({
                    icon: "success",
                    title: "Saved",
                    text: "SEO settings updated successfully",
                    timer: 2000,
                    showConfirmButton: false,
                });
            }
        });
    };

    const pages = [
        { key: "home", label: "Home" },

        { key: "about-us", label: "About Us" },

        { key: "pricing", label: "Pricing" },
        { key: "payment", label: "Payment" },

        { key: "contact-us", label: "Contact Us" },

        { key: "blog", label: "Blog" },

        { key: "terms-conditions", label: "Terms Conditions" },

        { key: "privacy-policy", label: "Privacy Policy" },

        { key: "promotional-sms", label: "Promotional SMS" },
        { key: "transactional-sms", label: "Transactional SMS" },
        { key: "international-sms", label: "International SMS" },

        { key: "toll-free-number", label: "Toll Free Number" },
        { key: "voice-call", label: "Voice Call" },
        { key: "virtual-number", label: "Virtual Number" },

        { key: "rcs-business-messaging", label: "RCS Business Messaging" },

        { key: "lead-generation-bfsi-cpa-cpl", label: "Lead Generation BFSI (CPA/CPL)" },

        { key: "lead-generation", label: "Lead Generation" },
        { key: "dlt-guideline", label: "DLT Guideline" },
        { key: "integrations", label: "Integrations" },

        { key: "smtp-mail", label: "SMTP Mail Solution" },
        { key: "whatsapp-business-api", label: "WhatsApp Business API" },

        { key: "qrcodes", label: "QR Codes" },
        { key: "miss-call", label: "Miss Call" },

        { key: "affiliate-campaigns", label: "Affiliate Campaigns" },
    ];

    return (
        <AdminLayout>
            <Head title="SEO Settings" />
            <div className="bg-white p-6 rounded-xl shadow max-w-3xl mx-auto">

                <h1 className="text-2xl font-bold mb-6">
                    SEO Settings
                </h1>

                <form onSubmit={submit} className="space-y-6">

                    {/* PAGE SELECT */}
                    <div>
                        <label className="block text-sm font-medium mb-2">
                            Select Page
                        </label>

                        <select
                            value={data.page_key}
                            onChange={(e) => {
                                const pageKey = e.target.value;
                                const pageData = settings?.[pageKey];

                                setData({
                                    page_key: pageKey,
                                    meta_title: pageData?.meta_title || "",
                                    meta_description: pageData?.meta_description || "",
                                });
                            }}
                            className="w-full border p-3 rounded-xl"
                        >
                            {pages.map((page) => (
                                <option key={page.key} value={page.key}>
                                    {page.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* META TITLE */}
                    <div>
                        <input
                            type="text"
                            placeholder="Meta Title"
                            value={data.meta_title}
                            onChange={(e) => setData("meta_title", e.target.value)}
                            className="w-full border p-3 rounded-xl"
                        />
                        {errors.meta_title && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.meta_title}
                            </p>
                        )}
                    </div>

                    {/* META DESCRIPTION */}
                    <div>
                        <textarea
                            placeholder="Meta Description"
                            value={data.meta_description}
                            onChange={(e) => setData("meta_description", e.target.value)}
                            className="w-full border p-3 rounded-xl"
                            rows={4}
                        />
                    </div>



                    <button
                        type="submit"
                        disabled={processing}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl w-full transition flex items-center justify-center gap-2 disabled:opacity-70"
                    >
                        {processing ? (
                            <>
                                <svg
                                    className="animate-spin h-5 w-5 text-white"
                                    xmlns="http://www.w3.org/2000/svg"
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

                                Saving...
                            </>
                        ) : (
                            "Save SEO Settings"
                        )}
                    </button>

                </form>

            </div>
        </AdminLayout>
    );
}
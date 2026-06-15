import GuestLayout from '@/Layouts/GuestLayout';
import { Head } from '@inertiajs/react';
import { Eye, EyeOff, User,Loader2 } from "lucide-react";
import { useState } from "react";
import { useForm } from "@inertiajs/react";


export default function Login() {
    const [showPassword, setShowPassword]=useState(false);

    const { data, setData, post, processing, errors }=useForm({
        email: "",
        password: "",
    });

    const submit=(e) => {
        e.preventDefault();
        post("/admin/login");
    };

    return (
        <GuestLayout>
            <Head title="Admin Login" />
            {/* Background Effects */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>

            <div className="w-full max-w-md relative">

                {/* Glass Card */}
                <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.25)] border border-white/20 p-8">

                    {/* Logo */}
                    <div className="flex justify-center mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg">
                            <User className="w-7 h-7 text-white" />
                        </div>
                    </div>

                    {/* Heading */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-slate-800">
                            Admin Portal
                        </h1>

                        <p className="text-slate-500 mt-2">
                            Sign in to manage your dashboard
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={data.email}
                                onChange={(e) => setData("email", e.target.value)}
                                placeholder="admin@example.com"
                                className={`w-full px-4 py-3 rounded-2xl border bg-white outline-none transition-all
                        ${errors.email
                                        ? "border-red-500"
                                        :"border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                    }`}
                            />

                            {errors.email&&(
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    type={showPassword? "text":"password"}
                                    value={data.password}
                                    onChange={(e) =>
                                        setData("password", e.target.value)
                                    }
                                    placeholder="Enter password"
                                    className={`w-full px-4 py-3 pr-12 rounded-2xl border bg-white outline-none transition-all
                            ${errors.password
                                            ? "border-red-500"
                                            :"border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                        }`}
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-blue-600"
                                >
                                    {showPassword? (
                                        <EyeOff size={20} />
                                    ):(
                                        <Eye size={20} />
                                    )}
                                </button>
                            </div>

                            {errors.password&&(
                                <p className="text-red-500 text-sm mt-2">
                                    {errors.password}
                                </p>
                            )}
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center">
                            <label className="flex items-center gap-2 text-sm text-slate-600">
                                <input
                                    type="checkbox"
                                    className="accent-blue-600"
                                />
                                Remember me
                            </label>
                        </div>

                        {/* Submit */}
                  <button
                    type="submit"
                    disabled={processing}
                    className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-95 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {processing ? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Signing In...
                        </>
                    ) : (
                        "Sign In"
                    )}
                </button>

                    </form>

                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <p className="text-sm text-slate-500">
                            © {new Date().getFullYear()} Admin Dashboard
                        </p>
                    </div>

                </div>

            </div>

        </GuestLayout>
    );
}

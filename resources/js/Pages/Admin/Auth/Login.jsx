import GuestLayout from '@/Layouts/GuestLayout';
import { Head} from '@inertiajs/react';
import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { useForm } from "@inertiajs/react";


export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
    email: "",
    password: "",
});

    const submit = (e) => {
        e.preventDefault();
        post("/admin/login");
    };

    return (
        <GuestLayout>
            <Head title="Admin Login" />
                <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

                    {/* Logo / Title */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-gray-800">
                            Admin Login
                        </h1>
                        <p className="text-gray-500 mt-2">
                            Sign in to access dashboard
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={submit} className="space-y-5">

                        {/* Email */}
                       <div>
                        <label className="text-sm font-medium text-gray-600">
                            Email
                        </label>

                        <input
                            type="text"
                            value={data.email}
                            onChange={(e) => setData("email", e.target.value)}
                            placeholder="admin@example.com"
                            className={`mt-2 w-full px-4 py-3 rounded-xl border outline-none transition
                            ${
                                errors.email
                                    ? "border-red-500 focus:ring-red-200"
                                    : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                            }`}
                        />

                        {errors.email && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.email}
                            </p>
                        )}
                    </div>

                        {/* Password */}
                        <div>
                        <label className="text-sm font-medium text-gray-600">
                            Password
                        </label>

                        <div className="relative mt-2">
                            <input
                                type={showPassword ? "text" : "password"}
                                value={data.password}
                                onChange={(e) => setData("password", e.target.value)}
                                placeholder="••••••••"
                                className={`w-full px-4 py-3 pr-12 rounded-xl border outline-none transition
                                ${
                                    errors.password
                                        ? "border-red-500 focus:ring-red-200"
                                        : "border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                                }`}
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-600"
                            >
                                {showPassword ? (
                                    <EyeOff className="w-5 h-5" />
                                ) : (
                                    <Eye className="w-5 h-5" />
                                )}
                            </button>
                        </div>

                        {errors.password && (
                            <p className="mt-1 text-sm text-red-500">
                                {errors.password}
                            </p>
                        )}
                    </div>

                        {/* Remember + Forgot */}
                        <div className="flex items-center justify-between text-sm">
                            <label className="flex items-center gap-2 text-gray-600">
                                <input type="checkbox" className="accent-blue-600" />
                                Remember me
                            </label>

                            {/* <a href="#" className="text-blue-600 hover:underline">
                                Forgot password?
                            </a> */}
                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold shadow-lg hover:bg-blue-700 hover:scale-[1.02] active:scale-95 transition-all"
                        >
                            Sign In
                        </button>

                    </form>

                    {/* Footer */}
                    <p className="text-center text-sm text-gray-500 mt-6">
                        © {new Date().getFullYear()} Admin Panel
                    </p>

                </div>

        </GuestLayout>
    );
}

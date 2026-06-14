import React, { useState } from "react";
import { Eye, EyeOff, UserPlus, Loader2, User, Mail, Lock } from "lucide-react";
import { Link, useForm } from '@inertiajs/react';



export default function RegisterForm({ setTab }) {
    //   const [showPassword, setShowPassword] = useState(false);
    // const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const { data, setData, post, processing, errors, reset }=useForm({
        name: '',
        email: '',
        phone_number: '',
        // password: '',
        // password_confirmation: '',
    });

    const submit=(e) => {
        e.preventDefault();

        post(route('register'), {
            onFinish: () => reset('password', 'password_confirmation'),
        });
    };

    return (
        <>
            <form onSubmit={submit} className="space-y-6">

                {/* NAME */}
                <div className="relative mb-4">
                    <User className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        className="w-full border rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {errors.name&&(
                        <p className="text-red-500 text-sm mt-1">
                            {errors.name}
                        </p>
                    )}
                </div>

                {/* MOBILE (NO ICON as you said) */}
                <div className="mb-4">
                    <div className="flex items-center border rounded-lg overflow-hidden">

                        <div className="bg-gray-100 px-4 py-3 text-gray-700 font-medium border-r">
                            +91
                        </div>

                        <input
                            type="tel"
                            placeholder="Mobile Number"
                            value={data.phone_number}
                            onChange={(e) =>
                                setData('phone_number', e.target.value.replace(/\D/g, ''))
                            }
                            className="w-full px-4 py-3 outline-none"
                            maxLength={10}
                        />
                    </div>

                    {errors.phone_number&&(
                        <p className="text-red-500 text-sm mt-1">
                            {errors.phone_number}
                        </p>
                    )}
                </div>

                {/* EMAIL */}
                <div className="relative mb-4">
                    <Mail className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />

                    <input
                        type="email"
                        placeholder="Email Address"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        className="w-full border rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    {errors.email&&(
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email}
                        </p>
                    )}
                </div>


                {/* TERMS */}
                <label className="flex items-start gap-2 mb-5 mt-6">
                    <input type="checkbox" className="mt-1" />

                    <span className="text-sm text-gray-600">
                        I agree to{" "}
                        <Link href="/terms-conditions" className="underline text-blue-500">
                            Terms & Conditions
                        </Link>
                    </span>
                </label>

                {/* BUTTON */}
                <button
                    className="w-full py-3 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600
                    text-white font-semibold shadow-md hover:shadow-lg
                    hover:scale-[1.02] active:scale-95 transition-all duration-200
                    disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    disabled={processing}
                >
                    {processing? (
                        <>
                            <Loader2 className="w-5 h-5 animate-spin" />
                            Creating account...
                        </>
                    ):(
                        <>
                            <UserPlus className="w-5 h-5" />
                            Create Account
                        </>
                    )}
                </button>

            </form>

            <p className="text-center mt-6">
                Already have an account?
                <button type="button"
                    onClick={() =>
                        setTab("login")
                    }
                    className="ml-2 text-blue-600 font-semibold"
                >
                    Login
                </button>
            </p>
        </>

    );
}

import { Head, useForm } from '@inertiajs/react';
import GuestLayout from '@/Layouts/GuestLayout';

export default function ForgotPassword({ status }) {

    const { data, setData, post, processing, errors }=useForm({
        email: '',
    });

    const submit=(e) => {
        e.preventDefault();

        post(route('password.email'), {
            onSuccess: () => {
                setData('email', '');
            }
        });
    };

    return (
        <GuestLayout>
            <Head title="Forgot Password" />

            <div className="w-full max-w-md bg-white border border-gray-200 rounded-2xl shadow-xl p-8">

                {/* Header */}
                <div className="mb-8 text-center">
                    <h1 className="text-2xl font-bold text-gray-900">
                        Forgot Password
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                        We’ll send you a reset link to your email
                    </p>
                </div>

                {/* Status Message */}
                {status&&(
                    <div className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 p-2 rounded">
                        {status}
                    </div>
                )}

                <form onSubmit={submit} className="space-y-5">

                    {/* Email Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Email Address <span className='text-rose-500'>*</span>
                        </label>

                        <input
                            type="email"
                            value={data.email}
                            onChange={(e) => setData('email', e.target.value)}
                            placeholder="you@example.com"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg
                                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
                                           transition"
                        />

                        {errors.email&&(
                            <p className="text-sm text-red-500 mt-1">
                                {errors.email}
                            </p>
                        )}
                    </div>

                    <button
                        type="submit"
                        disabled={processing}
                        className="w-full py-3 rounded-lg text-white font-semibold
               bg-gradient-to-r from-blue-600 to-indigo-600
               hover:from-blue-700 hover:to-indigo-700
               transition shadow-md active:scale-95 disabled:opacity-60 flex items-center justify-center gap-2"
                    >
                        {processing? (
                            <>
                                <svg
                                    className="w-5 h-5 animate-spin"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                >
                                    <circle
                                        className="opacity-25"
                                        cx="12"
                                        cy="12"
                                        r="10"
                                        stroke="white"
                                        strokeWidth="4"
                                    />
                                    <path
                                        className="opacity-75"
                                        fill="white"
                                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                    />
                                </svg>
                                Sending...
                            </>
                        ):(
                            "Send Reset Link"
                        )}
                    </button>

                </form>



            </div>
        </GuestLayout>
    );
}

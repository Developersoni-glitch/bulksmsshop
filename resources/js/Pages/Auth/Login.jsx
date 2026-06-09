import Checkbox from '@/Components/Checkbox';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import GuestLayout from '@/Layouts/GuestLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import { Eye, EyeOff,LogIn  } from "lucide-react";
import PageLayout from "@/Components/PageLayout";
import { useState,useEffect } from "react";
import { usePage } from "@inertiajs/react";
import Swal from "sweetalert2";


export default function Login({ status, canResetPassword }) {

    const [showPassword, setShowPassword] = useState(false);
   
    const { flash } = usePage().props;

    const { data, setData, post, processing, errors, reset } = useForm({
        email: '',
        password: '',
        remember: false,
    });
      
useEffect(() => {
        if (flash?.success) {
            Swal.fire({
                icon: "success",
                title: "Success",
                text: flash.success,
                timer: 2500,
                showConfirmButton: false,
            });
        }
    }, [flash]);

    const submit = (e) => {
        e.preventDefault();

        post(route('login'), {
            onFinish: () => reset('password'),
        });
    };

    return (
       <PageLayout title="Log in">


          <div className="flex items-center justify-center bg-gray-50 relative overflow-hidden px-4 py-24">
               {status && (
                <div className="mb-4 text-sm font-medium text-green-600">
                    {status}
                </div>
            )}
        
                        {/*  Animated Background Dots */}
                        <div className="absolute inset-0 opacity-40">
                            <div className="absolute w-2 h-2 bg-blue-500 rounded-full top-10 left-10 animate-ping"></div>
                            <div className="absolute w-2 h-2 bg-blue-400 rounded-full top-1/3 left-1/4 animate-ping delay-1000"></div>
                            <div className="absolute w-2 h-2 bg-indigo-400 rounded-full top-2/3 left-1/2 animate-ping delay-500"></div>
                            <div className="absolute w-2 h-2 bg-blue-300 rounded-full top-1/2 left-3/4 animate-ping delay-700"></div>
                            <div className="absolute w-2 h-2 bg-indigo-300 rounded-full top-20 right-20 animate-ping"></div>
                        </div>
        
                        {/* 🌫 Soft wave glow */}
                        <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                        <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-indigo-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
        
                        {/* FORM CARD */}
                        <div className="relative w-full max-w-md">
                            {/* Card */}
                            <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-gray-100 p-6 sm:p-8">
                              { /* Title */}
                            <div className="mb-9 text-center">
                                <img src="assets/img/logo.png" alt="logo" className="mx-auto mb-3" />
                           
                               <p className="text-gray-500 text-sm mt-1">
                                Welcome back! Please login to your account
                            </p>
                            </div>
                           <form onSubmit={submit} className="space-y-6">
        
   
               {/* EMAIL */}
              <div>
                <InputLabel htmlFor="email" value="Email Address" />
                <TextInput
                    id="email"
                    type="email"
                    placeholder="email@example.com"
                    value={data.email}
                    className="mt-2 block w-full rounded-xl border border-gray-200 px-4 py-3
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                    onChange={(e) => setData('email', e.target.value)}
                 
                />
                <InputError message={errors.email} />
            </div>
        
            {/* PASSWORD */}
            <div className="relative">
                <div className='flex justify-between items-center'>
                    <InputLabel htmlFor="password" value="Password" />
                       {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Forgot your password?
                        </Link>
                    )}
                
                </div>
        
                <TextInput
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={data.password}
                    className="mt-2 block w-full rounded-xl border border-gray-200 px-4 py-3 pr-12
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition"
                    onChange={(e) => setData('password', e.target.value)}
                   
                />
        
                {/* EYE ICON */}
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-11 text-gray-500 hover:text-gray-700"
                >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
        
                <InputError message={errors.password} />
            </div>

                <div className="mt-4 block">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData('remember', e.target.checked)
                            }
                        />
                        <span className="ms-2 text-sm text-gray-600">
                            Remember me
                        </span>
                    </label>
                </div>
             <div className="mt-4">
            {/* BUTTON */}
                  <button
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-blue-800
                    text-white font-semibold shadow-md hover:shadow-lg
                    hover:scale-[1.02] active:scale-95 transition-all duration-200
                    disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    disabled={processing}
                >
                    {processing ? (
                        "Login..."
                    ) : (
                        <>
                            Login
                              <LogIn className="w-5 h-5" />
                        </>
                    )}
                </button>
        
               </div>
                  </form>
        
                                {/* LOGIN */}
                                <div className="text-center mt-6">
                                    <Link
                                        href={route('register')}
                                        className="text-sm text-gray-500 hover:text-[#004dc9] transition underline"
                                    >
                                       Don't have an account? Register
                                    </Link>
                                </div>
        
                            </div>
                        </div>
                    </div>


      

         
{/* 
            <form onSubmit={submit}>
                <div>
                    <InputLabel htmlFor="email" value="Email" />

                    <TextInput
                        id="email"
                        type="email"
                        name="email"
                        value={data.email}
                        className="mt-1 block w-full"
                        autoComplete="username"
                        isFocused={true}
                        onChange={(e) => setData('email', e.target.value)}
                    />

                    <InputError message={errors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                    <InputLabel htmlFor="password" value="Password" />

                    <TextInput
                        id="password"
                        type="password"
                        name="password"
                        value={data.password}
                        className="mt-1 block w-full"
                        autoComplete="current-password"
                        onChange={(e) => setData('password', e.target.value)}
                    />

                    <InputError message={errors.password} className="mt-2" />
                </div>

                <div className="mt-4 block">
                    <label className="flex items-center">
                        <Checkbox
                            name="remember"
                            checked={data.remember}
                            onChange={(e) =>
                                setData('remember', e.target.checked)
                            }
                        />
                        <span className="ms-2 text-sm text-gray-600">
                            Remember me
                        </span>
                    </label>
                </div>

                <div className="mt-4 flex items-center justify-end">
                    {canResetPassword && (
                        <Link
                            href={route('password.request')}
                            className="rounded-md text-sm text-gray-600 underline hover:text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                        >
                            Forgot your password?
                        </Link>
                    )}

                    <PrimaryButton className="ms-4" disabled={processing}>
                        Log in
                    </PrimaryButton>
                </div>
            </form> */}
        </PageLayout>
    );
}


import { useState,useEffect } from "react";
import { usePage } from "@inertiajs/react";
import Swal from "sweetalert2";
import { Eye, EyeOff,LogIn,Loader2  } from "lucide-react";
import { Link, useForm } from '@inertiajs/react';


export default function LoginForm({ setTab, status, canResetPassword }) {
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
        preserveScroll: true,

        onSuccess: () => {
            setIsOpen(false);   
            reset();          

            Swal.fire({
                icon: "success",
                title: "Login Successful",
                timer: 2000,
                showConfirmButton: false,
            });
        },

        onError: () => {
            Swal.fire({
                icon: "error",
                title: "Login Failed",
                text: "Invalid email or password",
            });
        }
    });
};
    return (
        <>
         <form onSubmit={submit} >
            <input
                type="email"
                value={data.email}
                placeholder="Email Address"
                onChange={(e) => setData('email', e.target.value)}
                className="w-full border rounded-lg px-4 py-3 mb-4"
            />
                 {errors.email && (
                <p className="text-red-500 text-sm mb-3 -mt-3">
                    {errors.email}
                </p>
            )}

          <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={data.password}

                placeholder="••••••••"
                className="w-full border rounded-lg px-4 py-3 mb-4"
                onChange={(e) => setData('password', e.target.value)}
            />

                  {/* EYE ICON */}
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-4 text-gray-500 hover:text-gray-700"
                >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>

                     {errors.password && (
                    <p className="text-red-500 text-sm mb-3 -mt-3">
                        {errors.password}
                    </p>
                )}
          </div>

              {/* BUTTON */}
                    <button
                    className="w-full py-3 rounded-xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600
                    text-white font-semibold shadow-md hover:shadow-lg
                    hover:scale-[1.02] active:scale-95 transition-all duration-200
                    disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                    disabled={processing}
                >
                    {processing ? (
                        <>
                        <Loader2 className="w-5 h-5 animate-spin" />
                        Login...
                        </>
                    ) : (
                        <>
                            Login
                              <LogIn className="w-5 h-5" />
                        </>
                    )}
                </button>

              </form>

            <p className="text-center mt-6">
                Don't have an account?
                <button type="button"
                    onClick={() => setTab("register")}
                    className="ml-2 text-blue-600 font-semibold"
                >
                    Register
                </button>
            </p>
        </>
    );
}

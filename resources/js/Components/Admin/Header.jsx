import React from 'react'
import { Bell,User, Settings, LogOut, LayoutDashboard } from 'lucide-react';
import { router } from "@inertiajs/react";

import { usePage } from "@inertiajs/react";

const Header = () => {
    const { auth } = usePage().props;
  return (
    <>
        <header className="h-16 bg-white/80 backdrop-blur-xl border-b border-gray-100 shadow-sm flex items-center justify-between px-6">

    {/* Left Side (Page Title / Breadcrumb) */}
    <div className="flex items-center gap-2">
        <h1 className="text-lg font-semibold text-gray-700">
            Dashboard
        </h1>
    </div>

    {/* Right Side */}
    <div className="flex items-center gap-4">

        {/* Notification Bell */}
        <button className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 transition flex items-center justify-center">
    <Bell className="w-5 h-5 text-gray-700" />
</button>

{/* Profile Dropdown */}
<div className="relative group cursor-pointer">
  {/* Profile */}
            <div className="flex items-center gap-3 px-3 py-1.5 rounded-xl hover:bg-gray-100 transition">

                <img
                    src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
                        auth.user?.name || "Admin"
                    )}&background=3b82f6&color=fff`}
                    alt={auth.user?.name}
                    className="w-9 h-9 rounded-full object-cover"
                />

                <div className="hidden md:block leading-tight">
                    <p className="text-sm font-medium text-gray-700">
                        {auth.user?.name}
                    </p>

                    <p className="text-xs text-gray-500">
                        {auth.user?.email}
                    </p>
                </div>

            </div>

    {/* Dropdown */}
    <div className="absolute right-0 mt-2 w-52 bg-white border border-gray-100 rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">

        <ul className="py-2 text-sm text-gray-700">

        

            <li>
                <button className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 transition">
                    <User className="w-4 h-4" />
                    Profile
                </button>
            </li>

            <li>
                <button className="flex items-center gap-2 w-full px-4 py-2 hover:bg-gray-100 transition">
                    <Settings className="w-4 h-4" />
                    Settings
                </button>
            </li>

            <li className="border-t my-1"></li>

            <li>
                <button  onClick={() => router.post("/logout")} className="flex items-center gap-2 w-full px-4 py-2 hover:bg-red-50 text-red-600 transition">
                    <LogOut className="w-4 h-4" />
                    Logout
                </button>
            </li>

        </ul>

    </div>

</div>

    </div>

</header>
    </>
  )
}

export default Header

import PageLayout from "@/Components/PageLayout";
import { Link, usePage } from "@inertiajs/react";
import React, { useState } from 'react'
import {
    LayoutDashboard,
    ShoppingBag,
    User,
    CreditCard,
    Headphones,
    LogOut,
} from "lucide-react";

export default function CustomerLayout({ children, title }) {
    const { url }=usePage();
    const { auth }=usePage().props;
    const [imageError, setImageError] = useState(false);


    const menus=[
        {
            name: "Dashboard",
            href: "/dashboard",
            icon: LayoutDashboard,
        },
        {
            name: "My Orders",
            href: "/orders",
            icon: ShoppingBag,
        },
        {
            name: "Profile",
            href: "/profile",
            icon: User,
        },
        {
            name: "Billing",
            href: "/billing",
            icon: CreditCard,
        },

    ];

    return (
        <PageLayout title={title}>
            <div className="max-w-7xl mx-auto py-10 px-4">
                <div className="grid gap-6 lg:grid-cols-[280px_1fr]">

                    {/* Sidebar */}
                    <aside className="h-fit overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm">

                        {/* User Card */}
                        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white">
                            <div className="flex items-center gap-4">
                                <div className="h-14 w-14 rounded-full overflow-hidden border-2 border-white/30">
                                    {auth?.user?.profile_pic && !imageError ? (
                                        <img
                                            src={`/storage/${auth.user.profile_pic}`}
                                            alt={auth.user.name}
                                            className="h-full w-full object-cover"
                                            onError={() => setImageError(true)}
                                        />
                                    ):(
                                        <div className="flex h-full w-full items-center justify-center bg-white/20 text-xl font-bold text-white">
                                            {auth?.user?.name?.charAt(0).toUpperCase()}
                                        </div>
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-semibold">
                                        {auth?.user.name}
                                    </h3>
                                    <p className="text-sm text-white/80">
                                        {auth?.user.email}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Menu */}
                        <div className="p-4">
                            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
                                Navigation
                            </p>

                            <nav className="space-y-1">
                                {menus.map((item) => {
                                    const Icon=item.icon;
                                    const active=url===item.href;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-all ${active
                                                ? "bg-indigo-600 text-white shadow-md"
                                                :"text-gray-700 hover:bg-gray-100"
                                                }`}
                                        >
                                            <Icon size={20} />
                                            <span className="font-medium">
                                                {item.name}
                                            </span>
                                        </Link>
                                    );
                                })}
                            </nav>

                            {/* Logout */}
                            <div className="mt-6 border-t pt-4">
                                <Link
                                    href="/logout"
                                    method="post"
                                    as="button"
                                    className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-red-600 transition hover:bg-red-50"
                                >
                                    <LogOut size={20} />
                                    Logout
                                </Link>
                            </div>
                        </div>
                    </aside>

                    {/* Page Content */}
                    <div className="min-w-0">
                        {children}
                    </div>

                </div>
            </div>
        </PageLayout>
    );
}

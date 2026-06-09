import PageLayout from "@/Components/PageLayout";
import { Link, usePage } from "@inertiajs/react";
import {
    LayoutDashboard,
    ShoppingBag,
    User,
    CreditCard,
    Headphones,
    LogOut,
} from "lucide-react";

export default function CustomerLayout({ children, title }) {
    const { url } = usePage();

    const menus = [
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
        // {
        //     name: "Support",
        //     href: "/support",
        //     icon: Headphones,
        // },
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
                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 text-xl font-bold">
                                    R
                                </div>

                                <div>
                                    <h3 className="font-semibold">
                                        Ravi Kumar
                                    </h3>
                                    <p className="text-sm text-white/80">
                                        Customer Account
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
                                    const Icon = item.icon;
                                    const active = url === item.href;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className={`flex items-center gap-3 rounded-2xl px-4 py-3 transition-all ${
                                                active
                                                    ? "bg-indigo-600 text-white shadow-md"
                                                    : "text-gray-700 hover:bg-gray-100"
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
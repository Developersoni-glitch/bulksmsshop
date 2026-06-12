import React from 'react'
import { Link,usePage } from '@inertiajs/react';
import { Home, Settings,Package,UserRound, MessageSquare } from 'lucide-react';



const Sidebar = () => {
   const { url } = usePage();

const isActive = (path) => url.startsWith(path);

  return (
    <>
      <aside className="w-64 bg-white/90 backdrop-blur-xl shadow-xl border-r border-gray-100 hidden md:flex flex-col">

    {/* Logo */}
    <div className="h-16 flex items-center justify-center border-b bg-gradient-to-r from-blue-50 to-purple-50">

        <Link href="/">
            <img
            src="/assets/img/logo.png"
            alt="logo"
            className="h-10 object-contain"
        />
        </Link>

    </div>

    {/* Menu */}
   <nav className="flex-1 p-4 space-y-2">

            {/* Dashboard */}
            <Link
                href="/admin/dashboard"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                ${isActive("/admin/dashboard")
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`}
            >
                <Home className="w-5 h-5 group-hover:scale-110 transition" />
                Dashboard
            </Link>

            
            {/* customers */}
         
            <Link
               href="/admin/customers"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                ${isActive("/admin/customers")
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`}
            >
                <UserRound className="w-5 h-5 group-hover:scale-110 transition" />
                Customers
            </Link>

            {/* Orders */}
            <Link
                href="/admin/orders"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                ${isActive("/admin/orders")
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`}
            >
                <Package className="w-5 h-5 group-hover:scale-110 transition" />
                Orders
            </Link>


               {/* Contact Form */}
            <Link
                href="/admin/contact-form"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                ${isActive("/admin/contact-form")
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`}
            >
                <MessageSquare className="w-5 h-5 group-hover:scale-110 transition" />
                Contact Form
            </Link>

            {/* Settings */}
            <Link
                href="/admin/settings"
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                ${isActive("/admin/settings")
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`}
            >
                <Settings className="w-5 h-5 group-hover:scale-110 transition" />
                Settings
            </Link>

        </nav>



</aside>
    </>
  )
}

export default Sidebar

import { useState } from "react";
import { Link, usePage } from "@inertiajs/react";
import { Home, Briefcase, UserRound, Package, MessageSquare, Settings, ChevronDown, Globe, Mail, FolderOpen, FileText, Search, CreditCard,Award } from "lucide-react";


const Sidebar = ({ open, setOpen }) => {
    const { url } = usePage();
        const [serviceOpen, setServiceOpen] = useState(false);

    const isActive = (path) => url.startsWith(path);
    const [settingsOpen, setSettingsOpen] = useState(
        url.startsWith("/admin/settings")
    );

    const [blogOpen, setBlogOpen] = useState(
        url.startsWith("/admin/blog")
    );

    return (
        <aside
            className={`
        fixed md:static top-0 left-0
        w-64 bg-white z-50
        shadow-xl border-r flex flex-col
        h-screen
        ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
    `}
        >

            {/* Top Section */}
            <div className="relative h-16 flex items-center justify-center border-b bg-white">

                {/* Logo */}
                <Link href="/">
                    <img
                        src="/assets/img/logo.png"
                        className="h-9 object-contain"
                        alt="logo"
                    />
                </Link>

            </div>

            {/* Menu */}
            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">

                <Link
                    href="/admin/dashboard"
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive("/admin/dashboard")
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-blue-50"
                        }`}
                >
                    <Home className="w-5 h-5" />
                    Dashboard
                </Link>

                <Link
                    href="/admin/customers"
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive("/admin/customers")
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-blue-50"
                        }`}
                >
                    <UserRound className="w-5 h-5" />
                    Customers
                </Link>

                <Link
                    href="/admin/orders"
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive("/admin/orders")
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-blue-50"
                        }`}
                >
                    <Package className="w-5 h-5" />
                    Orders
                </Link>

                <Link
                    href="/admin/contact-form"
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive("/admin/contact-form")
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-blue-50"
                        }`}
                >
                    <MessageSquare className="w-5 h-5" />
                    Contact
                </Link>

                      {/* <Link
                    href="#"
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive("#")
                        ? "bg-blue-50 text-blue-600"
                        : "text-gray-700 hover:bg-blue-50"
                        }`}
                >
                    <Briefcase className="w-5 h-5" />
                    Services
                </Link> */}

                 {/* Services Dropdown */}
            {/* <button
                onClick={() => setServiceOpen(!serviceOpen)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-gray-700 hover:bg-blue-50"
            >
                <div className="flex items-center gap-3">
                    <Briefcase className="w-5 h-5" />
                    <span>Services</span>
                </div>

                <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                        serviceOpen ? "rotate-180" : ""
                    }`}
                />
            </button> */}

            {/* Dropdown Items */}
            {/* {serviceOpen && (
                <div className="ml-8 mt-1 space-y-1">
                    <Link
                        href="#"
                        className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                    >
                        All Services
                    </Link>

                    <Link
                        href="#"
                        className="block px-4 py-2 rounded-lg text-gray-600 hover:bg-blue-50 hover:text-blue-600"
                    >
                        Add Service
                    </Link>
                </div>
            )} */}


                <Link
                    href="/admin/certificate"
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl ${isActive("/admin/certificate")
                            ? "bg-blue-50 text-blue-600"
                            : "text-gray-700 hover:bg-blue-50"
                        }`}
                >
                    <Award className="w-5 h-5" />
                    Certification
                </Link>


                {/* Blog Dropdown */}
                <div>
                    <button
                        onClick={() => setBlogOpen(!blogOpen)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition
                              ${isActive("/admin/blog")
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-700 hover:bg-blue-50"
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <FileText className="w-5 h-5" />
                            <span>Blogs</span>
                        </div>

                        <ChevronDown
                            className={`w-4 h-4 transition-transform ${blogOpen ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                    {blogOpen && (
                        <div className="ml-6 mt-2 space-y-1 border-l-2 border-gray-200 pl-4">

                            {/* Blog Category */}
                            <Link
                                href="/admin/blog/categories"
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm
                                   ${isActive("/admin/blog/categories")
                                        ? "bg-blue-50 text-blue-600"
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                <FolderOpen className="w-4 h-4" />
                                Blog Category
                            </Link>

                            {/* Blog Listing */}
                            <Link
                                href="/admin/blogs"
                                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm
                                    ${isActive("/admin/blogs")
                                        ? "bg-blue-50 text-blue-600"
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                <FileText className="w-4 h-4" />
                                Blog Listing
                            </Link>

                        </div>
                    )}
                </div>
                <div>
                    <button
                        onClick={() => setSettingsOpen(!settingsOpen)}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all
                           ${url.startsWith("/admin/settings")
                                ? "bg-blue-50 text-blue-600"
                                : "text-gray-700 hover:bg-blue-50"
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <Settings className="w-5 h-5" />
                            <span>Settings</span>
                        </div>

                        <ChevronDown
                            className={`w-4 h-4 transition-transform duration-300 ${settingsOpen ? "rotate-180" : ""
                                }`}
                        />
                    </button>

                    <div
                        className={`overflow-hidden transition-all duration-300 ${settingsOpen ? "max-h-40 mt-2" : "max-h-0"
                            }`}
                    >
                        <div className="ml-6 space-y-1">

                            <Link
                                href="/admin/settings/website"
                                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm
                ${isActive("/admin/settings/website")
                                        ? "bg-blue-100 text-blue-600"
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                <Globe className="w-4 h-4" />
                                Website Settings
                            </Link>

                            <Link
                                href="/admin/settings/smtp"
                                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm
                                     ${isActive("/admin/settings/smtp")
                                        ? "bg-blue-100 text-blue-600"
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                <Mail className="w-4 h-4" />
                                SMTP Settings
                            </Link>


                            <Link
                                href="/admin/settings/payment"
                                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm
                                     ${isActive("/admin/settings/payment")
                                        ? "bg-blue-100 text-blue-600"
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                <CreditCard className="w-4 h-4" />
                                Payment Settings
                            </Link>



                            <Link
                                href="/admin/settings/seo"
                                className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm
                                  ${isActive("/admin/settings/seo")
                                        ? "bg-blue-100 text-blue-600"
                                        : "text-gray-600 hover:bg-gray-100"
                                    }`}
                            >
                                <Search className="w-4 h-4" />
                                SEO Settings
                            </Link>


                        </div>
                    </div>
                </div>

            </nav>

        </aside>
    );
};

export default Sidebar;

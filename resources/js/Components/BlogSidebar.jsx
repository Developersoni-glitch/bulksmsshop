import React, { useState } from "react";
import { Link,router } from "@inertiajs/react";
import blogs from "@/Data/blogs";

import {

    Search,
    Folder,
    Clock,

} from "lucide-react";

    // const categories = [
    //     "Bulk SMS",
    //     "Transactional SMS",
    //     "Promotional SMS",
    //     "WhatsApp API",
    //     "Voice SMS",
    //     "SMS Marketing",
    //     "API Integration"
    // ];

export default function BlogSidebar({ search, setSearch,blogs = [] }) {


    const [detailSearch, setDetailSearch] = useState("");

    const isBlogPage = typeof setSearch === "function";

    return (
        <>
         <div className="lg:col-span-4 space-y-6">

                            {/* Search */}
                            <div className="bg-white rounded-3xl p-6 shadow-lg">

                                <h3 className="text-xl font-bold mb-5">
                                    Search Blog
                                </h3>

                                <div className="relative">

                                    <Search
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                    />

                              <input
                            type="text"
                            placeholder="Search blogs..."
                            value={isBlogPage ? search : detailSearch}
                            onChange={(e) => {

                                if (isBlogPage) {
                                    setSearch(e.target.value);
                                } else {
                                    setDetailSearch(e.target.value);
                                }

                            }}
                            onKeyDown={(e) => {

                                if (!isBlogPage && e.key === "Enter") {
                                    router.visit(
                                        `/blog?search=${encodeURIComponent(detailSearch)}`
                                    );
                                }

                            }}
                            className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        />

                                </div>

                            </div>

                            {/* Categories */}
                            {/* <div className="bg-white rounded-3xl p-6 shadow-lg">

                                <h3 className="text-xl font-black mb-5">
                                    Categories
                                </h3>

                                <div className="space-y-3">

                                    {categories.map((category, index) => (

                                        <Link
                                            key={index}
                                            href="#"
                                            className="flex items-center justify-between border-b border-gray-100 pb-3 hover:text-blue-600 transition"
                                        >
                                            <span className="flex items-center gap-2">
                                                <Folder size={16} />
                                                {category}
                                            </span>
                                        </Link>

                                    ))}

                                </div>

                            </div> */}

                            {/* Recent Posts */}
                            <div className="bg-white rounded-3xl p-6 shadow-lg">

                                <h3 className="text-xl font-bold  mb-5">
                                    Recent Posts
                                </h3>

                                <div className="space-y-4">

                                    {blogs.slice(0, 4).map((blog, index) => (

                                        <Link
                                            key={index}
                                            href={`/blog/${blog.slug}`}
                                            className="block group"
                                        >
                                            <div className="flex gap-4">

                                                <img
                                                    src={blog.image}
                                                    className="w-20 h-20 rounded-xl object-cover"
                                                />

                                                <div>

                                                    <h4 className="font-bold text-gray-800 group-hover:text-blue-600 transition">
                                                        {blog.title}
                                                    </h4>

                                                    <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
                                                        <Clock size={14} />
                                                        {blog.date}
                                                    </div>

                                                </div>

                                            </div>

                                        </Link>

                                    ))}

                                </div>

                            </div>



                        </div>
        </>
    );
}

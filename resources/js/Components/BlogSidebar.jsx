import React, { useState } from "react";
import { Link, router } from "@inertiajs/react";
import { Search, Clock } from "lucide-react";

export default function BlogSidebar({ search, setSearch, blogs = {} }) {

   

    const [detailSearch, setDetailSearch] = useState("");

    const isBlogPage = typeof setSearch === "function";

    //  SAFE ARRAY (IMPORTANT FIX)
    const blogList = Array.isArray(blogs)
    ? blogs
    : blogs?.data || [];

    //  RECENT POSTS
  const recentBlogs = [...blogList]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 4);

      

    return (
        <div className="lg:col-span-4 space-y-6">

            {/* SEARCH */}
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

            {/* RECENT POSTS */}
            
            <div className="bg-white rounded-3xl p-6 shadow-lg">

                <h3 className="text-xl font-bold mb-5">
                    Recent Posts
                </h3>

                <div className="space-y-4">

                    {recentBlogs.length > 0 ? (
                        recentBlogs.map((blog) => (
                            <Link
                                key={blog.id}
                                href={`/blog/${blog.slug}`}
                                className="block group"
                            >
                                <div className="flex gap-4">

                                    {/* IMAGE SAFE */}
                                    <img
                                        src={
                                            blog.image
                                                ? `/storage/${blog.image}`
                                                : "/images/no-image.png"
                                        }
                                        className="w-20 h-20 rounded-xl object-cover"
                                    />

                                    <div>

                                        <h4 className="font-bold text-gray-800 group-hover:text-blue-600 transition line-clamp-2">
                                            {blog.title}
                                        </h4>

                                        <div className="flex items-center gap-1 text-sm text-gray-500 mt-2">
                                            <Clock size={14} />
                                            {new Date(blog.created_at).toLocaleDateString("en-IN")}
                                        </div>

                                    </div>

                                </div>
                            </Link>
                        ))
                    ) : (
                        <p className="text-gray-500 text-sm">
                            No recent posts found
                        </p>
                    )}

                </div>
            </div>

        </div>
    );
}
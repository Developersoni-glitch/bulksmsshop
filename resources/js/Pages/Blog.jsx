import React, { useState, useMemo } from "react";
import { Link, usePage, router } from "@inertiajs/react";
import PageLayout from "@/Components/PageLayout";
import BlogSidebar from '@/Components/BlogSidebar';
// import blogs from "@/Data/blogs";

import {
    Calendar,
    User,
    ArrowRight,

} from "lucide-react";

export default function Blog({ initialSearch = "", blogs = [] }) {
    const [search, setSearch] = useState(initialSearch);
    const truncateText = (text, maxLength) => {
        return text.length > maxLength
            ? text.substring(0, maxLength) + "..."
            : text;
    };

    const filteredBlogs = useMemo(() => {
        const blogList = blogs?.data || [];

        return blogList.filter((blog) =>
            (blog.title || "").toLowerCase().includes(search.toLowerCase()) ||
            (blog.category?.name || "").toLowerCase().includes(search.toLowerCase()) ||
            (blog.description || "").toLowerCase().includes(search.toLowerCase())
        );
    }, [blogs, search]);


    return (
        <PageLayout>

            {/* Hero */}
            <section className="pt-20 bg-gradient-to-br from-cyan-50 via-white to-blue-50">

                <div className="max-w-7xl mx-auto px-4 text-center">

                    <span className="inline-flex items-center px-4 py-2 rounded-full bg-cyan-100 text-cyan-700 font-semibold text-sm mb-5">
                        Latest Articles
                    </span>

                    <h1 className="text-5xl lg:text-7xl font-black text-gray-900">
                        Our <span className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent pb-2">
                            Blog
                        </span>
                    </h1>

                    <p className="max-w-3xl mx-auto mt-6 text-lg text-gray-600">
                        Explore industry insights, SMS marketing strategies,
                        WhatsApp API updates and communication trends.
                    </p>

                </div>

            </section>

            {/* Blog Section */}
            <section className="py-20 bg-gray-50">

                <div className="max-w-7xl mx-auto px-4">

                    <div className="grid lg:grid-cols-12 gap-8">

                        {/* Blog Grid */}
                        <div className="lg:col-span-8">

                            <div className="grid md:grid-cols-2 gap-8">

                                {filteredBlogs.length > 0 ? (

                                    filteredBlogs.map((blog) => (

                                        <div
                                            key={blog.id}
                                            className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-gray-100 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(59,130,246,0.15)] transition-all duration-500"
                                        >

                                            <div className="overflow-hidden">

                                                <img
                                                    src={
                                                        blog.image
                                                            ? `/storage/${blog.image}`
                                                            : "/images/no-image.png"
                                                    }
                                                    alt={blog.title}
                                                    className="w-full h-64 object-cover transition duration-700 group-hover:scale-110"
                                                />
                                            </div>

                                            <div className="p-6">

                                                <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">

                                                    <span className="flex items-center gap-1">
                                                        <Calendar size={15} />
                                                        {new Date(blog.created_at).toLocaleDateString("en-IN", {
                                                            day: "numeric",
                                                            month: "long",
                                                            year: "numeric",
                                                        })}
                                                    </span>

                                                    <span className="flex items-center gap-1">
                                                        <User size={15} />
                                                        Admin
                                                    </span>

                                                </div>

                                                <span className="inline-block px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs font-bold mb-4">
                                                    {blog.category?.name}
                                                </span>

                                                <Link
                                                    href={`/blog/${blog.slug}`}
                                                    className="block text-xl font-bold text-gray-900 leading-snug line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors duration-300"
                                                >
                                                    {truncateText(blog.title, 50)}
                                                </Link>


                                                {/* Description */}
                                                {blog.description && (
                                                    <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-5 text-justify hyphens-auto">
                                                        {truncateText(
                                                            blog.description.replace(/<[^>]+>/g, ""),
                                                            80
                                                        )}
                                                    </p>
                                                )}


                                                <Link
                                                    href={`/blog/${blog.slug}`}
                                                    className="inline-flex items-center gap-2 text-blue-600 font-bold"
                                                >
                                                    Read More
                                                    <ArrowRight size={18} />
                                                </Link>

                                            </div>

                                        </div>

                                    ))

                                ) : (

                                    <div className="md:col-span-2">
                                        <div className="bg-white rounded-3xl p-12 text-center shadow-lg">
                                            <h3 className="text-2xl font-bold text-gray-800 mb-2">
                                                No Blogs Found
                                            </h3>

                                            <p className="text-gray-500">
                                                No blog matches your search. Try another keyword.
                                            </p>
                                        </div>
                                    </div>

                                )}

                            </div>


                            {/*  PAGINATION HERE */}
                            <div className="flex gap-2 mt-20 justify-center">
                                {blogs?.meta?.last_page > 1 && (
                                    <div className="flex gap-2 mt-10 justify-center">
                                        {blogs.links.map((link, index) => (
                                            <button
                                                key={index}
                                                disabled={!link.url}
                                                onClick={() => link.url && router.visit(link.url)}
                                                dangerouslySetInnerHTML={{ __html: link.label }}
                                                className={`px-3 py-1 border rounded ${link.active ? "bg-blue-500 text-white" : "bg-white"
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>

                        </div>




                        {/* Sidebar */}
                        <BlogSidebar
                            search={search}
                            setSearch={setSearch}
                            blogs={blogs}
                        />

                    </div>

                </div>

            </section>

        </PageLayout>
    );
}

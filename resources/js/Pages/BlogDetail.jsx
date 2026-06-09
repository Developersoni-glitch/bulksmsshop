import React from "react";
import blogs from "@/Data/blogs";
import PageLayout from "@/Components/PageLayout";
import BlogSidebar from '@/Components/BlogSidebar';
import { CalendarHeartIcon, User } from "lucide-react";

export default function BlogDetail({ slug }) {

    const blog = blogs.find((b) => b.slug === slug);

    if (!blog) {
        return (
            <PageLayout title="Blog Not Found">
                <div className="text-center py-20">
                    <h2 className="text-2xl font-semibold text-gray-700">
                        Blog not found
                    </h2>
                </div>
            </PageLayout>
        );
    }

    return (
        <PageLayout title={blog.title}>
            <div className="max-w-7xl mx-auto px-4 py-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* MAIN CONTENT */}
                    <div className="lg:col-span-8">

                        {/* Category */}
                        <span className="inline-block bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full mb-4">
                            {blog.category}
                        </span>

                        {/* Title */}
                        <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-3">
                            {blog.title}
                        </h1>

                        {/* Meta */}
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                            <span className="inline-flex gap-2 items-center"><CalendarHeartIcon size={19}/> {blog.date}</span>
                            <span className="inline-flex gap-2 items-center"><User size={19}/> Admin</span>
                        </div>

                        {/* Image */}
                        {blog.image && (
                            <img
                                src={blog.image}
                                alt={blog.title}
                                className="w-full h-[420px] object-cover rounded-2xl shadow mb-8"
                            />
                        )}

                        {/* Description */}
                        <div className="bg-gray-50 border-l-4 border-blue-500 p-4 rounded mb-8 text-gray-700">
                            {blog.description}
                        </div>

                        {/* Content */}
                        <div
                            className="prose prose-lg max-w-none text-gray-700"
                            dangerouslySetInnerHTML={{ __html: blog.content }}
                        />
                    </div>

                    {/* SIDEBAR */}
                     <BlogSidebar/>
                </div>
            </div>
        </PageLayout>
    );
}

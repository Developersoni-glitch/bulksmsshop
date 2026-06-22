import React from "react";
import PageLayout from "@/Components/PageLayout";
import BlogSidebar from "@/Components/BlogSidebar";
import { CalendarHeartIcon, User } from "lucide-react";

export default function BlogDetail({ blog, recentBlogs }) {
    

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
        <PageLayout title={blog.meta_title} description={blog.meta_description}>
            <div className="max-w-7xl mx-auto px-4 py-10">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* MAIN CONTENT */}
                    <div className="lg:col-span-8">

                        <span className="inline-block bg-blue-100 text-blue-700 text-xs px-3 py-1 rounded-full mb-4">
                            {blog.category?.name}
                        </span>

                        <h1 className="text-4xl font-bold text-gray-900 leading-tight mb-3">
                            {blog.title}
                        </h1>

                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">

                            <span className="inline-flex gap-2 items-center">
                                <CalendarHeartIcon size={19} />
                                {new Date(blog.created_at).toLocaleDateString("en-IN", {
                                    day: "numeric",
                                    month: "long",
                                    year: "numeric",
                                })}
                            </span>

                            <span className="inline-flex gap-2 items-center">
                                <User size={19} />
                                Admin
                            </span>

                        </div>

                        {blog.image && (
                            <img
                                src={`/storage/${blog.image}`}
                                alt={blog.title}
                                className="w-full h-[420px] object-cover rounded-2xl shadow mb-8"
                            />
                        )}

                        <div
                            className="prose prose-lg max-w-none text-gray-700"
                            dangerouslySetInnerHTML={{
                                __html: blog.description,
                            }}
                        />

                    </div>

                    {/* SIDEBAR */}
                    <BlogSidebar blogs={recentBlogs} />

                </div>

            </div>
        </PageLayout>
    );
}
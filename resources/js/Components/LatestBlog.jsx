import React from "react";
import { Link } from "@inertiajs/react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
// import blogs from "@/Data/blogs";


import "swiper/css";
import "swiper/css/pagination";

import { ArrowRight, Calendar, User } from "lucide-react";

export default function LatestBlog({ blogs = [] }) {

    const latestBlogs = blogs.slice(0, 5);

    const truncateText = (text, maxLength) => {
        return text.length > maxLength
            ? text.substring(0, maxLength) + "..."
            : text;
    };

    return (
        <section className="py-16 bg-gray-50 overflow-hidden">

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="text-center mb-16">

                    <span className="inline-flex items-center px-4  rounded-full bg-cyan-100 text-cyan-700 font-semibold text-sm mb-4">
                        Latest Articles
                    </span>

                    <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
                        Latest From Our Blog Section
                    </h2>

                </div>

                <Swiper
                    modules={[Autoplay, Pagination]}
                    spaceBetween={30}
                    slidesPerView={1}
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    breakpoints={{
                        768: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 3,
                        },
                    }}
                    className="blog-swiper"
                    style={{ paddingBottom: "55px" }}
                >

                    {latestBlogs.map((blog, index) => (
                        <SwiperSlide key={index} className="h-auto">

                            <div className="group h-full flex flex-col bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-[0_20px_60px_rgba(59,130,246,0.18)] hover:-translate-y-2 transition-all duration-500">

                                {/* Image */}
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

                                {/* Content */}
                                <div className="p-7 flex flex-col flex-1">

                                    {/* Meta */}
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

                                    {/* Category */}
                                    <span className="inline-block w-fit px-3 py-1 rounded-full bg-cyan-50 text-cyan-700 text-xs font-bold mb-4">
                                        {blog.category?.name}
                                    </span>

                                    {/* Title */}
                                    <Link href={`/blog/${blog.slug}`} className="text-xl font-bold text-gray-900 leading-snug line-clamp-2  mb-2 group-hover:text-blue-600 transition-colors duration-300">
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

                                    {/* Read More */}
                                    <Link
                                        href={`/blog/${blog.slug}`}
                                        className="inline-flex items-center gap-2 font-bold text-blue-600 mt-auto group-hover:gap-3 transition-all duration-300"
                                    >
                                        Read More
                                        <ArrowRight size={18} />
                                    </Link>
                                </div>

                            </div>

                        </SwiperSlide>
                    ))}

                </Swiper>

            </div>

        </section>
    );
}

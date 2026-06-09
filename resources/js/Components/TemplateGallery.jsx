import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";

export default function TemplateGallery({ onTemplateSelect }) {
    const templateSwiperRef = useRef(null);

    const templates = [
        {
            id: 1,
            title: "Black Friday Sale",
            preview: "50% OFF - Limited Time",
            type: "Promo",
            img: "https://images.unsplash.com/photo-1540553016722-983e7fd0cde7?w=600&h=400&fit=crop&crop=center",
            gradient: "from-orange-500 to-red-500",
            subject: "🔥 Black Friday: 50% OFF Everything!",
            content: `<div style="font-family: sans-serif; max-width:600px; margin:auto;">
                <h2 style="color:#ff6b6b;">🔥 Black Friday Deals!</h2>
                <p>50% OFF sitewide. Limited time only!</p>
                <a href="#" style="background:#ff6b6b;color:#fff;padding:10px 20px;border-radius:8px;text-decoration:none;">SHOP NOW</a>
            </div>`
        },
        {
            id: 2,
            title: "Welcome Series",
            preview: "Thanks for joining!",
            type: "Onboarding",
            img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop&crop=center",
            gradient: "from-emerald-500 to-teal-500",
            subject: "Welcome 🎉",
            content: `<h2>Welcome to GTech!</h2>`
        },
        {
            id: 3,
            title: "Weekly Newsletter",
            preview: "Latest updates & tips",
            type: "Newsletter",
            img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&crop=center",
            gradient: "from-blue-500 to-indigo-500",
            subject: "Weekly Insights",
            content: `<h2>Your Weekly Update</h2>`
        },
        {
            id: 4,
            title: "Product Launch",
            preview: "Meet our new feature",
            type: "Announcement",
            img: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop&crop=center",
            gradient: "from-purple-500 to-pink-500",
            subject: "New Feature 🚀",
            content: `<h2>New Feature Launch</h2>`
        },
        {
            id: 5,
            title: "Abandoned Cart",
            preview: "Don't miss out!",
            type: "Ecommerce",
            img: "https://images.unsplash.com/photo-1542428684-13f696a089e3?w=600&h=400&fit=crop&crop=center",
            gradient: "from-rose-500 to-pink-500",
            subject: "Complete Purchase 🛒",
            content: `<h2>Complete Your Order</h2>`
        },
    ];

    return (
        <section className="py-20 bg-gradient-to-r from-indigo-50 via-white to-purple-50">
            <div className="max-w-7xl mx-auto px-4">

                {/* Heading */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4">
                        500+ Pro Templates
                    </h2>
                    <p className="text-lg text-gray-600">
                        Ready-to-use responsive templates
                    </p>
                </div>

                {/* Swiper */}
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={20}
                    slidesPerView={1}
                    loop
                    autoplay={{ delay: 2500 }}
                    onSwiper={(swiper) => (templateSwiperRef.current = swiper)}
                    breakpoints={{
                        640: { slidesPerView: 1.2 },
                        768: { slidesPerView: 1.5 },
                        1024: { slidesPerView: 2.2 },
                    }}
                >
                    {templates.map((template) => (
                        <SwiperSlide key={template.id}>
                            <motion.div
                                whileHover={{ y: -8 }}
                                className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer"
                            >
                                {/* Image */}
                                <div className="h-56 overflow-hidden">
                                    <img
                                        src={template.img}
                                        alt={template.title}
                                        className="w-full h-full object-cover hover:scale-110 transition duration-500"
                                    />
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <span className={`text-xs px-2 py-1 rounded bg-gradient-to-r ${template.gradient} text-white`}>
                                        {template.type}
                                    </span>

                                    <h3 className="text-lg font-bold mt-2">
                                        {template.title}
                                    </h3>

                                    <p className="text-gray-500 text-sm mb-3">
                                        {template.preview}
                                    </p>

                                    <button
                                        onClick={() => onTemplateSelect?.(template)}
                                        className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg"
                                    >
                                        Import Template
                                    </button>
                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* Navigation Buttons */}
                <div className="flex justify-center gap-4 mt-10">
                    <button
                        onClick={() => templateSwiperRef.current?.slidePrev()}
                        className="px-4 py-2 bg-white shadow rounded"
                    >
                        Prev
                    </button>
                    <button
                        onClick={() => templateSwiperRef.current?.slideNext()}
                        className="px-4 py-2 bg-white shadow rounded"
                    >
                        Next
                    </button>
                </div>

            </div>
        </section>
    );
}
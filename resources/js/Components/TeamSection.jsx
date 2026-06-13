import React from "react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

export default function TeamsSection() {

    const teams = [
        {
            title: "E-commerce & Retail",
            desc: "Send instant order updates, promotional offers, and customer notifications that improve shopping experiences",
            img: "assets/img/cate/E-Commerce and retail.jpg",
            btnName: "Learn More"
        },
        {
            title: "EdTech",
            desc: "Keep students, parents, and staff informed with quick alerts, announcements, OTP verification, and important communication updates.",
            img: "assets/img/cate/Edtech.jpg",
            btnName: "Explore More"
        },
        {
            title: "Healthcare",
            desc: "Deliver appointment reminders, patient notifications, reports, and emergency alerts with secure and reliable messaging services.",
            img: "assets/img/cate/Health care.jpg",
            btnName: "Discover Solutions"
        },
        {
            title: "BFSI",
            desc: "Deliver secure and instant communication solutions for Banking, Financial Services & Insurance sector. Enable OTPs, transaction alerts",
            img: "assets/img/cate/BFSI.jpg",
            btnName: "Get Started"
        },

        {
            title: "Logistics",
            desc: "Deliver secure and instant communication solutions for Banking, Financial Services & Insurance sector. Enable OTPs, transaction alerts",
            img: "assets/img/cate/Logistics.jpg",
            btnName: "Get Started"
        },



        {
            title: "Gaming",
            desc: "Deliver secure and instant communication solutions for Banking, Financial Services & Insurance sector. Enable OTPs, transaction alerts",
            img: "assets/img/cate/Gaming.jpg",
            btnName: "Get Started"
        },

        //   {
        //     title: "Logistics",
        //     desc: "Build stronger customer relationships through automated conversations, personalized messaging, and real-time communication support.",
        //     img: "assets/img/cate/customer engagement.jpg",
        //     btnName: "Get Started"
        // },
        //    {
        //     title: "Government",
        //     desc: "Build stronger customer relationships through automated conversations, personalized messaging, and real-time communication support.",
        //     img: "assets/img/cate/customer engagement.jpg",
        //     btnName: "Get Started"
        // },
        //   {
        //     title: "Gaming",
        //     desc: "Build stronger customer relationships through automated conversations, personalized messaging, and real-time communication support.",
        //     img: "assets/img/cate/customer engagement.jpg",
        //     btnName: "Get Started"
        // }
    ];

    return (
        <section className="relative py-28 overflow-hidden ">

            {/* 🌊 TOP WAVE (VISIBLE + COLOR FIXED) */}
            <motion.div
                animate={{ x: [0, 60, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute top-0 left-0 w-full pointer-events-none"
            >
                <svg viewBox="0 0 1440 320" className="w-full h-[160px]">
                    <path
                        fill="#3b82f6"
                        fillOpacity="0.35"
                        d="M0,128L60,154.7C120,181,240,235,360,240C480,245,600,203,720,170.7C840,139,960,117,1080,122.7C1200,128,1320,160,1380,176L1440,192L1440,0L0,0Z"
                    />
                </svg>
            </motion.div>

            {/* CONTENT */}
            <div className="relative max-w-7xl mx-auto px-4 z-10">

                {/* HEADER */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                        Trusted Communication Solutions for Every Industry
                    </h2>
                    <p className="text-gray-700 mt-4 max-w-2xl mx-auto">
                        Empowering businesses with scalable messaging technology designed to improve customer engagement, automate communication, and drive business growth.
                    </p>
                </div>

                {/* CARDS */}
                <Swiper
                    modules={[Autoplay]}
                    spaceBetween={30}
                    slidesPerView={1}
                    loop={true}
                    autoplay={{
                        delay: 2500,
                        disableOnInteraction: false,
                        pauseOnMouseEnter: true,
                    }}
                    breakpoints={{
                        640: {
                            slidesPerView: 2,
                        },
                        1024: {
                            slidesPerView: 4,
                        },
                    }}
                >
                    {teams.map((item, i) => (
                        <SwiperSlide key={i}>
                            <motion.div
                                whileHover={{ y: -10 }}
                                className="my-8 group bg-white/90 backdrop-blur-xl border border-white/40 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition h-full"
                            >
                                {/* IMAGE */}
                                <div className="h-44 overflow-hidden">
                                    <img
                                        src={item.img}
                                        alt={item.title}
                                        className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                    />
                                </div>

                                {/* TEXT */}
                                <div className="p-5 flex flex-col justify-between min-h-[200px]">
                                    <div>
                                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition">
                                            {item.title}
                                        </h3>

                                        <p className="text-sm text-gray-700 mt-3">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* BOTTOM WAVE (DIFFERENT COLOR SO IT IS VISIBLE) */}
            <motion.div
                animate={{ x: [0, -80, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="absolute bottom-0 left-0 w-full pointer-events-none"
            >
                <svg viewBox="0 0 1440 320" className="w-full h-[160px]">
                    <path
                        fill="#1d4ed8"
                        fillOpacity="0.25"
                        d="M0,224L80,208C160,192,320,160,480,165.3C640,171,800,213,960,218.7C1120,224,1280,192,1360,176L1440,160L1440,320L0,320Z"
                    />
                </svg>
            </motion.div>

        </section>
    );
}

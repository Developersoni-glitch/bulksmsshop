import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Star, Quote } from "lucide-react";

import "swiper/css";

export default function Testimonials() {
    const swiperRef=useRef(null);
    const [activeIndex, setActiveIndex]=useState(0);

    const reviews=[
        {
            name: "Mr. Rajul Awasthi",
            // role: "Corporate Client",
            text: "We are currently using miss call service, virtual numbers from bulk sms shop, i would appreciate the service &amp; the support they are providing on time as well as off time",
            img: "assets/img/avatar.png"
        },
        {
            name: "Mr. Hari Shankar.",
            // role: "CEO",
            text: "Thanks to the great sms service which I should say is much better than our old service provider. The response time is excellent, the flexibility they have in their service is remarkably excellent....",
            img: "assets/img/avatar.png"
        },
        {
            name: "Mr. Jatin Podar",
            // role: "Director",
            text: "Really appreciating the team spirit of bulk sms shop team, especially my account manager who is helping us to enhance our brand’s image, even we are occasionally doing different affiliate activities suggested by these people. Its being more than 5 years associated with these people, we are satisfied with the services",
            img: "assets/img/avatar.png"
        },
        {
            name: "B.Budhiraja",
            // role: "Manager",
            text: "The service delivery has been awesome &amp; has yielded us good results. We have used this service for marketing campaigns and even tracked using responses, yes we achieved impressive results.",
            img: "assets/img/avatar.png"
        },
        {
            name: " Mr. Chetan Kumar",
            // role: "Manager",
            text: "The service delivery has been awesome &amp; has yielded us good results. We have used this service for marketing campaigns and even tracked using responses, yes we achieved impressive results.",
            img: "assets/img/client-avatar2.jpg"
        },

        {
            name: " Mr. Chetan Kumar",
            // role: "Manager",
            text: "Many thanks to the my account manager who is managing our organisation’s affiliate sms campaigns for different locations, we are happily enjoying the responses as never we are disappointed with the calls. Thanks once again and best of luck bulk sms shop team",
            img: "assets/img/avatar.png"
        },

    ];

    return (
        <section className="relative py-24 overflow-hidden bg-white">

            {/* TOP BLUR BLEND (MAIN FIX) */}
            {/* <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white via-white/ to-transparent backdrop-blur-2xl" /> */}

            {/* BACKGROUND GRADIENT BASE */}
            {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#eef2ff,transparent_55%)]" /> */}

            {/* BIG FLOATING BLURS */}
            {/* <div className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-blue-200/30 blur-3xl rounded-full animate-pulse" />
            <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-purple-200/30 blur-3xl rounded-full animate-pulse" /> */}

            {/* BOTTOM SMOOTH WAVE BLEND */}
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
                <svg
                    viewBox="0 0 1440 320"
                    className="w-full h-40"
                    preserveAspectRatio="none"
                >
                    <path
                        fill="#ffffff"
                        fillOpacity="1"
                        d="M0,192L80,176C160,160,320,128,480,133.3C640,139,800,181,960,186.7C1120,192,1280,160,1360,144L1440,128L1440,320L0,320Z"
                    />
                </svg>
            </div>

            {/* CONTENT */}
            <div className="relative z-10">

                {/* HEADER */}
                <div className="text-center mb-16 px-4">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Real Stories, Real Results
                    </h2>
                    <p className="text-gray-500 text-lg">
                        Trusted by thousands of happy customers
                    </p>
                </div>

                {/* SLIDER */}
                <div className="max-w-7xl mx-auto">

                    <Swiper
                        modules={[Autoplay]}
                        centeredSlides={true}
                        slidesPerView={1.2}
                        spaceBetween={30}
                        loop={true}
                        autoplay={{ delay: 2500 }}
                        onSwiper={(swiper) => (swiperRef.current=swiper)}
                        onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
                        breakpoints={{
                            640: { slidesPerView: 1.5 },
                            768: { slidesPerView: 2.2 },
                            1024: { slidesPerView: 3 }
                        }}
                    >

                        {reviews.map((item, index) => {
                            const isActive=index===activeIndex;

                            return (
                                <SwiperSlide key={index}>

                                    <div className={`transition-all duration-500 ${isActive
                                        ? "scale-100 opacity-100"
                                        :"scale-90 opacity-40 blur-[2px]"
                                        }`}>

                                        {/* CARD */}
                                        <div className="relative bg-white rounded-3xl shadow-xl p-8 text-center border border-gray-100 hover:shadow-2xl transition">

                                            <Quote className="absolute top-6 right-6 text-blue-100 w-10 h-10" />

                                            <img
                                                src={item.img}
                                                className="w-20 h-20 rounded-full mx-auto mb-5 border-4 border-blue-500 shadow"
                                            />

                                            {/* <div className="flex justify-center gap-1 mb-4 text-yellow-400">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={18} fill="currentColor" />
                                                ))}
                                            </div> */}

                                            <p className="text-gray-600 leading-relaxed mb-6 text-sm md:text-base">
                                                "{item.text}"
                                            </p>

                                            <h4 className="text-lg font-semibold text-gray-900">
                                                {item.name}
                                            </h4>

                                            {/* <p className="text-blue-600 text-sm">
                                                {item.role}
                                            </p> */}

                                        </div>



                                    </div>

                                </SwiperSlide>
                            );
                        })}

                    </Swiper>

                    <div className="flex justify-center mt-12">
                        <a
                            href="https://www.google.com/search?q=bulk+sms+shop"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative overflow-hidden rounded-full border border-blue-500 px-8 py-3 font-medium text-blue-600 transition-all duration-500 hover:text-white hover:shadow-[0_0_25px_rgba(59,130,246,0.6)]"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                See All Reviews
                                <span className="transition-transform duration-300 group-hover:translate-x-1">
                                    →
                                </span>
                            </span>

                            <span className="absolute inset-0 -z-0 scale-x-0 rounded-full bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-600 origin-left transition-transform duration-500 group-hover:scale-x-100"></span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}

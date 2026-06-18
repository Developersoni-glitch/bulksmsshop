import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import { Link } from '@inertiajs/react';


export default function ProductSlider() {

    const products=[
        {
            title: "Promotional SMS",
            img: "https://www.pinnacle.in/wp-content/uploads/2022/05/messaging-blue.svg",
            desc: "Promotional SMS are sent for the sole purpose of promoting your business services and products it can be sent on bulk basis to attract thousands of customers at 1 push for creating brand value",
            link: "/promotional-sms"
        },
        {
            title: "Transactional SMS",
            img: "https://www.pinnacle.in/wp-content/uploads/2022/05/rcs-blue.svg",
            desc: "Best Transactional SMS service in India. We are India’s leading and fast growing bulk SMS provider and aggregator.Bulk SMS Shop assures the lowest price in the industry matching is quality",
            link: "/transactional-sms"
        },

        {
            title: "International SMS",
            img: "/assets/img/services/international sms.png",
            desc: "International SMS is the best way to send and receive instant , reliable communication from your overseas clients. We send International SMS to countries world wide. SMS knows no bound",
            link: "/international-sms"
        },

        {
            title: "Voice Calls",
            img: "https://www.pinnacle.in/wp-content/uploads/2022/05/voice-blue.svg",
            desc: "Our Voice Panel is a fully featured to match users requirement, One can push transactional voice & promotional voice to any mobile & landline number using our services, voice campaign",
            link: "/voice-call"
        },
        {
            title: "Toll Free Number",
             img: "/assets/img/services/toll free.png",
            desc: "A toll free number is a telephone number that does not cost the person making the call. The recipient of the call usually a business or customer care pays for the call received.it is beneficial for long distance",
            link: "/toll-free-number"
        },
        {
            title: "SMTP Mail",
            img: "https://www.pinnacle.in/wp-content/uploads/2022/05/email-blue.svg",
            desc: "The simple mail transfer protocol is used for mail transmission. Mail servers and other message transfer agents use SMTP service to send and receive mail messages. E-mail delivery reach more",
            link: "/smtp-mail"
        },

        {
            title: "Virtual Number",
            img: "/assets/img/phone.png",
            desc: "A virtual phone number has no physical phone line associated with it. Grow your businesswith the help of virtual phone number. Calls from virtual phone number can be made from anywhere worldwide",
            link: "/virtual-number"
        },

        {
            title: "WhatsApp Business API",
            img: "/assets/img/services/Whatsapp business api.png",
            desc: "A user should 1st consent to receive messages in WhatsApp by opting into them via a 3rd party channel. this will be any channel your business uses to speak with individuals nowadays",
            link: "/whatsapp-business-api-solution"
        },

        {
            title: "RCS Business Messaging",
            img: "/assets/img/services/RCS Business MEssaging.png",
            desc: "RCS (Rich Communication Services) is the next evolution of SMS. It enables businesses to send interactive messages including images, videos, buttons, and real-time updates",
            link: "/rcs-business-messaging"
        },
        {
            title: "BFSI CPA / CPL",
            img: "/assets/img/BFSI-CPA.png",
            desc: "Gage your business to new heights through end to end lead generation.Get high quality leads and increase your business eligibility. At bulk sms shop we keep in mind your need, interests for BFSI",
            link: "/lead-generation-bfsi-cpa-cpl"
        },

        {
            title: "QR Codes",
            img: "/assets/img/qrcodes.png",
            desc: "QR Code service bridges the real world with the digital world. It is potentially paperless which simplifies the process and reduces costs. QR codes for promotions & marketing QR Code",
            link: "/qrcodes"
        },

    ];

    return (
        <section className="relative pb-20 pt-20 bg-white overflow-hidden">

            {/* soft gradient background */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#f3f6ff,transparent_60%)]" />

            <div className="relative max-w-7xl mx-auto px-4 z-10">

                {/* HEADER */}
                <div className="text-center pb-20">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                        {/* Bulk Messaging Solutions */}
                        Services We Offer
                    </h2>
                    <p className="text-gray-600  max-w-2xl mx-auto pt-3">
                        SMS, WhatsApp, RCS, Email & Voice APIs for Global Reach.
                    </p>
                </div>

                {/* SLIDER */}
                
                <Swiper
                    modules={[Autoplay, FreeMode]}
                    slidesPerView={"auto"}
                    spaceBetween={30}
                    loop={true}
                    freeMode={true}
                    speed={5000}
                    autoplay={{
                        delay: 0,
                        disableOnInteraction: false
                    }}
                        

                >

                    {products.concat(products).map((item, i) => (
                        <SwiperSlide key={i} className="!w-[320px]">

                            <Link
                                href={item.link}
                                className="group relative flex flex-col justify-between
                                w-full h-[460px] p-6 rounded-3xl
                                bg-white border border-gray-100
                                shadow-sm hover:shadow-xl
                                transition-all duration-500 mb-8"
                            >

                                {/* ICON */}
                           <div className="flex justify-center mt-4">
                            <div className="w-full h-[130px] flex items-center justify-center rounded-2xl transition overflow-hidden">
                                <img
                                    src={item.img}
                                    className="w-full h-full object-contain"
                                />
                            </div>
                        </div>

                                {/* TEXT */}
                                <div className="mt-6">
                                    <h3 className="text-xl text-center font-semibold text-gray-900 group-hover:text-blue-600 transition">
                                        {item.title}
                                    </h3>
                                    <p className="text-justify hyphens-auto text-sm text-gray-500 mt-2 ">
                                        {item.desc}
                                    </p>
                                </div>

                                {/* BUTTON */}
                                <div className="text-center mt-6">
                                    <span className="inline-block px-5 py-2 rounded-full bg-gray-900 text-white text-sm font-medium group-hover:bg-blue-600 transition">
                                        View More →
                                    </span>
                                </div>

                            </Link>

                        </SwiperSlide>
                    ))}

                </Swiper>

            </div>
        </section>
    );
}

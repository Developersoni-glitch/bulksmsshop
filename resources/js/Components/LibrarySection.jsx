import React from "react";
import {
    FaWhatsapp,
    FaInstagram,
    FaTwitter,
    FaFacebookMessenger,
    FaYoutube,
    FaFacebook,
    FaGoogle,
    FaLinkedin,
    FaPhone,
    FaPhoneVolume,
    FaEnvelope,
    FaUniversity,
    FaQrcode,
    FaSms,
     FaUsers
    
} from "react-icons/fa";
import { Link } from '@inertiajs/react';

export default function LibrarySection() {
   const channels = [
  [
      {
      icon: FaSms,
      link: "/promotional-sms",
    },

     {
      icon: FaFacebookMessenger,
      link: "/international-sms",
    },
  

     {
      icon: FaGoogle,
      link: "/rcs-business-messaging",
    },

   
  ],
  [
       {
      icon: FaWhatsapp,
      link: "/whatsapp-business-api",
    },

      {
      icon: FaPhoneVolume,
      link: "/voice-call",
    },
     {
      icon: FaEnvelope,
      link: "/smtp-mail",
    },
    
    
  ],
  [
     {
      icon: FaUniversity,
      link: "lead-generation-bfsi-cpa-cpl",
    },

     {
      icon: FaQrcode,
      link: "/qrcodes",
    },
    
   
    {
      icon:  FaUsers,
      link: "/lead-generation",
    },
  
  ],
];

    return (
        <section className="relative py-20 bg-white overflow-hidden">

            {/* ================= BACKGROUND ================= */}
            <div className="absolute inset-0">

                {/* base */}
                <div className="absolute inset-0 bg-white" />

                {/* soft blue tint */}
                {/* <div className="absolute inset-0 bg-gradient-to-b from-[#dbedfe]/60 via-white to-white" /> */}
                <div className="absolute inset-0 bg-white" />

                {/* glow blobs */}
                <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-blue-200/30 blur-3xl rounded-full animate-pulse" />
                <div className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-purple-200/20 blur-3xl rounded-full animate-pulse" />

                {/* top fade */}
                <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-white to-transparent" />
            </div>

            <div className="max-w-7xl mx-auto px-4 relative z-10">

                {/* HEADER */}
                <div className="text-center mb-14">
                    <h1 className="text-4xl md:text-5xl font-bold mb-3 text-gray-900">
                        Channels
                    </h1>
                    <p className="text-gray-600">
                        Reach out, Engage, Enhance across Channels!
                    </p>
                </div>

                {/* MAIN GRID */}
                <div className="grid lg:grid-cols-3 gap-12 items-center">

                    {/* LEFT */}
                    <div className="flex flex-col items-center lg:items-start space-y-8">

                 {/* ICONS */}
            <div className="space-y-5">
                {channels.map((row, i) => (
                    <div
                        key={i}
                        className="flex gap-8 justify-center lg:justify-start"
                    >
                        {row.map((item, j) => {
                            const Icon = item.icon;

                            return (
                                <a
                                    key={j}
                                    href={item.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-14 h-14 flex items-center justify-center rounded-2xl
                                    bg-white shadow-md border border-blue-100
                                    hover:bg-blue-600 hover:scale-110 transition-all duration-300 group"
                                >
                                    <Icon className="text-blue-600 text-2xl group-hover:text-white" />
                                </a>
                            );
                        })}
                    </div>
                ))}
            </div>

                        {/* CTA */}
                        <div className="text-center lg:text-left">
                            <p className="text-gray-600 mb-4">
                                Select channel and enter mobile number to send test message
                            </p>

                            <Link
                                href="/contact-us"
                                className="inline-block px-6 py-3 bg-blue-600 text-white rounded-xl shadow-md hover:bg-blue-700 hover:scale-105 transition"
                            >
                                Try Now
                            </Link>
                        </div>
                    </div>

                    {/* CENTER VIDEO */}
                    <div className="flex justify-center">
                        <div className="w-[280px] h-[560px] rounded-3xl overflow-hidden  ">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover"
                            >
                                <source src="/videos/call (1).mp4" type="video/mp4" />
                            </video>
                        </div>
                    </div>

                    {/* RIGHT */}
                    <div className="text-center lg:text-left">

                        <div className="text-6xl font-bold text-blue-600 mb-3">
                            91%
                        </div>

                        <p className="text-gray-600 text-lg leading-relaxed">
                            Better Engagement <br /> on customer support
                        </p>

                        {/* small highlight card */}
                        <div className="mt-8 p-5 rounded-2xl bg-white/70 backdrop-blur border border-gray-100 shadow-sm">
                            <p className="text-gray-600 text-sm">
                                Multi-channel communication improves response time and customer satisfaction.
                            </p>
                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}

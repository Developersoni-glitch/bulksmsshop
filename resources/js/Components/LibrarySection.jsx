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

import {

    Mic,PhoneMissed,Phone 

} from "lucide-react";
import { Link } from '@inertiajs/react';

export default function LibrarySection() {
const channels = [
  [
    {
      icon: FaSms,
      link: "/promotional-sms",
      sound: "/assets/sound/sms.mp3",
    },

       {
      icon: FaGoogle,
      link: "/rcs-business-messaging",
      sound: "/assets/sound/button-3.mp3",
    },

   {
      icon: FaWhatsapp,
      link: "/whatsapp-business-api",
        sound: "/assets/sound/what.mp3",
    },
 
  ],

  [

      {
      icon: Phone,
      link: "/toll-free-number",
        sound: "/assets/sound/button-6.mp3",
    },

         {
      icon: Mic,
      link: "/voice-call",
        sound: "/assets/sound/button-6.mp3",
    },

        {
      icon: PhoneMissed,
      link: "/miss-call",
       sound: "/assets/sound/button-5.mp3",
    },

  ],

  [

     {
      icon: FaEnvelope,
      link: "/smtp-mail",
       sound: "/assets/img/sound/button-6.mp3",
    },

    
    {
      icon: FaUniversity,
      link: "/lead-generation-bfsi-cpa-cpl",
       sound: "/assets/img/sound/button-2.mp3",
    },
    {
      icon: FaQrcode,
      link: "/qrcodes",
       sound: "/assets/img/sound/button-3.mp3",
    },
  ],
];


let currentAudio = null;

const playSound = (src) => {
  try {
    if (!src) return;

    // stop previous sound
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    currentAudio = new Audio(src);
    currentAudio.volume = 0.4;

    const playPromise = currentAudio.play();

    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // autoplay restriction safe fallback
      });
    }
  } catch (error) {
    console.log("Sound error:", error);
  }
};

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
                                    <div key={i} className="flex gap-6">
                                    {row.map((item, j) => (
                                        <Link
                                        key={j}
                                        href={item.link}
                                        onMouseEnter={() => playSound(item.sound)} 
                                        onClick={() => playSound(item.sound)}        
                                        className="p-4 rounded-xl transition-all hover:scale-110 active:scale-95"
                                        >
                                        <item.icon size={28} className="text-blue-500" />
                                        </Link>
                                    ))}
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
                                Reach Us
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

import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import {
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  Headphones,
  Globe2,
  ShieldCheck,
  Users,
  Clock3,
  BadgeHelp,
  Zap,
  Sparkles,
  BarChart3,
} from "lucide-react";

import { Link } from "@inertiajs/react";

export default function TollFreeNumber() {

  const services = [
    {
      icon: <PhoneCall size={28} />,
      title: "Cloud Toll Free Number",
      desc: "Professional toll free solutions for businesses with nationwide accessibility.",
      color:
        "from-cyan-500 to-blue-600 bg-gradient-to-r border-cyan-100 bg-cyan-50",
    },

    {
      icon: <Headphones size={28} />,
      title: "IVR & Call Routing",
      desc: "Advanced IVR system, smart call routing and virtual receptionist services.",
      color:
        "from-green-500 to-emerald-600 bg-gradient-to-r border-green-100 bg-green-50",
    },

    {
      icon: <ShieldCheck size={28} />,
      title: "Secure Voice Infrastructure",
      desc: "Reliable cloud telephony platform with enterprise-grade connectivity.",
      color:
        "from-pink-500 to-purple-600 bg-gradient-to-r border-pink-100 bg-pink-50",
    },
  ];

  const features = [
    {
      icon: <PhoneCall size={30} />,
      title: "24x7 Customer Support",
      desc: "Provide uninterrupted customer communication with dedicated toll free number services.",
    },

    {
      icon: <Headphones size={30} />,
      title: "Smart Call Management",
      desc: "Advanced IVR, call forwarding, voicemail and cloud telephony solutions.",
    },

    {
      icon: <BarChart3 size={30} />,
      title: "Analytics Dashboard",
      desc: "Monitor call performance, recordings and customer interaction reports in real time.",
    },
  ];

//   const stats = [
//     {
//       icon: <Users size={30} />,
//       number: 5000,
//       suffix: "+",
//       label: "Businesses Connected",
//       color: "text-cyan-500",
//       border: "border-cyan-100",
//     },

//     {
//       icon: <Zap size={30} />,
//       number: 99.9,
//       suffix: "%",
//       label: "Network Uptime",
//       color: "text-blue-500",
//       border: "border-blue-100",
//     },

//     {
//       icon: <Clock3 size={30} />,
//       number: 24,
//       suffix: "/7",
//       label: "Customer Support",
//       color: "text-yellow-500",
//       border: "border-yellow-100",
//     },

//     {
//       icon: <Globe2 size={30} />,
//       number: 190,
//       suffix: "+",
//       label: "Coverage Cities",
//       color: "text-green-500",
//       border: "border-green-100",
//     },
//   ];

  const benefits = [
    "Cloud Toll Free Number",
    "Advanced IVR Integration",
    "Call Forwarding Solutions",
    "Virtual Receptionist",
    "Call Recording Facility",
    "Real-Time Analytics Dashboard",
  ];

  return (
    <PageLayout title="Toll Free Number">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-white py-24 lg:py-32">

        {/* BACKGROUND */}
        <div className="absolute inset-0 overflow-hidden">

          <motion.div
            animate={{
              x: [0, 120, 0],
              y: [0, 60, 0],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-32 -left-32 w-[500px] h-[500px] bg-cyan-200/40 rounded-full blur-[120px]"
          />

          <motion.div
            animate={{
              x: [0, -120, 0],
              y: [0, -60, 0],
            }}
            transition={{
              duration: 15,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-32 -right-32 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[120px]"
          />

          {/* WAVE */}
          <motion.div
            animate={{
              x: [0, 50, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-0 left-0 w-full opacity-20"
          >
            <svg
              viewBox="0 0 1440 320"
              className="w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="url(#waveGradient)"
                fillOpacity="1"
                d="M0,160L60,149.3C120,139,240,117,360,117.3C480,117,600,139,720,149.3C840,160,960,160,1080,149.3C1200,139,1320,117,1380,106.7L1440,96L1440,320L0,320Z"
              ></path>

              <defs>
                <linearGradient id="waveGradient">
                  <stop stopColor="#06b6d4" />
                  <stop offset="1" stopColor="#2563eb" />
                </linearGradient>
              </defs>
            </svg>
          </motion.div>

          {/* GRID */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:70px_70px]"></div>

        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
            >

              <div className="inline-flex items-center gap-2 bg-cyan-50 border border-cyan-200 px-5 py-2 rounded-full text-cyan-700 text-sm font-semibold mb-6">
                <Sparkles size={18} />
                Toll Free Number Provider
              </div>

              <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">
                Smart
                <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                  Toll Free Number
                </span>
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mt-8 max-w-2xl">
               We at bulk SMS shop provides best Toll free number services, Toll free number service is provided to enhance business. This service allows customers to contact your business for free.


              </p>

              <p className="text-gray-500 text-lg leading-relaxed mt-5">
              A toll free number is a telephone number that does not cost the person making the call. The recipient of the call usually a business or customer care pays for the call received.it is beneficial for long distance call as customers can reach to a business that are not in their local area or nearby.
              </p>



            </motion.div>

            {/* RIGHT */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="relative"
            >

              <div className="relative bg-white border border-gray-200 rounded-[40px] p-10 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

                <div className="absolute top-0 right-0 w-60 h-60 bg-cyan-200/40 rounded-full blur-3xl"></div>

                <div className="relative z-10 space-y-6">

                  {services.map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.03 }}
                      className={`flex items-center gap-4 rounded-2xl p-5 border ${item.color.split(" ")[3]} ${item.color.split(" ")[4]}`}
                    >

                      <div
                        className={`w-14 h-14 rounded-2xl ${item.color
                          .split(" ")
                          .slice(0, 3)
                          .join(" ")} flex items-center justify-center text-white shadow-lg`}
                      >
                        {item.icon}
                      </div>

                      <div>
                        <h4 className="text-gray-900 font-bold text-lg">
                          {item.title}
                        </h4>

                        <p className="text-gray-500 text-sm">
                          {item.desc}
                        </p>
                      </div>

                    </motion.div>
                  ))}

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* STATS */}
      {/* <section className="py-20 bg-gray-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">

            {stats.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className={`bg-white border ${item.border} rounded-3xl p-8 text-center shadow-lg`}
              >

                <motion.div
                  animate={{
                    y: [0, -5, 0],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                  className={`${item.color} flex justify-center mb-4`}
                >
                  {item.icon}
                </motion.div>

                <h3 className="text-4xl font-black text-gray-900">

                  <CountUp
                    end={item.number}
                    duration={3}
                    decimals={item.number % 1 !== 0 ? 1 : 0}
                  />

                  {item.suffix}

                </h3>

                <p className="text-gray-500 mt-2">
                  {item.label}
                </p>

              </motion.div>
            ))}

          </div>

        </div>

      </section> */}

      {/* ABOUT CONTENT */}
      <section className="py-24 bg-white">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >

              <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-5 py-2 rounded-full text-blue-700 text-sm font-semibold mb-6">
                <Sparkles size={18} />
                Why Choose Us
              </div>

              <h2 className="text-4xl lg:text-6xl font-black text-gray-900 leading-tight">
                Advanced Voice
                <span className="block text-blue-600">
                  Communication Solutions
                </span>
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mt-8">
                Our cloud-based Toll Free Number services help businesses
                provide better customer support, improve trust and manage
                communication professionally.
              </p>

              <div className="space-y-5 mt-10">

                {benefits.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 bg-gray-50 rounded-2xl p-5 border border-gray-100"
                  >

                    <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white">
                      <CheckCircle2 size={20} />
                    </div>

                    <span className="text-gray-800 font-semibold">
                      {item}
                    </span>

                  </motion.div>
                ))}

              </div>

            </motion.div>

            {/* RIGHT */}
            <div className="grid gap-6">

              {features.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.15 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -6 }}
                  className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-lg"
                >

                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center mb-6 shadow-lg">
                    {item.icon}
                  </div>

                  <h3 className="text-2xl font-black text-gray-900 mb-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {item.desc}
                  </p>

                </motion.div>
              ))}

            </div>

          </div>

        </div>

      </section>

    
    </PageLayout>
  );
}
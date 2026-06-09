import React from "react";
import PageLayout from "@/Components/PageLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";

import {
  MessageSquare,
  ShieldCheck,
  BellRing,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  Smartphone,
  Zap,
  Users,
  Clock3,
  Sparkles,
  Globe2,
  BadgeCheck,
  Send,
  MessageSquareCode,
  XLineTop,
  PhoneCall,
  AirplayIcon,
  MessageCircle,
    LogsIcon,
    Calendar,
    User,
    DollarSign,
    Bolt,
    Clock,
    Link,
    Globe,
    CheckCircle,




} from "lucide-react";

// const templeted = [
//   {
//     icon: <MessageSquareCode size={30} />,
//     title: "BULK SMS",
//     desc: "It's the requirment of the todays trend to use promotional sms for branding, marketing, advertising etc.",
//     color: "from-cyan-500 to-blue-600",
//   },

//   {
//     icon: <XLineTop size={30} />,
//     title: "FREE XL PLUGIN",
//     desc: "Its very easy to download and install this unique xl-plugin software and send personalise sms to your customers with their name from excel sheet.",
//     color: "from-green-500 to-emerald-600",
//   },

//   {
//     icon: <PhoneCall size={30} />,
//     title: "LOW PRICE GUARANTEE",
//     desc: "Bulk SMS Shop assures the lowest price in the industry matching is quality of services.",
//     color: "from-pink-500 to-purple-600",
//   },

//   {
//     icon: <AirplayIcon size={30} />,
//     title: "MULTIPLE GATEWAYS",
//     desc: "Our tech team uses multiple gateways to delivery smses so as to maintain the que's and to reduce the delivery time frame.",
//     color: "from-orange-500 to-red-500",
//   },

//     {
//     icon: <MessageCircle size={30} />,
//     title: "SMS VALIDITY",
//     desc: "Happy to say that we offer life time validity to our customers, now you can consume these sms upto your wish, we will not credit back any sms from your account.",
//     color: "from-orange-500 to-red-500",
//   },
// ];


const features = [
  {
    icon: <Smartphone size={30} />,
    title: "DND Delivery Support",
    desc: "Send important transactional messages to DND registered users through approved templates."
  },
  {
    icon: <Zap size={30} />,
    title: "Instant Delivery",
    desc: "Messages are delivered within seconds for OTP verification, registrations, and alerts."
  },
  {
    icon: <Clock size={30} />,
    title: "24×7 Messaging",
    desc: "Send Transactional SMS anytime without time restrictions throughout the year."
  },
  {
    icon: <Link size={30} />,
    title: "Free API Integration",
    desc: "Integrate SMS services into websites, software, mobile apps, and business systems."
  },
//   {
//     icon: <DollarSign size={30} />,
//     title: "Pay Only For Credits",
//     desc: "Simple pricing model where you pay only for SMS credits consumed."
//   },
  {
    icon: <ShieldCheck size={30} />,
    title: "IP Authentication",
    desc: "Whitelist or block IP addresses to secure your SMS platform access."
  },
//   {
//     icon: <Smartphone size={30} />,
//     title: "Website & Excel Login",
//     desc: "Access your account through a web panel or Excel plugin for easy SMS management."
//   },
  {
    icon: <BarChart3 size={30} />,
    title: "Excel Plugin Support",
    desc: "Send personalized Transactional SMS directly from Excel sheets."
  },
  {
    icon: <Calendar size={30} />,
    title: "SMS Scheduling",
    desc: "Schedule Transactional SMS campaigns in advance for automated delivery."
  },
  {
    icon: <User size={30} />,
    title: "Personalized Messaging",
    desc: "Send messages using recipient names and customized content from Excel data."
  },
  {
    icon: <BadgeCheck size={30} />,
    title: "365 Days Validity",
    desc: "Enjoy long-term usage without worrying about account validity limitations."
  },
  {
    icon: <DollarSign size={30} />,
    title: "Duplicate Removal",
    desc: "Automatically removes duplicate numbers to reduce SMS costs and improve efficiency."
  },
//   {
//     icon: <MessageCircle size={30} />,
//     title: "160 Characters Per SMS",
//     desc: "Supports up to 160 characters in a single Transactional SMS."
//   },
  {
    icon: <Globe size={30} />,
    title: "365 Days Availability",
    desc: "Reliable messaging service available 24x7x365 without interruptions."
  },
  {
    icon: <CheckCircle size={30} />,
    title: "DLT Approved Templates",
    desc: "Deliver messages to DND numbers using pre-approved transactional templates."
  }
];


const stats = [
  {
    icon: <Users size={28} />,
    number: 100,
    suffix: "M+",
    label: "Messages Delivered",
    color: "text-cyan-500",
  },

  {
    icon: <Zap size={28} />,
    number: 99,
    suffix: "%",
    label: <>Delivery <br/> Rate</>,
    color: "text-blue-500",
  },

  {
    icon: <Clock3 size={28} />,
    number: 24,
    suffix: "/7",
    label: "Platform Support",
    color: "text-yellow-500",
  },

  {
    icon: <Smartphone size={28} />,
    number: 190,
    suffix: "+",
    label: "Network Coverage",
    color: "text-green-500",
  },
];

const TransactionalSMS = () => {
  return (
    <PageLayout title="Transactional SMS">

      <div className="bg-white overflow-hidden">

        {/* HERO */}
        <section className="relative overflow-hidden bg-white py-24 lg:py-32">

          {/* BACKGROUND */}
          <div className="absolute inset-0 overflow-hidden">

            {/* BLUR */}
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
              className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-cyan-200/40 rounded-full blur-[120px]"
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
              className="absolute -bottom-40 -right-40 w-[500px] h-[500px] bg-blue-200/40 rounded-full blur-[120px]"
            />

            {/* GRID */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.03)_1px,transparent_1px)] bg-[size:70px_70px]" />

            {/* WAVE */}
            <motion.div
              animate={{
                x: [0, 80, 0],
              }}
              transition={{
                duration: 5,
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
                  d="M0,224L80,218.7C160,213,320,203,480,186.7C640,171,800,149,960,154.7C1120,160,1280,192,1360,208L1440,224L1440,320L0,320Z"
                />

                <defs>
                  <linearGradient id="waveGradient">
                    <stop stopColor="#06b6d4" />
                    <stop offset="1" stopColor="#2563eb" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>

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

                  Enterprise Transactional SMS

                </div>

                  <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-[1.2]">
                  Secure
                  <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent pb-5">
                      Transactional Message
                  </span>
              </h1>

                <p className="text-gray-600 text-lg leading-relaxed mt-8 max-w-2xl">

                Best Transactional SMS service in India. We are India’s leading and fast growing bulk SMS provider and aggregator.
                Transactional SMS are usually informational message sent to already registered or subscribed customers/users.to share their details regarding info on bills, delivery, refund, order status etc.

                </p>

                <p className="text-gray-500 text-lg leading-relaxed mt-5">
                  It can be useful to retailers to maintain good relations with already existing clients on their products and services.
                 For schools, institutions, Transactional SMS can be used for sending alerts on admissions, results educational reminders, fees and important circulars on school updates.

                </p>



                <p className="text-gray-500 text-lg leading-relaxed mt-5">
                 Transactional SMS can be used for e-commerce alerts like cancellation, order delivery return, booking confirmation, returns etc.
                Transactional SMS can be used for ticket confirmation status in railways, gas bookings air tickets doctor appointments events etc.
                Transactional SMS can be used for financial alerts like credits, transfers, EMI updates salary transfers etc.

                </p>


                {/* STATS */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-14">

                  {stats.map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{
                        y: -8,
                      }}
                      className="bg-white border border-gray-200 rounded-3xl p-5 shadow-xl"
                    >

                      <div className={`${item.color} mb-4`}>
                        {item.icon}
                      </div>

                      <h3 className="text-3xl font-black text-gray-900">

                        <CountUp
                          end={item.number}
                          duration={3}

                        />

                        {item.suffix}

                      </h3>

                      <p className="text-gray-500 text-sm mt-2">
                        {item.label}
                      </p>

                    </motion.div>
                  ))}

                </div>

              </motion.div>

              {/* RIGHT */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                className="relative"
              >

                <div className="relative bg-white border border-gray-200 rounded-[40px] p-8 overflow-hidden shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

                  <div className="absolute top-0 right-0 w-60 h-60 bg-cyan-200/40 rounded-full blur-3xl"></div>

                  <img
                    src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?q=80&w=1200&auto=format&fit=crop"
                    alt=""
                    className="w-full h-[520px] object-cover rounded-[30px]"
                  />

                  {/* FLOAT CARD */}
                  <motion.div
                    animate={{
                      y: [0, -12, 0],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                    }}
                    className="absolute bottom-10 -right-2 bg-white rounded-3xl shadow-2xl p-5 flex items-center gap-4 border border-gray-100"
                  >

                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg">

                      <Send size={24} />

                    </div>

                    <div>

                      <p className="text-gray-900 font-black text-lg">
                        OTP Delivered
                      </p>

                      <span className="text-blue-600 font-semibold">
                        Delivery in 2.1 Seconds
                      </span>

                    </div>

                  </motion.div>

                </div>

              </motion.div>

            </div>

          </div>

        </section>

        {/* Template based */}
        {/* <section className="py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-6xl mx-auto">


              <h2 className="text-4xl lg:text-5xl font-black text-gray-900 leading-tight capitalize">
               Template Based Transactional <span className=" text-blue-600">
                Bulk SMS
                </span>

              </h2>
                     <p className="text-gray-600 mt-3 max-w-8xl text-sm md:text-base mx-auto leading-relaxed">
                  Our SMS Panel is a fully featured to match users requirement, One can send transactional sms 24 x 7 to any registered user with an opt-in proof which belongs to Indian mobile operator. It is very easy to understand the utlities of Web Panel. All information related to sender id's , Bulk Uploads, Group Management, .CSV Upload is mentioned on the Important Information Area


                </p>

            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-20">

              {templeted.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{
                    opacity: 0,
                    y: 50,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  transition={{
                    duration: 0.6,
                    delay: index * 0.1,
                  }}
                  viewport={{ once: true }}
                  whileHover={{
                    y: -10,
                  }}
                  className="bg-white border border-gray-200 rounded-[32px] p-8 shadow-lg relative overflow-hidden"
                >

                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-50 to-blue-50 opacity-60" />

                  <div className="relative z-10">

                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.color} text-white flex items-center justify-center shadow-lg`}
                    >
                      {item.icon}
                    </div>

                    <h3 className="text-2xl font-black text-gray-900 mt-8">
                      {item.title}
                    </h3>

                    <p className="text-gray-600 leading-relaxed mt-5">
                      {item.desc}
                    </p>

                  </div>

                </motion.div>
              ))}

            </div>

          </div>

        </section> */}



           {/* Features */}
                <section className="py-24 bg-gray-50">

                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="text-center">

                      <h2 className="text-4xl lg:text-6xl font-black text-gray-900">

                        Features Of <span className="text-blue-600">
                          Transactional SMS
                        </span>

                      </h2>

                      <p className="text-gray-600 mt-3 max-w-8xl text-sm md:text-base mx-auto leading-relaxed">
                       Transactional SMS are the SMSes which are sent to your specific customer (which have opted to recieve information) to pass on information necessary for using your product or services. As per the TRAI transactional bulk sms can only be by passed verifying the Pre-approval of message templates. These can be acknowledgement to the actions performed by a user on any app / website. Any online transaction, school information, banking updates or any informative message. Such messages are delivered to all users weather registered under TRAI DND list or not. These messages are supposed to work 24×7, and are supposed to be delivered instantly to confirm or validate certain transactions or registrations so are supposed to be delivered within seconds.
                         </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

                      {features.map((item, index) => (
                        <motion.div
                           key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className="group relative bg-white rounded-3xl border border-gray-200 p-8 shadow-lg overflow-hidden
                            hover:-translate-y-3 hover:border-blue-200
                            hover:shadow-[0_20px_60px_rgba(59,130,246,0.20)]
                            transition-all duration-500"
                                            >


                       {/* Hover Gradient */}
          <div className="absolute top-0 left-0 w-0 h-1 bg-gradient-to-r from-cyan-500 to-blue-600 group-hover:w-full transition-all duration-500"></div>

                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center shadow-lg mb-6">
                                 {item.icon}
                            {/* <Zap size={24} /> */}

                          </div>

                          <h3 className="text-2xl font-black text-gray-900">
                            {item.title}
                          </h3>

                          <p className="text-gray-600 mt-4 leading-relaxed">
                            {item.desc}
                          </p>

                        </motion.div>
                      ))}

                    </div>

                  </div>

                </section>

      </div>

    </PageLayout>
  );
};

export default TransactionalSMS;

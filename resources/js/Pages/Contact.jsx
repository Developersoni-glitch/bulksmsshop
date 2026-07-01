import PageLayout from "@/Components/PageLayout";
import { useForm, usePage } from "@inertiajs/react";
import Swal from "sweetalert2";
import { useEffect } from "react";

import {
  MapPin,
  Phone,
  Mail,
  Clock3,
  Send,
  MessageSquare,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Globe2,
  Headphones,
  ShieldCheck,
} from "lucide-react";

import { motion } from "framer-motion";
import { Link } from "@inertiajs/react";

const fadeUp = {
  hidden: { opacity: 0, y: 50 },

  visible: (i = 1) => ({
    opacity: 1,
    y: 0,

    transition: {
      delay: i * 0.15,
      duration: 0.7,
      ease: "easeOut",
    },
  }),
};



const contactCards = [
  {
    icon: Phone,
    title: "Call Us",
    content: "+91-9810699052",
    desc: "Talk directly with our support experts.",
    color:
      "from-cyan-500 to-blue-600 bg-gradient-to-r border-cyan-100 bg-cyan-50",
  },

  {
    icon: Mail,
    title: "Email Support",
    content: "info@bulksmsshop.in",
    desc: "Get quick response from our support team.",
    color:
      "from-purple-500 to-pink-600 bg-gradient-to-r border-pink-100 bg-pink-50",
  },

  {
    icon: MapPin,
    title: "Office Address",
    content: "A-19A , 3rd Flr, Mayapuri Industrial Area, Ph - II, Delhi 110064, INDIA",
    desc: "Visit our office for business consultation.",
    color:
      "from-orange-500 to-red-500 bg-gradient-to-r border-orange-100 bg-orange-50",
  },

  {
    icon: Clock3,
    title: "24×7 Support",
    content: "Always Available",
    desc: "Round the clock customer assistance.",
    color:
      "from-green-500 to-emerald-600 bg-gradient-to-r border-green-100 bg-green-50",
  },
];

const features = [
  {
    icon: <Globe2 size={28} />,
    title: "Bulk SMS Services",
    desc: "Promotional SMS, Transactional SMS and OTP solutions.",
  },

  {
    icon: <Headphones size={28} />,
    title: "Dedicated Support",
    desc: "Professional technical support for businesses.",
  },

  {
    icon: <ShieldCheck size={28} />,
    title: "Reliable Platform",
    desc: "Secure and enterprise-grade communication services.",
  },
];

export default function Contact() {
  const { flash, settings } = usePage().props;

  const { data, setData, post, processing, errors, reset } = useForm({
    name: "",
    mobile_no: "",
    email: "",
    designation: "",
    company: "",
    product_interest: "",
    message: "",
  });

  const submit = (e) => {
    e.preventDefault();

     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

     if (data.name.trim().length === 0) {
        Swal.fire("Error", "Please enter your name", "error");
        return;
    }

    if (data.name.length > 33) {
        Swal.fire("Error", "Name should not exceed 33 characters", "error");
        return;
    }

    if (!/^\d{10}$/.test(data.mobile_no)) {
        Swal.fire("Error", "Enter a valid 10 digit mobile number", "error");
        return;
    }

    if (!emailRegex.test(data.email)) {
        Swal.fire("Error", "Enter a valid email address", "error");
        return;
    }

    if (data.email.length > 30) {
    Swal.fire("Error", "Email must not exceed 30 characters", "error");
    return;
}


    if (data.message.trim() === "") {
    Swal.fire("Error", "Message is required", "error");
    return;
}

if (data.message.length > 500) {
    Swal.fire("Error", "Message cannot exceed 500 characters", "error");
    return;
}

    post(route("SubmitContact"), {
      onSuccess: () => reset(),
    });
  };

  useEffect(() => {
    if (flash.success) {
      Swal.fire({
        icon: "success",
        title: "Success",
        text: flash.success,
        confirmButtonText: "OK",
      });
    }

    if (flash.error) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: flash.error,
        confirmButtonText: "OK",
      });
    }
  }, [flash]);

  return (
    <PageLayout>

      {/* HERO */}
      <section className="relative overflow-hidden bg-white py-24 ">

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
                24×7 Customer Support
              </div>

              <h1 className="text-5xl lg:text-7xl font-black text-gray-900 leading-tight">

                <span className="block bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
                  Get in Touch with Us
                </span>
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed mt-4 max-w-2xl text-justify hyphens-auto">
                Everyday is a new day for us and we work really hard to satisfy our customers everywhere.
                Please send us your queries and feel happy with our quick response customer care service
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

                  {features.map((item, index) => (
                    <motion.div
                      key={index}
                      whileHover={{ scale: 1.03 }}
                      className="flex items-center gap-4 rounded-2xl p-5 border border-gray-100 bg-gray-50"
                    >

                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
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

      {/* CONTACT CARDS */}
      <section className="py-20 bg-gray-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            {contactCards.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -8 }}
                className={`bg-white border ${item.color.split(" ")[3]} rounded-3xl p-8 shadow-lg`}
              >

                <div
                  className={`w-16 h-16 rounded-2xl ${item.color
                    .split(" ")
                    .slice(0, 3)
                    .join(" ")} flex items-center justify-center text-white shadow-lg mb-6`}
                >
                  <item.icon size={30} />
                </div>

                <h3 className="text-2xl font-black text-gray-900">
                  {item.title}
                </h3>

                <p className="text-blue-600 font-semibold mt-3">
                  {item.title === "Call Us"
                    ? settings?.phone || item.content
                    : item.title === "Email Support"
                      ? settings?.email || item.content
                      : item.title === "Office Address"
                        ? settings?.address || item.content
                        : settings?.support_text || item.content}
                </p>


                {/* <p className="text-blue-600 font-semibold mt-3">
                  {item.content}
                </p> */}

                <p className="text-gray-500 mt-4 leading-relaxed">
                  {item.desc}
                </p>

              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* CONTACT FORM */}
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
                <MessageSquare size={18} />
                Quick Support
              </div>

              <h2 className="text-4xl lg:text-6xl font-black text-gray-900 leading-tight">
                Send Your
                <span className="block text-blue-600">
                  Message Today
                </span>
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mt-8">
                Our support team is ready to help you with Promotional SMS,
                Transactional SMS, WhatsApp API, Voice Calls and enterprise
                communication services.
              </p>

              <div className="space-y-5 mt-10">

                {[
                  "Fast Response Support",
                  "Affordable Communication Solutions",
                  "Trusted By Thousands Of Businesses",
                ].map((item, index) => (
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

            {/* RIGHT FORM */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >

              <div className="bg-white border border-gray-200 rounded-[40px] p-8 md:p-10 shadow-[0_20px_80px_rgba(0,0,0,0.08)]">

                <h3 className="text-3xl font-black text-gray-900 mb-8">
                  Contact Form
                </h3>

                <form className="space-y-6" onSubmit={submit}>

                  {/* NAME */}
                  <div>
                    <input
                      type="text"
                      value={data.name}
                          maxLength={33}
                          onChange={(e) => {
                              const value = e.target.value.replace(/[^a-zA-Z\s]/g, "");
                              setData("name", value);
                          }}
                      // onChange={(e) => setData("name", e.target.value)}
                      placeholder="Your Name"
                      className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:border-cyan-400 outline-none"
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* PHONE */}
                  <div>
                    <div className="flex items-center h-14 rounded-2xl border border-gray-200 bg-gray-50 focus-within:border-cyan-400 overflow-hidden">

                      <select
                        className="h-full px-3 bg-transparent outline-none text-gray-700 border-r border-gray-200"
                        defaultValue="+91"
                      >
                        <option value="+91">+91</option>
                      </select>

                      <input
                        type="tel"
                        placeholder="Phone Number"
                        maxLength={10}
                        value={data.mobile_no}
                          onChange={(e) => {
                              const value = e.target.value.replace(/\D/g, "");
                              setData("mobile_no", value);
                          }}
                        className="flex-1 h-full px-5 bg-transparent text-gray-900 placeholder:text-gray-400 outline-none"
                      />
                    </div>

                    {errors.mobile_no && (
                      <p className="text-red-500 text-sm mt-1">{errors.mobile_no}</p>
                    )}
                  </div>

                  {/* EMAIL */}
                  <div>
                    <input
                      type="email"
                      value={data.email}
                       maxLength={30}
                       onChange={(e) => {
                          setData("email", e.target.value.trim());
                      }}
                      placeholder="Email Address"
                      className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:border-cyan-400 outline-none"
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  {/* DESIGNATION */}
                  <div>
                    <input
                      type="text"
                      value={data.designation}
                      onChange={(e) => setData("designation", e.target.value)}
                      placeholder="Designation (e.g. Manager, Developer)"
                      className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:border-cyan-400 outline-none"
                    />
                    {errors.designation && (
                      <p className="text-red-500 text-sm mt-1">{errors.designation}</p>
                    )}
                  </div>

                  {/* COMPANY NAME */}
                  <div>
                    <input
                      type="text"
                      value={data.company}
                      onChange={(e) => setData("company", e.target.value)}
                      placeholder="Company Name"
                      className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:border-cyan-400 outline-none"
                    />
                    {errors.company && (
                      <p className="text-red-500 text-sm mt-1">{errors.company}</p>
                    )}
                  </div>

                  {/* PRODUCT INTEREST */}
                  <div>
                    <select
                      value={data.product_interest}
                      onChange={(e) => setData("product_interest", e.target.value)}
                      className="w-full h-14 px-5 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 focus:border-cyan-400 outline-none"
                    >
                      <option value="">Select Product Interest</option>

                      <option value="Promotional SMS">Promotional SMS</option>
                      <option value="International SMS">Transactional SMS</option>
                      <option value="International SMS">International SMS</option>

                      <option value="RCS Business Messaging">RCS Business Messaging</option>
                      <option value="WhatsApp Business API">WhatsApp Business API</option>

                      <option value="Toll Free Number">Toll Free Number</option>
                      <option value="Voice Call">Voice Call</option>
                      <option value="Virtual Number">Virtual Number</option>

                      <option value="Missed Call">Missed Call</option>
                      <option value="smtp mail">SMTP Mail Solution</option>

                      <option value="Lead generation BFSI CPA / CPL">
                        BFSI CPA / CPL
                      </option>

                      <option value="QR Codes">QR Codes</option>
                    </select>
                    {errors.product_interest && (
                      <p className="text-red-500 text-sm mt-1">
                        {errors.product_interest}
                      </p>
                    )}
                  </div>

                  {/* MESSAGE */}
                  <div>
                    <textarea
                      rows="6"
                      placeholder="Write your message..."
                      value={data.message}
                      onChange={(e) => setData("message", e.target.value)}
                      className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400 focus:border-cyan-400 outline-none resize-none"
                    ></textarea>

                     <div className="flex justify-between mt-1">
                    {errors.message ? (
                      <p className="text-red-500 text-sm">{errors.message}</p>
                    ) : (
                      <span></span>
                    )}

                    <span className="text-gray-400 text-sm">
                      {data.message.length}/500
                    </span>
                  </div>
                  </div>

                  {/* SUBMIT BUTTON */}
                  <button
                    disabled={processing}
                    type="submit"
                    className="group w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-[1.02] transition-all duration-300 h-14 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 shadow-2xl text-white"
                  >
                    {processing ? "Sending..." : "Send Message"}

                    <Send
                      className="group-hover:translate-x-1 transition-transform"
                      size={18}
                    />
                  </button>

                </form>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* MAP */}
      <section className="pb-24 bg-gray-50">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-[40px] border border-gray-200 shadow-2xl"
          >


            {/* <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.185713535315!2d77.12006389999999!3d28.6241956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d035a05c708ed%3A0xfccd90584196128b!2sBULK%20SMS%20SHOP!5e0!3m2!1sen!2sin!4v1782216082448!5m2!1sen!2sin" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
            <iframe
              title="Google Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.185713535315!2d77.12006389999999!3d28.6241956!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d035a05c708ed%3A0xfccd90584196128b!2sBULK%20SMS%20SHOP!5e0!3m2!1sen!2sin!4v1782216082448!5m2!1sen!2sin"
              width="100%"
              height="550"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>

          </motion.div>

        </div>

      </section>

    </PageLayout>
  );
}

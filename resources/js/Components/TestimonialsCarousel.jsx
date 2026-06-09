import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Marketing Director @ EcomGiant",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "GTech Email transformed our campaigns. 47% open rates and 18% conversions. Best ESP we've used!"
  },
  {
    name: "Mike Rodriguez",
    role: "Growth Lead @ SaaSPro",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Lightning fast delivery and incredible support. Went from 10K to 500K emails/month seamlessly."
  },
  {
    name: "Emma Wilson",
    role: "Founder @ BoutiqueShop",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Drag-drop builder saved us $20K/year on designers. Templates look professional instantly!"
  },
  {
    name: "David Kim",
    role: "CEO @ TechStartup",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Analytics are unreal. Real-time tracking helped us optimize campaigns on the fly."
  },
  {
    name: "Lisa Patel",
    role: "Head of Marketing @ FinTech",
    avatar: "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "99.9% deliverability is no joke. Competitors can't match our inbox placement."
  }
];

export default function TestimonialsCarousel() {
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join 10,000+ businesses scaling with GTech Email
          </p>
        </div>

        <Swiper
          modules={[Autoplay, Navigation, Pagination]}
          spaceBetween={24}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 4000 }}
          navigation={true}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 1.2 },
            1024: { slidesPerView: 2 },
            1280: { slidesPerView: 2.5 },
          }}
          className="testimonial-swiper"
        >
          {testimonials.map((testimonial, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10 }}
                transition={{ duration: 0.6 }}
                className="group"
              >
                <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-10 shadow-2xl border border-white/50 hover:border-emerald-200/50 hover:shadow-emerald-500/10 transition-all duration-500 max-w-md mx-auto">
                  <div className="flex gap-3 mb-6">
                    <img 
                      src={testimonial.avatar} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-2xl object-cover shadow-lg ring-2 ring-white/30"
                    />
                    <div>
                      <h4 className="font-bold text-xl text-gray-900 group-hover:text-emerald-600 transition">{testimonial.name}</h4>
                      <p className="text-gray-600">{testimonial.role}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <i key={i} className="fas fa-star text-amber-400 text-lg"></i>
                    ))}
                  </div>

                  <p className="text-gray-700 leading-relaxed italic text-lg">
                    "{testimonial.text}"
                  </p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="text-center mt-16">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl font-semibold text-lg shadow-xl hover:shadow-emerald-500/25 transition-all"
          >
            Read All Reviews
          </motion.button>
        </div>
      </div>
    </section>
  );
}

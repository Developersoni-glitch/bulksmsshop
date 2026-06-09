import DeveloperSection from '@/Components/DeveloperSection';
import PageLayout from '@/Components/PageLayout';
import { motion } from "framer-motion";

import CountUp from "react-countup";

export default function PhpWebsiteDesignDevelopment() {


    const services = [
        {
            icon: "fas fa-code",
            title: "Custom PHP Development",
            desc: "Build scalable & secure custom web applications tailored to your needs."
        },
        {
            icon: "fas fa-laptop-code",
            title: "Laravel Development",
            desc: "Modern Laravel apps with clean architecture & powerful backend systems."
        },
        {
            icon: "fas fa-shopping-cart",
            title: "E-Commerce Solutions",
            desc: "High-performance online stores with payment integration & SEO optimization."
        },
        {
            icon: "fas fa-database",
            title: "Database Management",
            desc: "Efficient database structure & optimization for faster performance."
        },
        {
            icon: "fas fa-shield-alt",
            title: "Secure Development",
            desc: "Advanced security practices to protect your web applications."
        },
        {
            icon: "fas fa-rocket",
            title: "Performance Optimization",
            desc: "Speed optimization & caching for lightning-fast websites."
        }
    ];


    const stats = [
    {
        number: 500,
        suffix: "+",
        label: "Projects",
    },
    {
        number: 10,
        suffix: "+",
        label: "Years Exp.",
    },
    {
        number: 99,
        suffix: "%",
        label: "Client Satisfaction",
    },
    {
        number: 24,
        suffix: "/7",
        label: "Support",
    },
];

    return (
        <PageLayout title="PHP Website Design & Development">

            {/* HERO */}
         <section className="relative overflow-hidden py-28 bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900 text-white">

    {/* Background Blur */}
    <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl"></div>
    <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>

    <div className="max-w-7xl mx-auto px-4 relative z-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

            <div>

                <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 border border-white/20 text-cyan-300 font-medium mb-6">
                    PHP • Laravel • Custom Web Apps
                </span>

                <h1 className="text-5xl lg:text-7xl font-black leading-tight">
                    PHP Website
                    <span className="block bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                        Development
                    </span>
                </h1>

                <p className="mt-8 text-lg text-gray-300 leading-relaxed max-w-2xl">
                    Build secure, scalable and high-performance websites using
                    PHP, Laravel and modern technologies. From business
                    websites to enterprise web applications, we deliver
                    solutions that drive growth.
                </p>

             

            </div>

            <div>

                <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-[32px] p-8">
                    <div className="grid grid-cols-2 gap-5">

                        {stats.map((item, index) => (

                            <motion.div
                                key={index}
                                 initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white/10 rounded-2xl p-6"
                            >

                                <h3 className="text-4xl font-black">

                                    <CountUp
                                        end={item.number}
                                        duration={3}
                                       
                                    />

                                    {item.suffix}

                                </h3>

                                <p className="text-gray-300 mt-2">
                                    {item.label}
                                </p>

                            </motion.div>

                        ))}

                    </div>

                </div>

            </div>

        </div>

    </div>

</section>

            {/* SERVICES */}
            <section className="py-20 bg-white">
                <div className="text-center mb-16">

    <h2 className="text-5xl font-black text-gray-900">
        PHP Development
        <span className="text-blue-600"> Services</span>
    </h2>

    <p className="max-w-3xl mx-auto mt-5 text-gray-600">
        End-to-end PHP web development solutions for startups,
        enterprises and growing businesses.
    </p>

</div>
                <div className="max-w-7xl mx-auto px-4">

                    <div className="grid md:grid-cols-3 gap-8">

                        {services.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="
                                    group relative bg-white rounded-[28px]
                                    border border-gray-200 p-8 overflow-hidden
                                    hover:-translate-y-3 hover:border-blue-200
                                    hover:shadow-[0_20px_60px_rgba(59,130,246,0.15)]
                                    transition-all duration-500
                                    "
                            >
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white flex items-center justify-center mb-6 shadow-lg">
                                    <i className={item.icon}></i>
                                </div>

                                <h3 className="text-xl font-semibold mb-3">
                                    {item.title}
                                </h3>

                                <p className="text-sm opacity-80">
                                    {item.desc}
                                </p>
                            </motion.div>
                        ))}

                    </div>
                </div>
            </section>


           <DeveloperSection/>
       

        </PageLayout>
    );
}
import PageLayout from '@/Components/PageLayout';
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Comingsoon() {

    const [timeLeft, setTimeLeft] = useState({
        days: 10,
        hours: 12,
        minutes: 30,
        seconds: 50
    });

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => ({
                ...prev,
                seconds: prev.seconds > 0 ? prev.seconds - 1 : 59
            }));
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    return (
        <PageLayout title="Coming Soon">

            <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-blue-50 to-white">

                <div className="max-w-5xl mx-auto px-4 text-center">

                    {/* HEADING */}
                    <motion.h1 
                        initial={{ opacity: 0, y: -40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-5xl md:text-6xl font-bold text-gray-900 mb-6"
                    >
                        🚀 Coming Soon
                    </motion.h1>

                    {/* LINE */}
                    <div className="w-28 h-1 bg-blue-600 mx-auto rounded-full mb-6"></div>

                    {/* DESCRIPTION */}
                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-lg text-gray-600 max-w-2xl mx-auto mb-10"
                    >
                        We’re building something amazing for you. Stay tuned — big things are on the way!
                    </motion.p>

                    {/* COUNTDOWN */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">

                        {Object.entries(timeLeft).map(([key, value], index) => (
                            <motion.div
                                key={index}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition"
                            >
                                <h2 className="text-3xl font-bold text-blue-600">{value}</h2>
                                <p className="text-gray-500 text-sm capitalize">{key}</p>
                            </motion.div>
                        ))}

                    </div>

                    {/* CTA BUTTONS */}
                    <div className="flex justify-center gap-4 flex-wrap">

                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            className="px-8 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition"
                        >
                            Notify Me
                        </motion.button>

                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            className="px-8 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 transition"
                        >
                            Go Back Home
                        </motion.button>

                    </div>

                    {/* EXTRA GLOW EFFECT */}
                    <div className="mt-16 flex justify-center">
                        <div className="w-64 h-64 bg-blue-500/20 blur-3xl rounded-full absolute"></div>
                    </div>

                </div>

            </section>

        </PageLayout>
    );
}
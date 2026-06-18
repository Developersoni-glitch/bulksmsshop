import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const useCase = [
    {
        category: "TRAVEL",
        description:
            "RCS (Rich Communication Services) benefits the travel industry by improving customer communication and experience. It helps travel companies provide:",
        points: [
            "Booking confirmations and digital tickets",
            "Real-time updates (flight delays, gate changes, travel alerts)",
            "Personalized travel recommendations and offers",
            "Interactive customer support with quick actions",
            "Better customer engagement through rich media and buttons",
            "Reduced dependency on mobile apps",
            "Verified messaging for improved trust and security",
        ],
        heroImage: "/assets/img/RCS UC/Travel.png",

    },
    {
        category: "RETAIL & ECOMMERCE",
        description:
            "RCS (Rich Communication Services) benefits the Retail & Ecommerce industry by improving customer engagement and shopping experiences. It helps businesses provide:",
        points: [
            "Product promotions and personalized offers",
            "Order confirmations and delivery updates",
            "Interactive product catalogs with images and buttons",
            "Cart abandonment reminders",
            "Customer support through chat and quick actions",
            "Secure and verified business messaging",
            "Increased customer engagement and sales conversions",
        ],
        heroImage: "/assets/img/RCS UC/ECommerce.png",

    },
    {
        category: "BFSI",
        description:
            "RCS (Rich Communication Services) benefits the BFSI industry by improving customer engagement and financial communication. It helps businesses provide:",
        points: [
            "Credit card acquisition campaigns",
            "Personal loan promotion campaigns",
            "Pre-approved loan offers",
            "Insurance product campaigns",
            "Investment product promotions",
            "Fixed deposit campaigns",
            "Premium banking upgrade campaigns",
            "Wealth management campaigns",
            "Customer acquisition campaigns",
            "Cross-sell financial product campaigns",
        ],
        heroImage: "/assets/img/RCS UC/BFSI.png",

    },
];

function UseCaseCard({ useCaseItem, index }) {
    const ref = useRef(null);

    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start end", "start center"],
    });

    const scale = useTransform(
        scrollYProgress,
        [0, 1],
        [0.95, 1]
    );

    return (
        <div
            className="sticky"
            style={{
                top: `${100 + index * 20}px`,
                zIndex: index + 1,
            }}
        >
            <motion.div
                ref={ref}
                style={{ scale }}
                className="mb-[10px]"
            >
                <div className="relative rounded-[32px] overflow-hidden shadow-2xl border border-slate-200 bg-gradient-to-br from-[#ffffff] via-[#eff6ff] to-[#dbeafe]">

                    <div className="grid lg:grid-cols-2">

                
                        {/* LEFT CONTENT */}
                        <div className="flex flex-col justify-center p-8 md:p-12 lg:p-16">


                            <h2 className="text-4xl  font-bold text-slate-900 leading-tight">
                                {useCaseItem.category}
                            </h2>

                            <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                                {useCaseItem.description}
                            </p>

                            <ul className="mt-8 space-y-2">
                                {useCaseItem.points.map((point, idx) => (
                                    <li
                                        key={idx}
                                        className="flex items-start gap-3"
                                    >
                                        <span className="mt-2 h-2 w-2 rounded-full bg-blue-600 shrink-0"></span>

                                        <span className="text-slate-700 text-lg">
                                            {point}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* RIGHT IMAGE */}
                        <div className="relative flex items-center justify-center  p-8 lg:p-12">
                            <img
                                src={useCaseItem.heroImage}
                                alt={useCaseItem.category}
                                className="w-full object-contain"
                            />
                        </div>

                    </div>
                </div>
            </motion.div>
        </div>
    );
}

export default function UseCase() {
    return (
        <section className="">

            {/* Heading */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-20"
            >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#daecfe] text-[#2563eb] text-sm font-semibold mb-4">
                    <i className="fas fa-briefcase" />
                    Industry Applications
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Use Cases
                </h2>
            </motion.div>

            {/* Sticky Cards */}
            <div className="max-w-7xl mx-auto px-6">
                {useCase.map((item, index) => (
                    <UseCaseCard
                        key={index}
                        useCaseItem={item}
                        index={index}
                    />
                ))}
            </div>

        </section>
    );
}
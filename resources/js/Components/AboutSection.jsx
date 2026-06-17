import React from "react";
import { Link } from '@inertiajs/react';

export default function AboutSection() {
    return (
        <section className="relative py-24 bg-white overflow-hidden">

            {/* BACKGROUND GLOWS */}
            {/* <div className="absolute -top-24 -left-24 w-[450px] h-[450px] bg-blue-400/20 blur-3xl rounded-full" />
            <div className="absolute -bottom-24 -right-24 w-[450px] h-[450px] bg-indigo-400/20 blur-3xl rounded-full" /> */}

            {/* SOFT BACKGROUND GRADIENT */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,#eef2ff,transparent_60%)]" />

            <div className="max-w-7xl mx-auto px-4 relative z-10">


                <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

                    {/* IMAGE */}
                    <div className="flex justify-center order-1 lg:order-1">
                        <div className="relative group">
                            <img
                                src="/assets/img/abt.png"
                                alt="about"
                                className="w-full max-w-md lg:max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                            />

                            {/* soft glow under image */}
                            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-3/4 h-10 bg-blue-400/20 blur-2xl rounded-full" />
                        </div>
                    </div>

                    {/* CONTENT */}
                    <div className="text-center lg:text-left order-2">

                        <h2 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                           BULK SMS {" "}
                            <span className="text-[#80aef7]">SHOP</span>
                        </h2>

                        <div className="mt-5 space-y-4 text-gray-600 leading-relaxed text-md font-medium sm:text-base text-justify">

                            <p>
                               Connection and Relation is the key to customer acquisition. Want to build a network but worried about budget constraints? Bulk SMS Shop offers you affordable solutions to get your brand noticed and maintain relations with your customers. Avail all the marketing solutions under one roof with our revolutionary messaging solutions.
                            </p>



                        </div>

                     

                        {/* BUTTON */}
                   <div className="mt-8">
                        <Link
                            href="/about-us"
                            className="
                                inline-flex items-center justify-center
                                px-6 sm:px-7 py-3
                                rounded-xl
                                bg-black text-white font-semibold
                                transition-all duration-200
                                hover:shadow-xl
                                active:scale-95
                                active:translate-y-[2px]
                            "
                        >
                            Know More →
                        </Link>
                    </div>

                    </div>

                </div>
            </div>
        </section>
    );
}

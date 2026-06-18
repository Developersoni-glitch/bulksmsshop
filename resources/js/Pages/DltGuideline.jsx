import React from "react";
import PageLayout from "@/Components/PageLayout";
import {
    FaCheckCircle,
    FaBuilding,
    FaFileAlt,
    FaIdCard,
    FaSms,
} from "react-icons/fa";

const DltGuideline=() => {
    const steps=[
        {
            icon: <FaBuilding />,
            title: "Register as Principal Entity",
            desc: "Register your business on a telecom operator's DLT platform with valid business documents and KYC.",
        },
        {
            icon: <FaIdCard />,
            title: "Header Registration",
            desc: "Register Sender IDs (Headers) that will be used for sending SMS and voice communications.",
        },
        {
            icon: <FaFileAlt />,
            title: "Template Approval",
            desc: "Submit and approve message templates before sending SMS campaigns.",
        },
        {
            icon: <FaSms />,
            title: "Start Sending SMS",
            desc: "Use approved headers and templates to send compliant SMS campaigns.",
        },
    ];

    return (
        <PageLayout>

            {/* Hero Section */}

            <section className="py-20 lg:py-20 bg-gradient-to-br from-blue-50 via-white to-cyan-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">

                        <div>
                            <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-100 bg-white text-blue-600 text-sm font-semibold shadow-sm">
                                TRAI Compliance Guide
                            </span>

                            <h1 className="mt-6 text-4xl md:text-6xl font-black leading-tight text-gray-900">
                                DLT Registration
                                <span className="block mt-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                                    Guidelines
                                </span>
                            </h1>

                            <p className="mt-2 text-lg text-gray-600 leading-8 max-w-2xl text-justify hyphens-auto">
                                Telecom Regulatory Authority of India (TRAI) introduced DLT
                                regulations to reduce spam, fraudulent communication and
                                improve customer privacy using Distributed Ledger Technology.
                            </p>

                            <div className="flex flex-wrap gap-4 mt-8">
                                <a
                                    href="https://www.vilpower.in"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-6 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                                >
                                    Register Now
                                </a>

                                <div className="px-6 py-3 rounded-xl border border-gray-200 bg-white font-medium">
                                    Service Charges ₹1,000 + GST
                                </div>
                            </div>
                        </div>

                        <div>
                            <img
                                src="/assets/img/DLT Guideline.png"
                                alt="DLT Registration"
                                className="w-full max-w-xl mx-auto"
                            />
                        </div>

                    </div>
                </div>
            </section>

            {/* About DLT */}

            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4">

                    <div className="text-center mb-14">
                        <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-100 bg-blue-50 text-blue-600 text-sm font-semibold">
                            About DLT
                        </span>

                        <h2 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900">
                            What is
                            <span className="text-blue-600"> DLT Registration?</span>
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-8">

                        <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
                            <h3 className="text-3xl font-bold text-gray-900 mb-4">
                                Why DLT Was Introduced
                            </h3>

                            <p className="text-gray-600 leading-8 text-justify hyphens-auto text-lg">
                                TRAI introduced the Telecom Commercial Communications
                                Customer Preference Regulations (TCCCPR 2018) to eliminate
                                spam messages, reduce fraud and create a transparent
                                communication ecosystem for businesses and consumers.
                            </p>

                            <ul className="mt-6 space-y-3 text-lg">
                                <li className="flex items-center gap-3 text-gray-700">
                                    <FaCheckCircle className="text-green-500 " />
                                    Prevent spam communications
                                </li>

                                <li className="flex items-center gap-3 text-gray-700">
                                    <FaCheckCircle className="text-green-500" />
                                    Improve customer privacy
                                </li>

                                <li className="flex items-center gap-3 text-gray-700">
                                    <FaCheckCircle className="text-green-500" />
                                    Reduce fraudulent messaging
                                </li>
                            </ul>
                        </div>

                        <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-3xl p-8 text-white">
                            <h3 className="text-3xl font-bold mb-4">
                                DLT Registration Includes
                            </h3>

                            <div className="space-y-5">

                                <div className="bg-white/10 rounded-2xl p-4 text-lg">
                                    <h4 className="font-semibold text-lg">
                                        Entity Registration
                                    </h4>
                                    <p className="text-blue-100 mt-2">
                                        Business verification using PAN, GST, TAN, CIN and KYC documents.
                                    </p>
                                </div>

                                <div className="bg-white/10 rounded-2xl p-4">
                                    <h4 className="font-semibold text-lg">
                                        Header Registration
                                    </h4>
                                    <p className="text-blue-100 mt-2">
                                        Registration of SMS and Voice Sender IDs.
                                    </p>
                                </div>

                                <div className="bg-white/10 rounded-2xl p-4">
                                    <h4 className="font-semibold text-lg">
                                        Template Registration
                                    </h4>
                                    <p className="text-blue-100 mt-2">
                                        Approval of message templates before campaign delivery.
                                    </p>
                                </div>

                            </div>
                        </div>

                    </div>

                </div>
            </section>


            <div className="max-w-7xl mx-auto px-4 mb-20">

                {/* Heading */}
                <div className="text-center mb-12">
                    <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-100 bg-blue-50 text-blue-600 text-sm font-semibold">
                        TRAI Guidelines
                    </span>

                    <h3 className="mt-4 text-4xl md:text-5xl font-extrabold text-gray-900">
                        DLT Registration{" "}
                        <span className="bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                            Platforms
                        </span>
                    </h3>

                    <p className="mt-4 text-gray-600 max-w-3xl mx-auto leading-7 text-lg">
                        TRAI permits major telecom operators in India to provide DLT (Distributed Ledger Technology) platforms.
                        You can register on any of the below platforms. <b>STPL, Airtel, and Jio are recommended</b> for faster approval.
                    </p>
                </div>

                {/* Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-md">

                    {[
                        { name: "Jio", link: "https://trueconnect.jio.com/#/", recommended: true },
                        { name: "Airtel", link: "https://dltconnect.airtel.in/", recommended: true },
                        { name: "VI (Vodafone Idea)", link: "https://www.vilpower.in/", recommended: true },
                        { name: "MTNL", link: "https://www.ucc-mtnl.in/", recommended: false },
                        { name: "BSNL", link: "https://www.ucc-bsnl.co.in/", recommended: false },
                        { name: "STPL", link: "https://smartping.live/entity/register-with", recommended: false },
                        { name: "Tata Teleservices", link: "https://www.tatatelebusiness.com/dlt-details/", recommended: false },
                    ].map((op, i) => (
                        <a
                            key={i}
                            href={op.link}
                            target="_blank"
                            rel="noreferrer"
                            className="group relative bg-white border-2 border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                        >

                            {/* Recommended badge */}
                            {op.recommended&&(
                                <span className="absolute top-4 right-4 text-xs bg-gradient-to-r from-green-500 to-emerald-500 text-white px-2 py-1 rounded-full font-semibold shadow">
                                    Recommended
                                </span>
                            )}

                            {/* Title */}
                            <h4 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition">
                                {op.name}
                            </h4>

                            {/* Description */}
                            <p className="mt-3 text-gray-600 leading-7 text-justify hyphens-auto">
                                Register your DLT account on <b>{op.name}</b> platform and complete TRAI compliance.
                            </p>

                            {/* Footer */}
                            <div className="mt-5 flex items-center justify-between">
                                <span className="text-xs text-gray-400">
                                    Click to register
                                </span>

                                <span className="text-sm font-semibold text-blue-600 group-hover:translate-x-1 transition flex items-center gap-1">
                                    Visit →
                                </span>
                            </div>

                        </a>
                    ))}

                </div>

            </div>

            {/* Registration Process */}

            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">

                    <div className="text-center mb-14">
                        <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-blue-100 bg-blue-50 text-blue-600 text-sm font-semibold">
                            Registration Process
                        </span>

                        <h2 className="mt-4 text-4xl md:text-5xl font-extrabold tracking-tight text-gray-900">
                            Simple Step <span className=" mt-2 bg-gradient-to-r from-blue-600 to-cyan-500 bg-clip-text text-transparent">
                                DLT Registration
                            </span>
                        </h2>
                    </div>


                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {steps.slice(0, 3).map((item, index) => (
                            <div
                                key={index}
                                className="group bg-white rounded-3xl p-8 border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                            >
                                <span className="text-blue-600 font-bold text-sm">
                                    STEP 0{index+1}
                                </span>

                                <div className="w-16 h-16 mt-5 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center text-2xl">
                                    {item.icon}
                                </div>

                                <h3 className="mt-6 text-2xl font-bold text-gray-900">
                                    {item.title}
                                </h3>

                                <p className="mt-2 text-gray-600 leading-7 text-justify hyphens-auto">
                                    {item.desc}
                                </p>
                            </div>
                        ))}

                    </div>

                </div>
            </section>


            {/* Required Documents */}

            <section className="py-20 max-w-7xl mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-black">
                        Required Documents
                    </h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-center">

                    <div className="bg-blue-50 rounded-3xl p-6">
                        <h3 className="font-bold text-xl">
                            PAN Card
                        </h3>
                    </div>

                    <div className="bg-blue-50 rounded-3xl p-6">
                        <h3 className="font-bold text-xl">
                            GST / TAN
                        </h3>
                    </div>

                    <div className="bg-blue-50 rounded-3xl p-6">
                        <h3 className="font-bold text-xl">
                            Authorization Letter
                        </h3>
                    </div>

                    <div className="bg-blue-50 rounded-3xl p-6">
                        <h3 className="font-bold text-xl">
                            ₹5900 Registration Fee
                        </h3>
                    </div>

                </div>
            </section>

            {/* Telemarketer ID */}

            <section className="pb-20 max-w-7xl mx-auto px-4">
                <div className="bg-blue-200 rounded-[32px] p-10 text-center text-black">

                    <p className="text-black uppercase tracking-widest">
                        Telemarketer ID
                    </p>

                    <h2 className="mt-4 text-4xl md:text-5xl font-black">
                        110200001281
                    </h2>

                    <p className="mt-4 text-black">
                        SMS DEALS INC
                    </p>

                </div>
            </section>

        </PageLayout>
    );
};

export default DltGuideline;

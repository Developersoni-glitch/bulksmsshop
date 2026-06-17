import React from "react";
import PageLayout from "@/Components/PageLayout";
import {
    Database,
    Phone,
    Mail,
    ShoppingCart,
    CreditCard,
    FolderOpen,
    BarChart3,
    Workflow,
    CheckCircle2,
    ArrowRight,
    Zap,
    Link2,
    Calendar
} from "lucide-react";

export default function Integrations() {

    const integrations=[
        {
            image: "/assets/img/shopyify.png",
            title: "Shopify",
            description:
                "Connect Shopify with your communication platform to automate order updates, abandoned cart reminders, shipping notifications, and customer engagement campaigns.",
        },
        {
            image: "/assets/img/moeg.jpg",
            title: "MoEngage",
            description:
                "Integrate MoEngage to create personalized customer journeys, automate campaigns, track user behavior, and improve customer retention across channels.",
        },
        {
            image: "/assets/img/jhocrm.jpg",
            title: "Zoho CRM",
            description:
                "Synchronize leads, contacts, customer interactions, and sales activities with Zoho CRM to improve team productivity and customer relationship management.",
        },
        {
            image: "/assets/img/claver.jpg",
            title: "CleverTap",
            description:
                "Connect CleverTap to automate user engagement, push notifications, customer segmentation, analytics, and personalized marketing campaigns.",
        },
    ];

    const features=[
        {
            icon: Workflow,
            title: "Unified Customer Journey",
            desc: "Connect your CRM, WhatsApp, Email and Telephony systems to create a seamless customer experience across every touchpoint.",
        },
        {
            icon: Database,
            title: "Centralized Data Management",
            desc: "Automatically sync leads, contacts, conversations and customer information across all connected platforms.",
        },
        {
            icon: BarChart3,
            title: "Advanced Analytics",
            desc: "Track customer interactions, campaign performance and operational metrics from a single dashboard.",
        },
    ];

    return (
        <PageLayout>

            <section className="relative overflow-hidden bg-gradient-to-br from-[#e0fbfe] via-white to-[#dff7ff] py-24 ">

                {/* Background Blobs */}
                <div className="absolute inset-0 overflow-hidden">

                    <div className="absolute -left-20 top-0 h-[400px] w-[400px] rounded-full bg-cyan-300/40 blur-[120px] animate-pulse"></div>

                    <div className="absolute right-0 top-20 h-[500px] w-[500px] rounded-full bg-sky-300/30 blur-[150px] float-animation"></div>

                    <div className="absolute left-1/3 bottom-10 h-[300px] w-[300px] rounded-full bg-blue-200/40 blur-[120px] float-animation"></div>

                </div>

                {/* Grid */}
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage: `
            linear-gradient(#0891b2 1px, transparent 1px),
            linear-gradient(to right, #0891b2 1px, transparent 1px)
        `,
                        backgroundSize: "60px 60px",
                    }}
                />

                <div className="relative z-10 max-w-7xl mx-auto px-4">

                    <div className="max-w-5xl mx-auto text-center">

                        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-5 py-2 text-sm font-medium text-cyan-700 backdrop-blur-xl shadow-md">
                            <Zap size={16} />
                            Ready To Go Integrations
                        </div>

                        <h1 className="mt-8 text-[30px] md:text-[65px]  font-black leading-tight text-slate-900">

                            Connect Your Business <span className=" leading-[1.2] pb-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-sky-500 bg-clip-text text-transparent">
                                With Our Native Integrations
                            </span>

                        </h1>

                        <p className="mt-8 max-w-3xl mx-auto text-lg md:text-xl leading-8 text-slate-600">
                            Integrate CRM, Telephony, WhatsApp Business API,
                            Email, E-Commerce Platforms, Payment Gateways
                            and Productivity Tools to automate workflows
                            and improve customer engagement.
                        </p>



                    </div>

                </div>

                {/* Bottom Wave */}
                <div className="absolute bottom-0 left-0 w-full">

                    <svg
                        viewBox="0 0 1440 320"
                        preserveAspectRatio="none"
                        className="block h-[120px] w-full"
                    >
                        <path
                            fill="#ffffff"
                            d="M0,224L80,208C160,192,320,160,480,170.7C640,181,800,235,960,240C1120,245,1280,203,1360,181.3L1440,160L1440,320L0,320Z"
                        />
                    </svg>

                </div>

            </section>



            {/* Integration Cards */}
            <section className="py-24 bg-[#f8f9fb]">

                <div className="max-w-7xl mx-auto px-4">

                    <div className="text-center mb-16">

                        <span className="inline-block px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-medium">
                            Native Integrations
                        </span>

                        <h2 className="mt-5 text-4xl md:text-5xl font-bold text-slate-900">
                            Connect Your Favorite Tools
                        </h2>

                        <p className="mt-5 max-w-2xl mx-auto text-slate-500 text-lg">
                            Easily integrate with CRM, Telephony, Email,
                            E-Commerce, Payment Gateways and many more business tools.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

                        {integrations.map((integration, index) => (

                            <div
                                key={index}
                                className="
                    group
                    relative
                    overflow-hidden
                    rounded-[28px]
                    border
                    border-gray-200
                    bg-white
                    p-8
                    min-h-[320px]
                    transition-all
                    duration-500
                    hover:-translate-y-2
                    hover:shadow-[0_20px_50px_rgba(0,0,0,0.08)]
                    "
                            >

                                {/* Decorative Shape */}
                                <div className="absolute top-12 right-10 h-14 w-14 rounded-2xl bg-blue-50 rotate-12 group-hover:rotate-45 transition duration-500"></div>

                                {/* Logo */}
                                <div className="relative z-10 mb-8">

                                    <div className="flex h-20 w-[140px] items-center justify-center rounded-3xl ">

                                        <img
                                            src={integration.image}
                                            alt={integration.title}
                                            className="h-[200px] w-auto object-contain"
                                        />

                                    </div>

                                </div>

                                {/* Title */}
                                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                                    {integration.title}
                                </h3>

                                {/* Description */}
                                <p className="text-slate-600 leading-7 text-sm">
                                    {integration.description}
                                </p>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* How It Works */}
            <section className="relative py-24 bg-gradient-to-b from-white via-cyan-50/30 to-white overflow-hidden">

                {/* Background Blur */}
                <div className="absolute top-0 left-0 h-96 w-96 bg-cyan-200/30 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-0 right-0 h-96 w-96 bg-blue-200/30 blur-[120px] rounded-full"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">

                    <div className="text-center mb-20">

                        <span className="inline-flex items-center px-5 py-2 rounded-full bg-cyan-100 text-cyan-700 font-medium">
                            Simple Process
                        </span>

                        <h2 className="mt-6 text-4xl md:text-5xl font-bold text-slate-900">
                            How It Works
                        </h2>

                        <p className="mt-5 text-slate-600 max-w-2xl mx-auto text-lg leading-8">
                            Connect your business applications, synchronize customer
                            data and automate workflows without any complex setup.
                        </p>

                    </div>

                    <div className="grid md:grid-cols-3 gap-8">

                        {[
                            {
                                title: "Connect Platforms",
                                desc: "Integrate CRM, WhatsApp, Email, Telephony and other business tools securely.",
                                icon: Link2,
                                step: "01",
                            },
                            {
                                title: "Sync Data",
                                desc: "Automatically synchronize leads, contacts and customer conversations.",
                                icon: Database,
                                step: "02",
                            },
                            {
                                title: "Automate Workflows",
                                desc: "Trigger campaigns, alerts and business actions in real-time.",
                                icon: Workflow,
                                step: "03",
                            },
                        ].map((item, index) => {
                            const Icon=item.icon;

                            return (
                                <div
                                    key={index}
                                    className="
                        group
                        relative
                        overflow-hidden
                        rounded-[30px]
                        border
                        border-slate-200
                        bg-white
                        p-10
                        shadow-sm
                        hover:shadow-2xl
                        hover:-translate-y-2
                        transition-all
                        duration-500
                        "
                                >

                                    {/* Step Number */}
                                    <div className="absolute right-6 top-4 text-7xl font-black text-slate-100">
                                        {item.step}
                                    </div>

                                    {/* Icon */}
                                    <div
                                        className="
                            relative
                            z-10
                            mb-8
                            flex
                            h-[65px]
                            w-[65px]
                            items-center
                            justify-center
                            rounded-3xl
                            bg-gradient-to-br
                            from-cyan-500
                            to-blue-600
                            shadow-lg
                            "
                                    >
                                        <Icon
                                            size={34}
                                            className="text-white"
                                        />
                                    </div>

                                    <h3 className="relative z-10 text-2xl font-bold text-slate-900">
                                        {item.title}
                                    </h3>

                                    <p className="relative z-10 mt-5 text-slate-600 leading-8">
                                        {item.desc}
                                    </p>

                                </div>
                            );
                        })}

                    </div>

                </div>

            </section>


            {/* Popular Use Cases */}
            <section className="pb-24 pt-15 bg-white">

                <div className="max-w-7xl mx-auto px-4">

                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
                            Popular Use Cases
                        </h2>
                        <p className="mt-5 text-slate-600 max-w-2xl mx-auto">
                            Real-world automation scenarios you can implement instantly.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

                        {[
                            {
                                title: "OTP Authentication",
                                desc: "Send instant verification codes during login and registration.",
                                icon: Phone,
                            },
                            {
                                title: "Order Updates",
                                desc: "Automatically notify customers about order confirmations, shipping, and delivery.",
                                icon: ShoppingCart,
                            },
                            {
                                title: "Appointment Reminders",
                                desc: "Reduce no-shows with automated reminders.",
                                icon: Calendar,
                            },
                            {
                                title: "Lead Follow-Ups",
                                desc: "Trigger messages instantly when a lead submits a form.",
                                icon: Workflow,
                            },
                            {
                                title: "Payment Alerts",
                                desc: "Notify customers about invoices, due dates, and successful payments.",
                                icon: CreditCard,
                            },
                            {
                                title: "Customer Support Updates",
                                desc: "Keep users informed about ticket status and resolutions.",
                                icon: Mail,
                            },
                        ].map((item, i) => {
                            const Icon=item.icon;

                            return (
                                <div
                                    key={i}
                                    className="p-8 rounded-2xl border bg-slate-50 hover:shadow-xl hover:-translate-y-1 transition"
                                >

                                    <div className="flex items-center gap-3 mb-4">

                                        <div className="h-10 w-10 flex items-center justify-center rounded-xl bg-blue-100 text-blue-600">

                                            <Icon size={20} />

                                        </div>

                                        <h3 className="text-xl font-bold text-slate-900">
                                            {item.title}
                                        </h3>

                                    </div>

                                    <p className="text-slate-600">
                                        {item.desc}
                                    </p>

                                </div>
                            );
                        })}

                    </div>

                </div>

            </section>


            {/* Why Choose Us */}
            <section className="pt-10 pb-15 bg-gradient-to-br from-slate-50 to-white">

                <div className="max-w-7xl mx-auto px-4 text-center">

                    <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
                        Why Choose Us?
                    </h2>

                    <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {[
                            "Enterprise-Grade Security",
                            "High Delivery Rates",
                            "Scalable Infrastructure",
                            "Dedicated Support Team",
                            "Easy Onboarding",
                            "Reliable Uptime",
                        ].map((item, i) => (
                            <div key={i} className="p-6 bg-white border rounded-2xl shadow-sm hover:shadow-md transition">
                                <CheckCircle2 className="text-green-500 mx-auto mb-3" />
                                <p className="font-semibold text-slate-800">{item}</p>
                            </div>
                        ))}

                    </div>

                </div>

            </section>


            {/* FAQ Section */}
            <section className="py-24 bg-white">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-14">
                        <h2 className="text-4xl md:text-5xl font-bold text-slate-900">
                            Frequently Asked Questions
                        </h2>
                    </div>

                    <div className="space-y-6">

                        {[
                            {
                                q: "Do I need coding knowledge to use native integrations?",
                                a: "Most integrations can be configured without extensive technical expertise."
                            },
                            {
                                q: "Can I integrate multiple systems simultaneously?",
                                a: "Yes, multiple business applications can be connected."
                            },
                            {
                                q: "Do you provide API support?",
                                a: "Yes, comprehensive APIs and documentation are available."
                            },
                            {
                                q: "How secure are the integrations?",
                                a: "All integrations use secure authentication and encrypted communication."
                            },
                            {
                                q: "Can I automate OTP and transactional messages?",
                                a: "Yes, automated workflows can be configured for both."
                            },
                        ].map((item, i) => (
                            <div key={i} className="border rounded-2xl p-6 bg-slate-50">
                                <h3 className="font-bold text-slate-900">{item.q}</h3>
                                <p className="mt-2 text-slate-600">{item.a}</p>
                            </div>
                        ))}

                    </div>

                </div>

            </section>


        </PageLayout>
    );
}

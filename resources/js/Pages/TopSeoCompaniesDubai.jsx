import PageLayout from '@/Components/PageLayout';
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function TopSeoCompaniesDubai() {
    return (
        <PageLayout title="Top SEO Companies Dubai">

          
            {/* INTRO SECTION */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4 text-center">

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Best SEO Services in <span className="text-orange-500">Dubai (UAE)</span>
                    </h2>

                    <p className="text-gray-600 max-w-3xl mx-auto">
                        We provide result-driven SEO solutions in Dubai that help businesses improve rankings,
                        increase organic traffic, and grow online visibility in the competitive UAE market.
                    </p>

                    {/* FEATURES */}
                    <div className="grid md:grid-cols-3 gap-6 mt-12 text-left">

                        {[
                            {
                                title: "Proven SEO Results",
                                desc: "We deliver measurable SEO growth for businesses in Dubai."
                            },
                            {
                                title: "Transparent Reporting",
                                desc: "Weekly reports with full performance tracking."
                            },
                            {
                                title: "Custom SEO Strategy",
                                desc: "No templates — only tailored strategies for your business."
                            },
                            {
                                title: "Expert SEO Team",
                                desc: "Dedicated professionals focused on your success."
                            },
                            {
                                title: "Affordable Packages",
                                desc: "High-quality SEO services at competitive pricing."
                            },
                            {
                                title: "Long-Term Growth",
                                desc: "Sustainable SEO for long-lasting results."
                            }
                        ].map((item, i) => (
                            <div key={i} className="p-6 bg-gray-50 border rounded-xl hover:shadow-lg transition">
                                <h3 className="font-semibold text-lg mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-gray-600">
                                    {item.desc}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* APPROACH SECTION */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-6xl mx-auto px-4 text-center">

                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Our SEO Approach
                    </h2>

                    <p className="text-gray-600 mb-10">
                        A structured SEO process designed for maximum ranking improvement.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 text-left">

                        {[
                            {
                                title: "Keyword Research",
                                desc: "Finding high-value keywords for Dubai market."
                            },
                            {
                                title: "On-Page SEO",
                                desc: "Optimizing content, meta tags and structure."
                            },
                            {
                                title: "Technical SEO",
                                desc: "Improving speed, indexing and mobile usability."
                            },
                            {
                                title: "Link Building",
                                desc: "High authority backlinks for ranking boost."
                            },
                            {
                                title: "Local SEO",
                                desc: "Rank your business in Dubai local searches."
                            },
                            {
                                title: "Content Marketing",
                                desc: "SEO-friendly content that drives conversions."
                            }
                        ].map((item, i) => (
                            <div key={i} className="p-6 bg-white border rounded-xl shadow-sm">
                                <h3 className="font-semibold text-lg mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-sm text-gray-600">
                                    {item.desc}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* CTA SECTION */}
            <section className="py-20 bg-blue-600 text-white text-center">
                <h2 className="text-3xl md:text-4xl font-bold">
                    Grow Your Business in Dubai
                </h2>

                <p className="mt-3 text-white/80">
                    Let’s boost your rankings with powerful SEO strategies.
                </p>

                <button className="mt-6 px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition">
                    Get Free Consultation
                </button>
            </section>

        </PageLayout>
    );
}
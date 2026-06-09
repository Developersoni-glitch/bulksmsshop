import PageLayout from '@/Components/PageLayout';
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function TopSeoCompaniesCanada() {
    return (
        <PageLayout title="Top SEO Company in Canada">

           

            {/* INTRO SECTION */}
            <section className="py-20 bg-white">
                <div className="max-w-6xl mx-auto px-4">

                    <h2 className="text-3xl md:text-4xl font-bold mb-6">
                        SEO <span className="text-orange-500">Services in Canada</span>
                    </h2>

                    <p className="text-gray-600 leading-relaxed">
                        Welcome to G Tech Web Marketing – your trusted SEO partner in Canada.
                        We deliver result-driven SEO strategies that improve rankings, boost traffic,
                        and generate high-quality leads for your business.
                    </p>

                    {/* FEATURES GRID */}
                    <div className="grid md:grid-cols-3 gap-6 mt-12">

                        {[
                            {
                                title: "Proven Track Record",
                                desc: "We have successfully delivered SEO results across multiple industries."
                            },
                            {
                                title: "Transparent Reporting",
                                desc: "Clear weekly reports with complete performance insights."
                            },
                            {
                                title: "Custom Strategy",
                                desc: "No templates — only tailored SEO strategies for your business."
                            },
                            {
                                title: "Dedicated Experts",
                                desc: "Experienced SEO professionals focused on your growth."
                            },
                            {
                                title: "Affordable SEO",
                                desc: "High-quality SEO services at competitive pricing."
                            },
                            {
                                title: "Long-Term Results",
                                desc: "Sustainable SEO strategies for long-lasting growth."
                            }
                        ].map((item, i) => (
                            <div
                                key={i}
                                className="p-6 rounded-xl border bg-gray-50 hover:shadow-lg transition"
                            >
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
                        A proven step-by-step SEO strategy that delivers long-term organic growth.
                    </p>

                    <div className="grid md:grid-cols-2 gap-8 text-left">

                        {[
                            {
                                title: "Keyword Research & Optimization",
                                desc: "Finding high-value keywords to drive targeted traffic."
                            },
                            {
                                title: "On-Page SEO",
                                desc: "Optimizing content, meta tags, images, and structure."
                            },
                            {
                                title: "Technical SEO",
                                desc: "Improving speed, indexing, and mobile performance."
                            },
                            {
                                title: "Link Building",
                                desc: "High-quality backlinks to increase domain authority."
                            },
                            {
                                title: "Local SEO",
                                desc: "Ranking your business in local Google search results."
                            },
                            {
                                title: "Content Strategy",
                                desc: "SEO-friendly content that converts visitors into customers."
                            }
                        ].map((item, i) => (
                            <div key={i} className="p-6 bg-white rounded-xl shadow-sm border">
                                <h3 className="font-semibold text-lg mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-gray-600 text-sm">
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
                    Want to Rank #1 on Google?
                </h2>

                <p className="mt-3 text-white/80">
                    Let’s grow your business with powerful SEO strategies.
                </p>

                <button className="mt-6 px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition">
                    Get Free Consultation
                </button>
            </section>

        </PageLayout>
    );
}
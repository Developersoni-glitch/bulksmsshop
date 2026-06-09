import PageLayout from '@/Components/PageLayout';
import "@fortawesome/fontawesome-free/css/all.min.css";

const projects = [
    {
        title: "E-Commerce Website Development",
        desc: "Built a high-performance online store with payment gateway and admin dashboard.",
        img: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800",
        tag: "Web Development"
    },
    {
        title: "Digital Marketing Campaign",
        desc: "Successfully generated 10K+ leads using targeted ads and SEO strategies.",
        img: "https://images.unsplash.com/photo-1557838923-2985c318be48?w=800",
        tag: "Marketing"
    },
    {
        title: "Lead Generation System",
        desc: "Automated lead system for real-time customer acquisition and tracking.",
        img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800",
        tag: "Leads"
    },
    {
        title: "WordPress Website Design",
        desc: "Modern responsive WordPress website with custom theme and speed optimization.",
        img: "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?w=800",
        tag: "Design"
    },
    {
        title: "CRM Dashboard System",
        desc: "Developed custom CRM dashboard for managing clients and sales pipeline.",
        img: "https://images.unsplash.com/photo-1556741533-f6acd647d2fb?w=800",
        tag: "Software"
    },
    {
        title: "Brand Awareness Campaign",
        desc: "Helped brands increase visibility through social media & SMS campaigns.",
        img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
        tag: "Branding"
    },
];

export default function Ourproject() {
    return (
        <PageLayout title="Our Projects">

            {/* HERO */}
            <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                    Our <span className="text-blue-600">Projects</span>
                </h1>
                <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                    Explore our portfolio of successful digital solutions, websites and marketing campaigns.
                </p>
            </section>

            {/* GRID */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition border border-gray-100"
                        >

                            {/* IMAGE */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={project.img}
                                    alt={project.title}
                                    className="w-full h-56 object-cover group-hover:scale-110 transition duration-500"
                                />

                                <span className="absolute top-3 left-3 bg-blue-600 text-white text-xs px-3 py-1 rounded-full">
                                    {project.tag}
                                </span>
                            </div>

                            {/* CONTENT */}
                            <div className="p-5">
                                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition">
                                    {project.title}
                                </h3>

                                <p className="text-gray-600 text-sm mt-2">
                                    {project.desc}
                                </p>

                                <button className="mt-4 text-sm text-blue-600 font-medium hover:underline">
                                    View Details →
                                </button>
                            </div>

                        </div>
                    ))}

                </div>
            </section>

            {/* CTA */}
            <section className="py-20 bg-blue-600 text-white text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Have a Project in Mind?
                </h2>
                <p className="mb-6 text-white/80">
                    Let’s build something amazing together 
                </p>
                <button className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition">
                    Contact Us
                </button>
            </section>

        </PageLayout>
    );
}
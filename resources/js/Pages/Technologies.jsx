import PageLayout from '@/Components/PageLayout';

export default function Technologies() {

    const techStack = [
        {
            icon: "fas fa-code",
            title: "Frontend Technologies",
            desc: "React, Next.js, Vue.js, Tailwind CSS for modern UI development."
        },
        {
            icon: "fas fa-server",
            title: "Backend Development",
            desc: "Laravel, Node.js, PHP, Django for scalable backend systems."
        },
        {
            icon: "fas fa-database",
            title: "Databases",
            desc: "MySQL, MongoDB, PostgreSQL for structured and flexible data storage."
        },
        {
            icon: "fas fa-cloud",
            title: "Cloud & Hosting",
            desc: "AWS, DigitalOcean, cPanel hosting for secure deployment."
        },
        {
            icon: "fas fa-shield-alt",
            title: "Security",
            desc: "SSL, data encryption, secure APIs and firewall protection systems."
        },
        {
            icon: "fas fa-robot",
            title: "AI & Automation",
            desc: "AI chatbots, automation tools, and smart marketing integrations."
        }
    ];

    return (
        <PageLayout title="Technologies">

            {/* HERO */}
            <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-blue-50 text-center">

                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Our <span className="text-blue-600">Technologies</span>
                </h1>

                <div className="w-24 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>

                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    We use cutting-edge technologies to build scalable, secure and high-performance digital solutions for modern businesses.
                </p>

            </section>

            {/* TECH GRID */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">

                    {techStack.map((item, index) => (
                        <div
                            key={index}
                            className="group p-6 rounded-2xl border bg-gray-50 hover:bg-blue-600 hover:text-white transition-all duration-300 hover:shadow-2xl"
                        >
                            <div className="mb-4">
                                <i className={`${item.icon} text-3xl text-blue-600 group-hover:text-white`}></i>
                            </div>

                            <h3 className="text-xl font-semibold mb-2">
                                {item.title}
                            </h3>

                            <p className="text-sm text-gray-600 group-hover:text-white/90">
                                {item.desc}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

            {/* EXTRA INFO SECTION */}
            <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-center">

                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    Modern Tech Stack = Better Results 
                </h2>

                <p className="max-w-2xl mx-auto text-white/80">
                    We continuously upgrade our technologies to deliver faster, safer and more scalable solutions for your business growth.
                </p>

            </section>

        </PageLayout>
    );
}
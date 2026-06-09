import PageLayout from '@/Components/PageLayout';

const teamMembers = [
    {
        name: "Manish Mehra",
        role: "MD / CEO",
        img: "https://www.gtechwebmarketing.com/storage/1589447211829.png",
        link: "https://www.linkedin.com/in/m2manish/"
    },
    {
        name: "Kamal Chauhan",
        role: "Senior Sales Manager",
        img: "https://www.gtechwebmarketing.com/storage/1597527782782.png",
        link: "https://www.linkedin.com/in/kamal-chauhan-807202144/"
    },
    {
        name: "Abhishek Kumar",
        role: "Team Leader (IT)",
        img: "https://www.gtechwebmarketing.com/storage/269913366-4664254500294922-6459049189997711672-n-2.jpg",
        link: "https://www.linkedin.com/in/abhishek-kumar-9647b958/"
    },
    {
        name: "Shilpa Ghosh",
        role: "HR / DLT",
        img: "https://www.gtechwebmarketing.com/storage/1647340885369.jpg",
        link: "https://www.linkedin.com/in/shilpa-ghosh-8662a7184/"
    },
];

export default function Team() {
    return (
        <PageLayout title="Our Team">

            {/* HERO */}
            <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-center">
                <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
                    Our <span className="text-blue-600">Team</span>
                </h1>

                <p className="text-gray-600 max-w-3xl mx-auto text-lg">
                    Meet the talented professionals behind G Tech who bring creativity,
                    expertise and passion to every project.
                </p>
            </section>

            {/* TEAM GRID */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">

                    {teamMembers.map((member, index) => (
                        <div
                            key={index}
                            className="group bg-white rounded-2xl shadow-md hover:shadow-2xl transition duration-300 overflow-hidden border border-gray-100"
                        >

                            {/* IMAGE */}
                            <div className="relative overflow-hidden">
                                <img
                                    src={member.img}
                                    alt={member.name}
                                    className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
                                />

                                {/* overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition"></div>
                            </div>

                            {/* CONTENT */}
                            <div className="p-5 text-center">
                                <h3 className="text-xl font-bold text-gray-900">
                                    {member.name}
                                </h3>

                                <p className="text-blue-600 font-medium text-sm mt-1">
                                    {member.role}
                                </p>

                                <a
                                    href={member.link}
                                    target="_blank"
                                    className="inline-block mt-4 text-sm text-gray-500 hover:text-blue-600 transition"
                                >
                                    View Profile →
                                </a>
                            </div>

                        </div>
                    ))}

                </div>
            </section>

            {/* FEATURES */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">

                    {[
                        {
                            title: "Expert Strategy",
                            desc: "Tailored solutions designed to meet your business goals."
                        },
                        {
                            title: "Result Driven",
                            desc: "We focus on measurable ROI and growth results."
                        },
                        {
                            title: "24/7 Support",
                            desc: "Dedicated team available anytime for assistance."
                        }
                    ].map((item, i) => (
                        <div
                            key={i}
                            className="p-6 bg-white rounded-2xl shadow hover:shadow-xl transition"
                        >
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {item.title}
                            </h3>
                            <p className="text-gray-600 text-sm">
                                {item.desc}
                            </p>
                        </div>
                    ))}

                </div>
            </section>

        </PageLayout>
    );
}
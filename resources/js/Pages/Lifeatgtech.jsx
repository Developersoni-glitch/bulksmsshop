import PageLayout from '@/Components/PageLayout';

export default function Lifeatgtech() {

    const galleries = [
        {
            title: "Birthday's",
            img: "https://www.gtechwebmarketing.com/storage/bdayabhi.png",
            link: "https://www.gtechwebmarketing.com/galleries/happy-birthday"
        },
        {
            title: "Festivals",
            img: "https://www.gtechwebmarketing.com/storage/festival/diwali-1-1-2.jpeg",
            link: "https://www.gtechwebmarketing.com/galleries/festivals"
        },
        {
            title: "Professional Events",
            img: "https://www.gtechwebmarketing.com/storage/downloads/proff.jpg",
            link: "https://www.gtechwebmarketing.com/galleries/professional-events"
        },
        {
            title: "Team Bonding Events",
            img: "https://www.gtechwebmarketing.com/storage/team-bonding-events/20241223-183652-1.jpg",
            link: "https://www.gtechwebmarketing.com/galleries/team-bonding-events"
        },
        {
            title: "Outdoor Excursions",
            img: "https://www.gtechwebmarketing.com/storage/downloads/whatsapp-image-2024-10-01-at-150510.jpeg",
            link: "https://www.gtechwebmarketing.com/galleries/outdoor-excursions"
        }
    ];

    return (
        <PageLayout title="Life @ Gtech">

            {/* HERO */}
            <section className="py-20 bg-gradient-to-br from-blue-50 via-white to-indigo-50 text-center">

                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                    Life @ <span className="text-blue-600">Gtech</span>
                </h1>

                <div className="w-24 h-1 bg-blue-600 mx-auto mb-6 rounded-full"></div>

                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    Discover our culture, celebrations, events, and the joyful environment that makes G Tech a great workplace.
                </p>

            </section>

            {/* GALLERY SECTION (UPDATED LIKE YOUR HTML) */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 grid sm:grid-cols-2 md:grid-cols-3 gap-8">

                    {galleries.map((item, index) => (
                        <a
                            key={index}
                            href={item.link}
                            target="_blank"
                            className="group relative rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition"
                        >

                            {/* IMAGE */}
                            <img
                                src={item.img}
                                alt={item.title}
                                className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
                            />

                            {/* OVERLAY */}
                            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition"></div>

                            {/* TITLE */}
                            <div className="absolute bottom-0 w-full p-4 text-center">
                                <h2 className="text-white text-lg font-semibold group-hover:text-blue-300 transition">
                                    {item.title}
                                </h2>
                            </div>

                        </a>
                    ))}

                </div>
            </section>

        </PageLayout>
    );
}
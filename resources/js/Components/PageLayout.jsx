import { Head, usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import Breadcrumb from "@/Components/Breadcrumb";
import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function PageLayout({
    title,
    description,
    keywords,
    children,
}) {
    const { seo, websiteSettings } = usePage().props;

    // Inertia URL (correct way)
    const { url = "/" } = usePage();

    const cleanUrl = url || "/";

    // Home page check
    const isHomePage = cleanUrl === "/";

    // Page key for SEO map
    const pageKey = cleanUrl.split("/")[1] || "home";

    // SEO for current page
    const pageSeo = seo?.[pageKey];

    // Scroll button state
    const [showScroll, setShowScroll] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setShowScroll(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    // Breadcrumb hide pages
    const hideBreadcrumbPages = [
        "/dashboard",
        "/orders",
        "/billing",
        "/profile",
        "/bulk-sms"
    ];

    const shouldHideBreadcrumb =
        isHomePage || hideBreadcrumbPages.includes(cleanUrl);

    // SEO fallback system
    const metaTitle =
        title ||
        pageSeo?.meta_title ||
        websiteSettings?.meta_title ||
        websiteSettings?.site_name;

    const metaDescription =
        description ||
        pageSeo?.meta_description ||
        websiteSettings?.meta_description;

    const metaKeywords =
        keywords ||
        pageSeo?.meta_keywords ||
        websiteSettings?.meta_keywords;



    return (
        <>
            <Head title={metaTitle}>
                <meta name="description" content={metaDescription} />
                <meta name="keywords" content={metaKeywords} />

                {/* OG TAGS */}
                <meta property="og:title" content={metaTitle} />
                <meta property="og:description" content={metaDescription} />
                <meta property="og:url" content={cleanUrl} />

                <meta
                    property="og:image"
                    content={
                        websiteSettings?.logo
                            ? `/storage/${websiteSettings.logo}`
                            : "/assets/img/logo.png"
                    }
                />

                {/* FAVICON */}
                <link
                    rel="icon"
                    href={
                        websiteSettings?.favicon
                            ? `/storage/${websiteSettings.favicon}`
                            : "/favicon.ico"
                    }
                />
            </Head>

            <div className="min-h-screen bg-white text-black">
                <Navbar />

                {/* Breadcrumb */}
                {!shouldHideBreadcrumb && (
                    <div className="border-b bg-gray-50">
                        <div className="mx-auto max-w-7xl px-4 py-3">
                            <Breadcrumb />
                        </div>
                    </div>
                )}

                <main>{children}</main>

                <Footer />

                {/* SCROLL TO TOP */}
                <button
                    onClick={scrollToTop}
                    className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-all duration-500 hover:scale-110 ${
                        showScroll
                            ? "translate-y-0 opacity-100"
                            : "pointer-events-none translate-y-10 opacity-0"
                    }`}
                >
                    <ChevronUp size={26} />
                </button>
            </div>
        </>
    );
}
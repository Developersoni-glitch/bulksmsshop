import { Head, usePage } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import Breadcrumb from "@/Components/Breadcrumb";
import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";

export default function PageLayout({ title, children }) {

    const { url }=usePage();

    // Home page check
    const isHomePage=url==="/";

    // Scroll Button State
    const [showScroll, setShowScroll]=useState(false);

    useEffect(() => {
        const handleScroll=() => {
            if (window.scrollY>300) {
                setShowScroll(true);
            } else {
                setShowScroll(false);
            }
        };

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);

    }, []);

    // Scroll To Top
    const scrollToTop=() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

const hideBreadcrumbPages = ['/dashboard', '/orders','/billing','/profile'];

const shouldHideBreadcrumb =
    isHomePage || hideBreadcrumbPages.includes(window.location.pathname);

    return (
        <>
            <Head title={title} />

            <div className="min-h-screen bg-white text-black">

                <Navbar />

                {/* Breadcrumb Hide on Home Page */}
                    {!shouldHideBreadcrumb && (
                    <div className="border-b bg-gray-50">
                        <div className="mx-auto max-w-7xl px-4 py-3">
                            <Breadcrumb />
                        </div>
                    </div>
                )}

                <main>
                    {children}
                </main>

                {/* <CTA /> */}

                <Footer />

                {/* SCROLL TO TOP BUTTON */}
                <button
                    onClick={scrollToTop}
                    className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_10px_30px_rgba(0,0,0,0.2)] transition-all duration-500 hover:scale-110 ${showScroll
                        ? "translate-y-0 opacity-100"
                        :"pointer-events-none translate-y-10 opacity-0"
                        }`}
                >
                    <ChevronUp size={26} />
                </button>

            </div>
        </>
    );
}

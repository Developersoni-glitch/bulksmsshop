import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { useState, useEffect } from "react";
import FullPageLoader from "./Components/FullPageLoader";

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title}`,

    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),

    setup({ el, App, props }) {
        const root = createRoot(el);

        function MainApp() {
            const [loading, setLoading] = useState(true);

            useEffect(() => {
                if (document.readyState === 'complete') {
                    setLoading(false);
                } else {
                    const handleLoad = () => setLoading(false);

                    window.addEventListener('load', handleLoad);

                    return () => {
                        window.removeEventListener('load', handleLoad);
                    };
                }
            }, []);

            return loading ? (
                <FullPageLoader />
            ) : (
                <>
                    <App {...props} />

                    {/* ========================= */}
                    {/* WHATSAPP FLOAT BUTTON */}
                    {/* ========================= */}
                    <a
                        href="https://wa.me/9999107492"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="fixed bottom-6 left-[90px] z-50 group"
                    >
                        {/* Pulse ring animation */}
                        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75 animate-ping"></span>

                        {/* Main button */}
                        <span className="relative flex items-center justify-center h-14 w-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-2xl transition-transform duration-300 group-hover:scale-110">
                            <i className="fab fa-whatsapp text-2xl"></i>
                        </span>

                        {/* Tooltip */}
                        <span className="absolute right-16 top-1/2 -translate-y-1/2 scale-0 group-hover:scale-100 transition bg-black text-white text-xs px-3 py-1 rounded-md whitespace-nowrap">
                            Chat with us
                        </span>
                    </a>
                </>
            );
        }

        root.render(<MainApp />);
    },

    progress: {
        color: '#4B5563',
    },
});
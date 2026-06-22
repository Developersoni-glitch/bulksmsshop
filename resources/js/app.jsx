import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { useState, useEffect } from 'react';
import FullPageLoader from "@/Components/FullPageLoader";
import FrontendLayout from "@/Layouts/FrontendLayout";



createInertiaApp({
    title: (title) => `${title}`,

    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),

    setup({ el, App, props }) {
        const root=createRoot(el);

        function MainApp() {
            const [loading, setLoading]=useState(true);

            useEffect(() => {
                if (document.readyState==='complete') {
                    setLoading(false);
                } else {
                    const handleLoad=() => setLoading(false);
                    window.addEventListener('load', handleLoad);
                    return () => window.removeEventListener('load', handleLoad);
                }
            }, []);

            useEffect(() => {
                const unlock=() => {
                    const audio=new Audio();
                    audio.play().catch(() => { });
                };

                window.addEventListener("click", unlock, { once: true });
                window.addEventListener("touchstart", unlock, { once: true });

                return () => {
                    window.removeEventListener("click", unlock);
                    window.removeEventListener("touchstart", unlock);
                };
            }, []);

            const path=window.location.pathname;

            const hideWhatsApp=
                path.startsWith('/admin')||
                path.startsWith('/forgot-password')||
                path.startsWith('/reset-password') 
                

                 const hidePopupJurney=
                path.startsWith('/admin')||
                path.startsWith('/forgot-password')||
                path.startsWith('/reset-password') 


            if (loading) return <FullPageLoader />;

            return (
                <FrontendLayout hideWhatsApp={hideWhatsApp} hidePopupJurney={hidePopupJurney}>
                    <App {...props} />
                </FrontendLayout>
            );
        }

        root.render(<MainApp />);
    },

    progress: {
        color: '#4B5563',
    },
});

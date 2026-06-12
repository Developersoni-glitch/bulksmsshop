import '../css/app.css';
import './bootstrap';


import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { useState, useEffect } from "react";
import FullPageLoader from "./Components/FullPageLoader";


const appName=import.meta.env.VITE_APP_NAME||'Laravel';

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

            return loading
                ? <FullPageLoader />
                : <App {...props} />;
        }

        root.render(<MainApp />);
    },

    progress: {
        color: '#4B5563',
    },
});
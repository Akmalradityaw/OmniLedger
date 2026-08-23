import React from 'react';
import { createRoot } from 'react-dom/client';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { Ziggy } from 'ziggy-js';

// Import CSS
import '../css/app.css';

const appName = import.meta.env.VITE_APP_NAME || 'OmniLedger';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx')
        ),
    setup({ el, App, props }) {
        // Setup global Ziggy route function
        window.Ziggy = props.initialPage.props.ziggy;

        const root = createRoot(el);
        root.render(<App {...props} />);
    },
    progress: {
        color: '#F59E0B',
        showSpinner: true,
    },
});

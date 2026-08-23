import { route as ziggyRoute } from 'ziggy-js';

// Global route helper yang terintegrasi dengan Ziggy
export function route(name, params, absolute) {
    // Ambil config Ziggy dari window
    const ziggy = window.Ziggy;

    if (!ziggy) {
        console.warn('Ziggy config not found. Make sure HandleInertiaRequests middleware is configured correctly.');
        return '#';
    }

    return ziggyRoute(name, params, absolute, ziggy);
}

// Helper untuk current route
export function currentRoute() {
    return window.Ziggy?.location ? new URL(window.Ziggy.location) : null;
}

// Helper untuk cek apakah current URL match dengan route name
export function routeIs(pattern) {
    const current = currentRoute();
    if (!current) return false;

    const routeUrl = route(pattern);
    return current.pathname === new URL(routeUrl, window.location.origin).pathname;
}

import { usePage } from '@inertiajs/react';
import { useMemo } from 'react';

export default function useStore() {
    const { activeStore } = usePage().props;

    const store = activeStore || null;
    const hasStore = !!store;
    const isStoreActive = store?.status === 'active';
    const isStoreSuspended = store?.status === 'suspended';
    const isStoreExpired = store?.status === 'expired';
    const isSubscriptionActive = store?.subscription_expired_at
        ? new Date(store.subscription_expired_at) > new Date()
        : false;

    const isSubscriptionExpiringSoon = useMemo(() => {
        if (!store?.subscription_expired_at) return false;
        const expiredDate = new Date(store.subscription_expired_at);
        const now = new Date();
        const diffDays = Math.ceil((expiredDate - now) / (1000 * 60 * 60 * 24));
        return diffDays > 0 && diffDays <= 7;
    }, [store?.subscription_expired_at]);

    const daysRemaining = useMemo(() => {
        if (!store?.subscription_expired_at) return null;
        const expiredDate = new Date(store.subscription_expired_at);
        const now = new Date();
        const diffDays = Math.ceil((expiredDate - now) / (1000 * 60 * 60 * 24));
        return Math.max(0, diffDays);
    }, [store?.subscription_expired_at]);

    // Default theme (kuning) - dipakai saat reset
    const defaultPrimaryColor = '#F59E0B';
    const defaultSecondaryColor = '#3B82F6';

    const primaryColor = store?.primary_color || defaultPrimaryColor;
    const secondaryColor = store?.secondary_color || defaultSecondaryColor;

    /**
     * Apply theme: set SEMUA daisyUI CSS variables di <html>.
     */
    const applyTheme = () => {
        const root = document.documentElement;

        if (primaryColor) {
            const primaryOklch = hexToOklch(primaryColor);
            if (primaryOklch) {
                const [l, c, h] = primaryOklch.split(' ').map(parseFloat);
                root.style.setProperty('--p', primaryOklch);
                root.style.setProperty('--pf', `${Math.max(0, l - 0.1).toFixed(2)} ${c.toFixed(2)} ${h}`);
                root.style.setProperty('--pc', l > 0.5 ? '0 0 0' : '1 0 0');
            }
        }

        if (secondaryColor) {
            const secondaryOklch = hexToOklch(secondaryColor);
            if (secondaryOklch) {
                const [l, c, h] = secondaryOklch.split(' ').map(parseFloat);
                root.style.setProperty('--s', secondaryOklch);
                root.style.setProperty('--sf', `${Math.max(0, l - 0.1).toFixed(2)} ${c.toFixed(2)} ${h}`);
                root.style.setProperty('--sc', l > 0.5 ? '0 0 0' : '1 0 0');
            }
        }

        // Set BASE colors
        root.style.setProperty('--b1', '1 0 0');
        root.style.setProperty('--b2', '0.96 0 0');
        root.style.setProperty('--b3', '0.92 0 0');
        root.style.setProperty('--bc', '0.2 0 0');

        // Set NEUTRAL colors
        root.style.setProperty('--n', '0.3 0 0');
        root.style.setProperty('--nc', '0.96 0 0');

        // Set ACCENT colors
        root.style.setProperty('--a', '0.6 0.15 160');
        root.style.setProperty('--ac', '1 0 0');

        // Set INFO colors
        root.style.setProperty('--in', '0.65 0.15 220');
        root.style.setProperty('--inc', '1 0 0');

        // Set SUCCESS colors
        root.style.setProperty('--su', '0.65 0.15 150');
        root.style.setProperty('--suc', '1 0 0');

        // Set WARNING colors
        root.style.setProperty('--wa', '0.75 0.15 80');
        root.style.setProperty('--wac', '0 0 0');

        // Set ERROR colors
        root.style.setProperty('--er', '0.55 0.2 25');
        root.style.setProperty('--erc', '1 0 0');
    };

    /**
     * Reset theme ke default (kuning).
     * Dipanggil saat logout atau halaman auth.
     */
    const resetTheme = () => {
        const root = document.documentElement;

        // Reset primary ke default kuning
        const primaryOklch = hexToOklch(defaultPrimaryColor);
        if (primaryOklch) {
            const [l, c, h] = primaryOklch.split(' ').map(parseFloat);
            root.style.setProperty('--p', primaryOklch);
            root.style.setProperty('--pf', `${Math.max(0, l - 0.1).toFixed(2)} ${c.toFixed(2)} ${h}`);
            root.style.setProperty('--pc', l > 0.5 ? '0 0 0' : '1 0 0');
        }

        // Reset secondary ke default biru
        const secondaryOklch = hexToOklch(defaultSecondaryColor);
        if (secondaryOklch) {
            const [l, c, h] = secondaryOklch.split(' ').map(parseFloat);
            root.style.setProperty('--s', secondaryOklch);
            root.style.setProperty('--sf', `${Math.max(0, l - 0.1).toFixed(2)} ${c.toFixed(2)} ${h}`);
            root.style.setProperty('--sc', l > 0.5 ? '0 0 0' : '1 0 0');
        }

        // Reset BASE colors
        root.style.setProperty('--b1', '1 0 0');
        root.style.setProperty('--b2', '0.96 0 0');
        root.style.setProperty('--b3', '0.92 0 0');
        root.style.setProperty('--bc', '0.2 0 0');

        // Reset NEUTRAL colors
        root.style.setProperty('--n', '0.3 0 0');
        root.style.setProperty('--nc', '0.96 0 0');

        // Reset ACCENT colors
        root.style.setProperty('--a', '0.6 0.15 160');
        root.style.setProperty('--ac', '1 0 0');

        // Reset INFO colors
        root.style.setProperty('--in', '0.65 0.15 220');
        root.style.setProperty('--inc', '1 0 0');

        // Reset SUCCESS colors
        root.style.setProperty('--su', '0.65 0.15 150');
        root.style.setProperty('--suc', '1 0 0');

        // Reset WARNING colors
        root.style.setProperty('--wa', '0.75 0.15 80');
        root.style.setProperty('--wac', '0 0 0');

        // Reset ERROR colors
        root.style.setProperty('--er', '0.55 0.2 25');
        root.style.setProperty('--erc', '1 0 0');
    };

    return {
        store,
        hasStore,
        isStoreActive,
        isStoreSuspended,
        isStoreExpired,
        isSubscriptionActive,
        isSubscriptionExpiringSoon,
        daysRemaining,
        primaryColor,
        secondaryColor,
        applyTheme,
        resetTheme,
    };
}

/**
 * Convert hex color (#F59E0B) ke OKLCH format "l c h".
 */
function hexToOklch(hex) {
    if (!hex) return null;

    hex = hex.replace('#', '');

    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;

    const linearize = (c) => {
        if (c <= 0.04045) return c / 12.92;
        return Math.pow((c + 0.055) / 1.055, 2.4);
    };

    const lr = linearize(r);
    const lg = linearize(g);
    const lb = linearize(b);

    const l = 0.4122214708 * lr + 0.5363325363 * lg + 0.0514459929 * lb;
    const m = 0.2119034982 * lr + 0.6806995451 * lg + 0.1073969566 * lb;
    const s = 0.0883024619 * lr + 0.2817188376 * lg + 0.6299787005 * lb;

    const cbrt = (x) => Math.cbrt(x);

    const l_ = cbrt(l);
    const m_ = cbrt(m);
    const s_ = cbrt(s);

    const L = 0.2104542553 * l_ + 0.7936177850 * m_ - 0.0040720468 * s_;
    const a = 1.9779984951 * l_ - 2.4285922050 * m_ + 0.4505937099 * s_;
    const b_ = 0.0259040371 * l_ + 0.7827717662 * m_ - 0.8086757660 * s_;

    const C = Math.sqrt(a * a + b_ * b_);
    let H = Math.atan2(b_, a) * (180 / Math.PI);
    if (H < 0) H += 360;

    return `${L.toFixed(2)} ${C.toFixed(2)} ${Math.round(H)}`;
}

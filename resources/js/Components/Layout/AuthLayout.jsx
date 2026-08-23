import { useEffect } from 'react';
import useStore from '@/Hooks/useStore';
import FlashMessages from '@/Components/Shared/FlashMessages';

export default function AuthLayout({ children, title }) {
    const { resetTheme } = useStore();

    // Reset theme ke default kuning saat halaman auth
    useEffect(() => {
        resetTheme();
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center bg-base-200 p-4">
            <FlashMessages />

            <div className="w-full max-w-md">
                {/* Logo & Title */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
                        <span className="text-2xl font-bold text-primary-content">OL</span>
                    </div>
                    <h1 className="text-2xl font-bold">{title || 'OmniLedger'}</h1>
                    <p className="text-base-content/60 text-sm mt-1">
                        Sistem POS & Inventory Multi-Toko
                    </p>
                </div>

                {/* Card */}
                <div className="card bg-base-100 shadow-xl border border-base-300">
                    <div className="card-body">
                        {children}
                    </div>
                </div>

                {/* Footer */}
                <p className="text-center text-xs text-base-content/40 mt-6">
                    &copy; {new Date().getFullYear()} OmniLedger. All rights reserved.
                </p>
            </div>
        </div>
    );
}

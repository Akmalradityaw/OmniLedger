import { Link } from '@inertiajs/react';
import { AlertTriangle, LogOut, RefreshCw } from 'lucide-react';

export default function Expired() {
    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                <div className="card bg-base-100 shadow-xl border border-base-300">
                    <div className="card-body text-center">
                        <div className="w-16 h-16 bg-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <AlertTriangle className="w-8 h-8 text-error" />
                        </div>

                        <h1 className="text-2xl font-bold text-base-content">Langganan Berakhir</h1>
                        <p className="text-base-content/60 mt-2">
                            Masa langganan toko Anda telah berakhir. Silakan hubungi administrator untuk memperpanjang langganan.
                        </p>

                        <div className="divider"></div>

                        <div className="space-y-3">
                            <Link href={route('logout')} method="post" as="button" className="btn btn-outline w-full gap-2">
                                <LogOut className="w-4 h-4" />
                                Logout
                            </Link>
                            <button onClick={() => window.location.reload()} className="btn btn-ghost btn-sm gap-2">
                                <RefreshCw className="w-4 h-4" />
                                Coba Lagi
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

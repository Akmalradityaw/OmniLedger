import { Link } from '@inertiajs/react';
import { Ban, LogOut, RefreshCw } from 'lucide-react';

export default function Suspended() {
    return (
        <div className="min-h-screen bg-base-200 flex items-center justify-center p-4">
            <div className="max-w-md w-full">
                <div className="card bg-base-100 shadow-xl border border-base-300">
                    <div className="card-body text-center">
                        <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                            <Ban className="w-8 h-8 text-warning" />
                        </div>

                        <h1 className="text-2xl font-bold text-base-content">Toko Ditangguhkan</h1>
                        <p className="text-base-content/60 mt-2">
                            Toko Anda sedang ditangguhkan oleh administrator. Silakan hubungi administrator untuk informasi lebih lanjut.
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

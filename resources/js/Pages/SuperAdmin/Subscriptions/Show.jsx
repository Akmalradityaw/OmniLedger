import { Link, router } from '@inertiajs/react';
import { ArrowLeft, CreditCard, Calendar, Ban, BadgeCheck, XCircle } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import { formatCurrency, formatDate } from '@/Lib/utils';

export default function Show({ subscription }) {
    const handleCancel = () => {
        if (confirm('Batalkan langganan ini? Status toko akan diubah menjadi expired.')) {
            router.put(route('admin.subscriptions.cancel', subscription.id), {}, {
                preserveScroll: true,
            });
        }
    };

    return (
        <AdminLayout>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <Link href={route('admin.subscriptions.index')} className="btn btn-ghost btn-sm btn-circle">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-base-content">Detail Langganan</h1>
                        <p className="text-sm text-base-content/50">ID: {subscription.id}</p>
                    </div>
                </div>
                {subscription.status === 'active' && (
                    <button onClick={handleCancel} className="btn btn-warning btn-sm gap-2">
                        <Ban className="w-4 h-4" /> Batalkan Langganan
                    </button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <CreditCard className="w-5 h-5 text-primary" />
                                Detail Langganan
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                <div>
                                    <p className="text-sm text-base-content/60">Toko</p>
                                    <Link href={route('admin.stores.show', subscription.store?.id)} className="font-medium hover:text-primary transition-colors">
                                        {subscription.store?.name || 'N/A'}
                                    </Link>
                                </div>
                                <div>
                                    <p className="text-sm text-base-content/60">Paket</p>
                                    <span className="badge badge-outline capitalize">{subscription.plan}</span>
                                </div>
                                <div>
                                    <p className="text-sm text-base-content/60">Harga</p>
                                    <p className="font-bold text-lg">{formatCurrency(subscription.price)}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-base-content/60">Status</p>
                                    {subscription.status === 'active' && <span className="badge badge-success gap-1"><BadgeCheck className="w-3 h-3" /> Aktif</span>}
                                    {subscription.status === 'expired' && <span className="badge badge-error gap-1"><XCircle className="w-3 h-3" /> Expired</span>}
                                    {subscription.status === 'cancelled' && <span className="badge badge-ghost gap-1"><Ban className="w-3 h-3" /> Cancelled</span>}
                                </div>
                                <div>
                                    <p className="text-sm text-base-content/60">Tanggal Mulai</p>
                                    <p className="font-medium">{formatDate(subscription.start_date)}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-base-content/60">Tanggal Berakhir</p>
                                    <p className="font-medium">{formatDate(subscription.end_date)}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    {subscription.payment_proof && (
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base">Bukti Pembayaran</h3>
                                <img
                                    src={`/storage/${subscription.payment_proof}`}
                                    alt="Bukti Pembayaran"
                                    className="w-full rounded-lg border mt-4"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}

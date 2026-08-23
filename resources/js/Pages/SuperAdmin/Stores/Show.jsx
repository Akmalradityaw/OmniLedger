import { Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft, Edit, Store, Mail, Phone, Globe, MapPin,
    Calendar, Users, Package, ShoppingCart, ShoppingBag,
    AlertTriangle, CheckCircle, XCircle, CreditCard,
} from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import { formatCurrency, formatDate, formatDateTime } from '@/Lib/utils';

export default function Show({ store }) {
    const { post, processing } = useForm({});

    const handleSuspend = () => {
        if (confirm(`Tangguhkan toko "${store.name}"?`)) {
            post(route('admin.stores.suspend', store.id));
        }
    };

    const handleActivate = () => {
        post(route('admin.stores.activate', store.id));
    };

    const stats = [
        { label: 'User', value: store.users_count || 0, icon: Users, color: 'bg-primary/10 text-primary' },
        { label: 'Produk', value: store.products_count || 0, icon: Package, color: 'bg-info/10 text-info' },
        { label: 'Penjualan', value: store.sales_count || 0, icon: ShoppingCart, color: 'bg-success/10 text-success' },
        { label: 'Pembelian', value: store.purchases_count || 0, icon: ShoppingBag, color: 'bg-warning/10 text-warning' },
    ];

    return (
        <AdminLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <Link href={route('admin.stores.index')} className="btn btn-ghost btn-sm btn-circle">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-base-content">{store.name}</h1>
                        <p className="text-sm text-base-content/50">Slug: {store.slug}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Link href={route('admin.stores.edit', store.id)} className="btn btn-outline btn-sm gap-2">
                        <Edit className="w-4 h-4" /> Edit
                    </Link>
                    {store.status === 'active' ? (
                        <button onClick={handleSuspend} className="btn btn-warning btn-sm gap-2" disabled={processing}>
                            <AlertTriangle className="w-4 h-4" /> Suspend
                        </button>
                    ) : (
                        <button onClick={handleActivate} className="btn btn-success btn-sm gap-2" disabled={processing}>
                            <CheckCircle className="w-4 h-4" /> Aktifkan
                        </button>
                    )}
                </div>
            </div>

            {/* Status Alert */}
            {store.status === 'expired' && (
                <div className="alert alert-error mb-6">
                    <XCircle className="w-5 h-5" />
                    <span>Langganan toko ini telah berakhir pada {formatDate(store.subscription_expired_at)}.</span>
                </div>
            )}
            {store.status === 'suspended' && (
                <div className="alert alert-warning mb-6">
                    <AlertTriangle className="w-5 h-5" />
                    <span>Toko ini sedang ditangguhkan.</span>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Info Card */}
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <Store className="w-5 h-5 text-primary" />
                                Informasi Toko
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                <div className="flex items-center gap-3">
                                    {store.status === 'active' && <span className="badge badge-success gap-2"><span className="w-2 h-2 rounded-full bg-white"></span>Aktif</span>}
                                    {store.status === 'suspended' && <span className="badge badge-warning gap-2"><span className="w-2 h-2 rounded-full bg-white"></span>Suspended</span>}
                                    {store.status === 'expired' && <span className="badge badge-error gap-2"><span className="w-2 h-2 rounded-full bg-white"></span>Expired</span>}
                                    <span className="badge badge-outline capitalize">{store.subscription_plan}</span>
                                </div>
                                <div></div>
                                <div className="flex items-center gap-2 text-sm text-base-content/60">
                                    <Mail className="w-4 h-4" /> {store.email || '-'}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-base-content/60">
                                    <Phone className="w-4 h-4" /> {store.phone || '-'}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-base-content/60">
                                    <Globe className="w-4 h-4" /> {store.domain || '-'}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-base-content/60">
                                    <Calendar className="w-4 h-4" /> Exp: {formatDate(store.subscription_expired_at)}
                                </div>
                            </div>
                            {store.address && (
                                <div className="mt-4 pt-4 border-t border-base-300 flex items-start gap-2 text-sm">
                                    <MapPin className="w-4 h-4 text-base-content/40 mt-0.5" />
                                    <span>{store.address}</span>
                                </div>
                            )}
                            <div className="mt-4 pt-4 border-t border-base-300 text-xs text-base-content/40">
                                Terdaftar: {formatDateTime(store.created_at)} | Diupdate: {formatDateTime(store.updated_at)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Stats */}
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base">Statistik</h3>
                            <div className="space-y-3 mt-4">
                                {stats.map((stat, i) => {
                                    const Icon = stat.icon;
                                    return (
                                        <div key={i} className="flex items-center justify-between">
                                            <div className="flex items-center gap-2">
                                                <div className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center`}>
                                                    <Icon className="w-4 h-4" />
                                                </div>
                                                <span className="text-sm text-base-content/60">{stat.label}</span>
                                            </div>
                                            <span className="font-bold text-base-content">{stat.value}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base">Quick Actions</h3>
                            <div className="space-y-2 mt-4">
                                <Link
                                    href={route('admin.subscriptions.create', { store_id: store.id })}
                                    className="btn btn-primary btn-sm w-full gap-2"
                                >
                                    <CreditCard className="w-4 h-4" /> Tambah Langganan
                                </Link>
                                <Link
                                    href={route('admin.subscriptions.index', { store_id: store.id })}
                                    className="btn btn-outline btn-sm w-full gap-2"
                                >
                                    <Calendar className="w-4 h-4" /> Riwayat Langganan
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Riwayat Langganan */}
            {store.subscriptions && store.subscriptions.length > 0 && (
                <div className="card bg-base-100 shadow-sm border border-base-300 mt-6">
                    <div className="card-body">
                        <h3 className="card-title text-base flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-primary" />
                            Riwayat Langganan
                        </h3>
                        <div className="overflow-x-auto mt-4">
                            <table className="table table-sm">
                                <thead>
                                    <tr>
                                        <th>Paket</th>
                                        <th>Harga</th>
                                        <th>Mulai</th>
                                        <th>Berakhir</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {store.subscriptions.map((sub) => (
                                        <tr key={sub.id}>
                                            <td><span className="badge badge-sm badge-outline capitalize">{sub.plan}</span></td>
                                            <td className="font-semibold">{formatCurrency(sub.price)}</td>
                                            <td className="text-sm">{formatDate(sub.start_date)}</td>
                                            <td className="text-sm">{formatDate(sub.end_date)}</td>
                                            <td>
                                                {sub.status === 'active' && <span className="badge badge-success badge-sm">Aktif</span>}
                                                {sub.status === 'expired' && <span className="badge badge-error badge-sm">Expired</span>}
                                                {sub.status === 'cancelled' && <span className="badge badge-ghost badge-sm">Cancelled</span>}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}

import { Link, useForm } from '@inertiajs/react';
import { Plus, Search, Eye, Filter, X, CreditCard, Calendar } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import Pagination from '@/Components/UI/Pagination';
import { formatCurrency, formatDate } from '@/Lib/utils';

export default function Index({ subscriptions, stores, filters, plans }) {
    const { data, setData, get } = useForm({
        store_id: filters.store_id || '',
        plan: filters.plan || '',
        status: filters.status || '',
    });

    const handleFilter = (key, value) => {
        setData(key, value);
        get(route('admin.subscriptions.index', { ...data, [key]: value }), { preserveState: true });
    };

    const clearFilters = () => {
        setData({ store_id: '', plan: '', status: '' });
        get(route('admin.subscriptions.index'), { preserveState: true });
    };

    const hasFilters = data.store_id || data.plan || data.status;

    return (
        <AdminLayout>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Langganan</h1>
                    <p className="text-sm text-base-content/60 mt-1">Kelola langganan semua toko</p>
                </div>
                <Link href={route('admin.subscriptions.create')} className="btn btn-primary gap-2">
                    <Plus className="w-4 h-4" /> Tambah Langganan
                </Link>
            </div>

            {/* Filters */}
            <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
                <div className="card-body p-4">
                    <div className="flex flex-col sm:flex-row gap-3">
                        <select value={data.store_id} onChange={(e) => handleFilter('store_id', e.target.value)} className="select select-bordered flex-1">
                            <option value="">Semua Toko</option>
                            {stores?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                        </select>
                        <select value={data.plan} onChange={(e) => handleFilter('plan', e.target.value)} className="select select-bordered">
                            <option value="">Semua Paket</option>
                            {Object.entries(plans || {}).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                        </select>
                        <select value={data.status} onChange={(e) => handleFilter('status', e.target.value)} className="select select-bordered">
                            <option value="">Semua Status</option>
                            <option value="active">Aktif</option>
                            <option value="expired">Expired</option>
                            <option value="cancelled">Cancelled</option>
                        </select>
                        {hasFilters && (
                            <button onClick={clearFilters} className="btn btn-ghost btn-sm gap-1">
                                <X className="w-4 h-4" /> Reset
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th className="font-semibold">Toko</th>
                                <th className="font-semibold">Paket</th>
                                <th className="font-semibold">Harga</th>
                                <th className="font-semibold">Periode</th>
                                <th className="font-semibold">Status</th>
                                <th className="font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {subscriptions.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6}>
                                        <div className="text-center py-12">
                                            <CreditCard className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada langganan</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                subscriptions.data.map((sub) => (
                                    <tr key={sub.id} className="hover:bg-base-200/50 transition-colors">
                                        <td>
                                            <Link href={route('admin.stores.show', sub.store?.id)} className="font-medium hover:text-primary transition-colors">
                                                {sub.store?.name || 'N/A'}
                                            </Link>
                                        </td>
                                        <td><span className="badge badge-sm badge-outline capitalize">{sub.plan}</span></td>
                                        <td className="font-semibold">{formatCurrency(sub.price)}</td>
                                        <td className="text-sm">{formatDate(sub.start_date)} - {formatDate(sub.end_date)}</td>
                                        <td>
                                            {sub.status === 'active' && <span className="badge badge-success badge-sm gap-1"><span className="w-1.5 h-1.5 rounded-full bg-white"></span>Aktif</span>}
                                            {sub.status === 'expired' && <span className="badge badge-error badge-sm gap-1"><span className="w-1.5 h-1.5 rounded-full bg-white"></span>Expired</span>}
                                            {sub.status === 'cancelled' && <span className="badge badge-ghost badge-sm">Cancelled</span>}
                                        </td>
                                        <td className="text-center">
                                            <Link href={route('admin.subscriptions.show', sub.id)} className="btn btn-ghost btn-xs btn-square" title="Detail">
                                                <Eye className="w-4 h-4" />
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-4">
                <Pagination links={subscriptions.links} meta={subscriptions} />
            </div>
        </AdminLayout>
    );
}

import { Link, useForm } from '@inertiajs/react';
import {
    Search, Plus, Eye, Edit, MoreVertical,
    Store, Filter, X,
} from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import Pagination from '@/Components/UI/Pagination';
import { formatDate } from '@/Lib/utils';

export default function Index({ stores, filters }) {
    const { data, setData, get } = useForm({
        search: filters.search || '',
        status: filters.status || '',
    });

    const handleFilter = (key, value) => {
        setData(key, value);
        get(route('admin.stores.index', { ...data, [key]: value }), { preserveState: true });
    };

    const clearFilters = () => {
        setData({ search: '', status: '' });
        get(route('admin.stores.index'), { preserveState: true });
    };

    const hasFilters = data.search || data.status;

    return (
        <AdminLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Manajemen Toko</h1>
                    <p className="text-sm text-base-content/60 mt-1">Kelola semua toko penyewa</p>
                </div>
                <Link href={route('admin.stores.create')} className="btn btn-primary gap-2">
                    <Plus className="w-4 h-4" /> Tambah Toko
                </Link>
            </div>

            {/* Filters */}
            <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
                <div className="card-body p-4">
                    <div className="flex flex-col sm:flex-row gap-3">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
                            <input
                                type="text"
                                placeholder="Cari nama toko, email, atau domain..."
                                value={data.search}
                                onChange={(e) => setData('search', e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && get(route('admin.stores.index'), { preserveState: true })}
                                className="input input-bordered w-full pl-10"
                            />
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => handleFilter('status', '')}
                                className={`btn btn-sm ${!data.status ? 'btn-primary' : 'btn-ghost'}`}
                            >
                                Semua
                            </button>
                            <button
                                onClick={() => handleFilter('status', 'active')}
                                className={`btn btn-sm ${data.status === 'active' ? 'btn-primary' : 'btn-ghost'}`}
                            >
                                Aktif
                            </button>
                            <button
                                onClick={() => handleFilter('status', 'suspended')}
                                className={`btn btn-sm ${data.status === 'suspended' ? 'btn-primary' : 'btn-ghost'}`}
                            >
                                Suspended
                            </button>
                            <button
                                onClick={() => handleFilter('status', 'expired')}
                                className={`btn btn-sm ${data.status === 'expired' ? 'btn-primary' : 'btn-ghost'}`}
                            >
                                Expired
                            </button>
                        </div>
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
                                <th className="font-semibold">Nama Toko</th>
                                <th className="font-semibold">Email</th>
                                <th className="font-semibold">Paket</th>
                                <th className="font-semibold">Expired</th>
                                <th className="font-semibold">Status</th>
                                <th className="font-semibold text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {stores.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6}>
                                        <div className="text-center py-12">
                                            <Store className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada toko terdaftar</p>
                                            <p className="text-sm text-base-content/30 mt-1">Klik "Tambah Toko" untuk menambahkan toko pertama</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                stores.data.map((store) => (
                                    <tr key={store.id} className="hover:bg-base-200/50 transition-colors">
                                        <td>
                                            <Link href={route('admin.stores.show', store.id)} className="flex items-center gap-3 group">
                                                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                                    <Store className="w-5 h-5 text-primary" />
                                                </div>
                                                <span className="font-medium group-hover:text-primary transition-colors">{store.name}</span>
                                            </Link>
                                        </td>
                                        <td className="text-sm text-base-content/60">{store.email || '-'}</td>
                                        <td>
                                            <span className="badge badge-sm badge-outline capitalize">{store.subscription_plan}</span>
                                        </td>
                                        <td className="text-sm">{store.subscription_expired_at ? formatDate(store.subscription_expired_at) : '-'}</td>
                                        <td>
                                            {store.status === 'active' && <span className="badge badge-success badge-sm gap-1"><span className="w-1.5 h-1.5 rounded-full bg-white"></span>Aktif</span>}
                                            {store.status === 'suspended' && <span className="badge badge-warning badge-sm gap-1"><span className="w-1.5 h-1.5 rounded-full bg-white"></span>Suspended</span>}
                                            {store.status === 'expired' && <span className="badge badge-error badge-sm gap-1"><span className="w-1.5 h-1.5 rounded-full bg-white"></span>Expired</span>}
                                        </td>
                                        <td>
                                            <div className="flex justify-center gap-1">
                                                <Link
                                                    href={route('admin.stores.show', store.id)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Detail"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </Link>
                                                <Link
                                                    href={route('admin.stores.edit', store.id)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Edit"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-4">
                <Pagination links={stores.links} meta={stores} />
            </div>
        </AdminLayout>
    );
}

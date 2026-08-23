import { Link, useForm } from '@inertiajs/react';
import {
    Plus, Search, Edit, Eye, Trash2,
    Truck, X, Phone, User,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import useFilter from '@/Hooks/useFilter';
import { formatCurrency } from '@/Lib/utils';
import { useRef, useCallback } from 'react';

const defaultFilters = {
    search: '',
    status: '',
};

export default function Index({ suppliers, filters }) {
    const debounceTimeout = useRef(null);

    const { data, setData } = useForm({
        search: filters.search || '',
        status: filters.status || '',
    });

    const { updateFilters, resetFilters, handleFilter } = useFilter({
        routeName: 'store.suppliers.index',
        defaultValues: defaultFilters,
    });

    const hasFilters = data.search || data.status;

    // Live search dengan debounce 300ms
    const handleSearch = useCallback((value) => {
        setData('search', value);

        if (debounceTimeout.current) {
            clearTimeout(debounceTimeout.current);
        }

        debounceTimeout.current = setTimeout(() => {
            if (value) {
                updateFilters(data, setData, { search: value });
            } else {
                // Kalau search kosong, kirim search='' + status yang ada
                updateFilters(data, setData, { search: '' });
            }
        }, 300);
    }, [data, setData, updateFilters]);

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Supplier</h1>
                    <p className="text-sm text-base-content/60 mt-1">
                        {suppliers.total} supplier
                    </p>
                </div>
                <Link href={route('store.suppliers.create')} className="btn btn-primary gap-2">
                    <Plus className="w-4 h-4" /> Tambah Supplier
                </Link>
            </div>

            {/* Filters */}
            <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
                <div className="card-body p-4">
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
                            <input
                                type="text"
                                placeholder="Cari supplier..."
                                value={data.search}
                                onChange={(e) => handleSearch(e.target.value)}
                                className="input input-bordered input-sm w-full pl-10 h-9"
                            />
                            {data.search && (
                                <button
                                    onClick={() => handleSearch('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2"
                                >
                                    <X className="w-4 h-4 text-base-content/40 hover:text-error" />
                                </button>
                            )}
                        </div>

                        {/* Status Dropdown */}
                        <select
                            value={data.status}
                            onChange={(e) => handleFilter(data, setData, 'status', e.target.value)}
                            className="select select-bordered select-sm text-base-content sm:w-40 h-9 py-0 leading-none content-center"
                        >
                            <option value="">Semua Status</option>
                            <option value="active">Aktif</option>
                            <option value="inactive">Nonaktif</option>
                        </select>

                        {/* Reset Button */}
                        <button
                            onClick={() => resetFilters(data, setData)}
                            disabled={!hasFilters}
                            className={`btn btn-sm gap-1 sm:w-auto justify-center transition-all duration-150 h-9 ${hasFilters
                                ? 'btn-ghost text-error hover:bg-error/10 opacity-100 cursor-pointer'
                                : 'btn-ghost text-base-content/30 opacity-40 cursor-not-allowed bg-transparent'
                                }`}
                        >
                            <X className="w-4 h-4" /> Reset
                        </button>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th>Supplier</th>
                                <th>Kontak</th>
                                <th>Telepon</th>
                                <th className="text-right">Total Pembelian</th>
                                <th className="text-center">Transaksi</th>
                                <th className="text-center">Status</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {suppliers.data.length === 0 ? (
                                <tr>
                                    <td colSpan={7}>
                                        <div className="text-center py-16">
                                            <Truck className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada supplier</p>
                                            <p className="text-sm text-base-content/30 mt-1">
                                                Klik "Tambah Supplier" untuk menambahkan supplier pertama
                                            </p>
                                            <Link href={route('store.suppliers.create')} className="btn btn-primary btn-sm mt-4 gap-2">
                                                <Plus className="w-4 h-4" /> Tambah Supplier
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                suppliers.data.map((supplier) => (
                                    <tr
                                        key={supplier.id}
                                        className={`hover:bg-base-200/50 transition-colors ${!supplier.is_active ? 'opacity-60' : ''}`}
                                    >
                                        <td>
                                            <Link
                                                href={route('store.suppliers.show', supplier.id)}
                                                className="flex items-center gap-3 group"
                                            >
                                                <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                                                    <Truck className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <span className="font-medium group-hover:text-primary transition-colors">
                                                        {supplier.name}
                                                    </span>
                                                    {supplier.contact_person && (
                                                        <p className="text-xs text-base-content/50 flex items-center gap-1">
                                                            <User className="w-3 h-3" />
                                                            {supplier.contact_person}
                                                        </p>
                                                    )}
                                                </div>
                                            </Link>
                                        </td>
                                        <td className="text-sm text-base-content/60">
                                            {supplier.contact_person || '-'}
                                        </td>
                                        <td className="text-sm">
                                            {supplier.phone ? (
                                                <span className="flex items-center gap-1">
                                                    <Phone className="w-3 h-3 text-base-content/40" />
                                                    {supplier.phone}
                                                </span>
                                            ) : '-'}
                                        </td>
                                        <td className="text-sm font-semibold text-right text-error">
                                            {formatCurrency(supplier.purchases_sum_total_price || 0)}
                                        </td>
                                        <td className="text-center">
                                            <span className="badge badge-sm">
                                                {supplier.purchases_count || 0} transaksi
                                            </span>
                                        </td>
                                        <td className="text-center">
                                            {supplier.is_active ? (
                                                <span className="badge badge-success badge-sm gap-1">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                                                    Aktif
                                                </span>
                                            ) : (
                                                <span className="badge badge-ghost badge-sm">Nonaktif</span>
                                            )}
                                        </td>
                                        <td>
                                            <div className="flex justify-center gap-1">
                                                <Link
                                                    href={route('store.suppliers.show', supplier.id)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Detail"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </Link>
                                                <Link
                                                    href={route('store.suppliers.edit', supplier.id)}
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
                <Pagination links={suppliers.links} meta={suppliers} />
            </div>
        </AppLayout>
    );
}

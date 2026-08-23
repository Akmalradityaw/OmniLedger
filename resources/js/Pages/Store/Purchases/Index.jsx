import { Link, useForm } from '@inertiajs/react';
import {
    Plus, Search, Eye, ShoppingBag, X, Calendar,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import useFilter from '@/Hooks/useFilter';
import { formatCurrency, formatDateTime } from '@/Lib/utils';
import { useRef, useCallback } from 'react';

const defaultFilters = {
    search: '',
    date_from: '',
    date_to: '',
};

export default function Index({ purchases, filters }) {
    const debounceTimeout = useRef(null);

    const { data, setData } = useForm({
        search: filters.search || '',
        date_from: filters.date_from || '',
        date_to: filters.date_to || '',
    });

    const { updateFilters, resetFilters, handleFilter } = useFilter({
        routeName: 'store.purchases.index',
        defaultValues: defaultFilters,
    });

    const hasFilters = data.search || data.date_from || data.date_to;

    // Live search dengan debounce 300ms
    const handleSearch = useCallback((value) => {
        setData('search', value);

        if (debounceTimeout.current) {
            clearTimeout(debounceTimeout.current);
        }

        debounceTimeout.current = setTimeout(() => {
            updateFilters(data, setData, { search: value });
        }, 300);
    }, [data, setData, updateFilters]);

    // Hitung total
    const totalPembelian = purchases.data?.reduce((sum, p) => sum + parseFloat(p.total_price), 0) || 0;

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Pembelian</h1>
                    <p className="text-sm text-base-content/60 mt-1">
                        {purchases.total} transaksi pembelian
                    </p>
                </div>
                <Link href={route('store.purchases.create')} className="btn btn-primary gap-2">
                    <Plus className="w-4 h-4" /> Pembelian Baru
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
                                placeholder="Cari invoice..."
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

                        {/* Date Filters */}
                        <div className="flex items-center gap-2 h-9">
                            <Calendar className="w-4 h-4 text-base-content/40 shrink-0" />
                            <input
                                type="date"
                                value={data.date_from}
                                onChange={(e) => handleFilter(data, setData, 'date_from', e.target.value)}
                                className="input input-bordered input-sm sm:w-36 h-9"
                            />
                            <span className="text-base-content/40 font-medium">-</span>
                            <input
                                type="date"
                                value={data.date_to}
                                onChange={(e) => handleFilter(data, setData, 'date_to', e.target.value)}
                                className="input input-bordered input-sm sm:w-36 h-9"
                            />
                        </div>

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

            {/* Total */}
            {purchases.data?.length > 0 && (
                <div className="flex items-center justify-end gap-2 mb-4">
                    <span className="text-sm text-base-content/60">Total Pembelian:</span>
                    <span className="font-bold text-error text-lg">{formatCurrency(totalPembelian)}</span>
                </div>
            )}

            {/* Table */}
            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th>Invoice</th>
                                <th>Supplier</th>
                                <th className="text-right">Total</th>
                                <th>User</th>
                                <th>Tanggal</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {purchases.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6}>
                                        <div className="text-center py-16">
                                            <ShoppingBag className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada pembelian</p>
                                            <p className="text-sm text-base-content/30 mt-1">
                                                Klik "Pembelian Baru" untuk mencatat pembelian pertama
                                            </p>
                                            <Link href={route('store.purchases.create')} className="btn btn-primary btn-sm mt-4 gap-2">
                                                <Plus className="w-4 h-4" /> Pembelian Baru
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                purchases.data.map((purchase) => (
                                    <tr key={purchase.id} className="hover:bg-base-200/50 transition-colors">
                                        <td>
                                            <Link
                                                href={route('store.purchases.show', purchase.id)}
                                                className="font-mono text-xs font-medium hover:text-primary transition-colors"
                                            >
                                                {purchase.invoice_number}
                                            </Link>
                                        </td>
                                        <td className="text-sm">
                                            {purchase.supplier?.name || '-'}
                                        </td>
                                        <td className="text-sm font-semibold text-right text-error">
                                            -{formatCurrency(purchase.total_price)}
                                        </td>
                                        <td className="text-sm text-base-content/60">
                                            {purchase.user?.name || '-'}
                                        </td>
                                        <td className="text-xs text-base-content/50 whitespace-nowrap">
                                            {formatDateTime(purchase.created_at)}
                                        </td>
                                        <td className="text-center">
                                            <Link
                                                href={route('store.purchases.show', purchase.id)}
                                                className="btn btn-ghost btn-xs btn-square"
                                                title="Detail"
                                            >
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
                <Pagination links={purchases.links} meta={purchases} />
            </div>
        </AppLayout>
    );
}

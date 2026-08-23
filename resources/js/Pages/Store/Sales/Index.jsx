import { Link, useForm } from '@inertiajs/react';
import {
    Search, Eye, Receipt, X, Calendar, ShoppingCart,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import ReceiptModal from '@/Components/UI/ReceiptModal';
import StatusBadge from '@/Components/Shared/StatusBadge';
import useFilter from '@/Hooks/useFilter';
import { formatCurrency, formatDateTime } from '@/Lib/utils';
import { useState, useRef, useCallback } from 'react';

const defaultFilters = {
    search: '',
    payment_method: '',
    date_from: '',
    date_to: '',
};

export default function Index({ sales, filters }) {
    const [receiptSaleId, setReceiptSaleId] = useState(null);
    const debounceTimeout = useRef(null);

    const { data, setData } = useForm({
        search: filters.search || '',
        payment_method: filters.payment_method || '',
        date_from: filters.date_from || '',
        date_to: filters.date_to || '',
    });

    const { updateFilters, resetFilters, handleFilter } = useFilter({
        routeName: 'store.sales.index',
        defaultValues: defaultFilters,
    });

    const hasFilters = data.search || data.payment_method || data.date_from || data.date_to;
    const totalSales = sales.data?.reduce((sum, s) => sum + parseFloat(s.grand_total), 0) || 0;

    const paymentMethods = [
        { value: '', label: 'Semua' },
        { value: 'cash', label: 'Tunai' },
        { value: 'transfer', label: 'Transfer' },
        { value: 'qris', label: 'QRIS' },
        { value: 'credit', label: 'Kredit' },
    ];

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

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Riwayat Penjualan</h1>
                    <p className="text-sm text-base-content/60 mt-1">
                        {sales.total} transaksi penjualan
                    </p>
                </div>
                <Link href={route('store.pos.index')} className="btn btn-primary gap-2">
                    <ShoppingCart className="w-4 h-4" /> POS / Kasir
                </Link>
            </div>

            {/* Filters */}
            <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
                <div className="card-body p-4">
                    <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
                            <input
                                type="text"
                                placeholder="Cari invoice atau customer..."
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

                        {/* Filter Group */}
                        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                            {/* Payment Filter */}
                            <select
                                value={data.payment_method}
                                onChange={(e) => handleFilter(data, setData, 'payment_method', e.target.value)}
                                className="select select-bordered select-sm text-base-content w-full sm:w-48 h-9 py-0 leading-none content-center"
                            >
                                {paymentMethods.map(pm => (
                                    <option key={pm.value} value={pm.value}>{pm.label}</option>
                                ))}
                            </select>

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
                                className={`btn btn-sm gap-1 w-full sm:w-auto justify-center transition-all duration-150 h-9 ${hasFilters
                                    ? 'btn-ghost text-error hover:bg-error/10 opacity-100 cursor-pointer'
                                    : 'btn-ghost text-base-content/30 opacity-40 cursor-not-allowed bg-transparent'
                                    }`}
                            >
                                <X className="w-4 h-4" /> Reset
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Total */}
            {sales.data?.length > 0 && (
                <div className="flex items-center justify-end gap-2 mb-4">
                    <span className="text-sm text-base-content/60">Total Penjualan:</span>
                    <span className="font-bold text-success text-lg">{formatCurrency(totalSales)}</span>
                </div>
            )}

            {/* Table */}
            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th>Invoice</th>
                                <th>Customer</th>
                                <th>Pembayaran</th>
                                <th className="text-right">Total</th>
                                <th>Kasir</th>
                                <th>Tanggal</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sales.data.length === 0 ? (
                                <tr>
                                    <td colSpan={7}>
                                        <div className="text-center py-16">
                                            <Receipt className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada transaksi penjualan</p>
                                            <Link href={route('store.pos.index')} className="btn btn-primary btn-sm mt-4 gap-2">
                                                <ShoppingCart className="w-4 h-4" /> Buka POS
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                sales.data.map((sale) => (
                                    <tr key={sale.id} className="hover:bg-base-200/50 transition-colors">
                                        <td>
                                            <Link
                                                href={route('store.sales.show', sale.id)}
                                                className="font-mono text-xs font-medium hover:text-primary transition-colors"
                                            >
                                                {sale.invoice_number}
                                            </Link>
                                        </td>
                                        <td className="text-sm">{sale.customer_name || 'Umum'}</td>
                                        <td><StatusBadge status={sale.payment_method} size="xs" /></td>
                                        <td className="text-sm font-semibold text-right text-success">
                                            {formatCurrency(sale.grand_total)}
                                        </td>
                                        <td className="text-sm text-base-content/60">{sale.user?.name || '-'}</td>
                                        <td className="text-xs text-base-content/50 whitespace-nowrap">
                                            {formatDateTime(sale.created_at)}
                                        </td>
                                        <td>
                                            <div className="flex justify-center gap-1">
                                                <button
                                                    onClick={() => setReceiptSaleId(sale.id)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Struk"
                                                >
                                                    <Receipt className="w-4 h-4" />
                                                </button>
                                                <Link
                                                    href={route('store.sales.show', sale.id)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Detail"
                                                >
                                                    <Eye className="w-4 h-4" />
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
                <Pagination links={sales.links} meta={sales} />
            </div>

            <ReceiptModal
                open={!!receiptSaleId}
                onClose={() => setReceiptSaleId(null)}
                saleId={receiptSaleId}
            />
        </AppLayout>
    );
}

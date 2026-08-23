import { Link, useForm, router } from '@inertiajs/react';
import {
    Search, Edit, Trash2, X, Calendar, Banknote, Plus,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';
import useFilter from '@/Hooks/useFilter';
import { formatCurrency, formatDateTime } from '@/Lib/utils';
import { useState, useRef, useCallback } from 'react';

const defaultFilters = {
    search: '',
    category_id: '',
    date_from: '',
    date_to: '',
};

export default function Index({ expenses, categories, filters }) {
    const [showDelete, setShowDelete] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const debounceTimeout = useRef(null);

    const { data, setData } = useForm({
        search: filters.search || '',
        category_id: filters.category_id || '',
        date_from: filters.date_from || '',
        date_to: filters.date_to || '',
    });

    const { updateFilters, resetFilters, handleFilter } = useFilter({
        routeName: 'store.expenses.index',
        defaultValues: defaultFilters,
    });

    const hasFilters = data.search || data.category_id || data.date_from || data.date_to;

    const confirmDelete = (id) => {
        setDeleteId(id);
        setShowDelete(true);
    };

    const handleDelete = () => {
        if (deleteId) {
            router.delete(route('store.expenses.destroy', deleteId), {
                onSuccess: () => {
                    setShowDelete(false);
                    setDeleteId(null);
                },
            });
        }
    };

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

    const totalExpenses = expenses.data?.reduce((sum, e) => sum + parseFloat(e.amount), 0) || 0;

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Pengeluaran</h1>
                    <p className="text-sm text-base-content/60 mt-1">
                        {expenses.total} pengeluaran
                    </p>
                </div>
                <Link href={route('store.expenses.create')} className="btn btn-primary gap-2">
                    <Plus className="w-4 h-4" /> Catat Pengeluaran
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
                                placeholder="Cari pengeluaran..."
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

                        {/* Category Filter */}
                        <select
                            value={data.category_id}
                            onChange={(e) => handleFilter(data, setData, 'category_id', e.target.value)}
                            className="select select-bordered select-sm text-base-content sm:w-48 h-9 py-0 leading-none content-center"
                        >
                            <option value="">Semua Kategori</option>
                            {categories?.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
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
            {expenses.data?.length > 0 && (
                <div className="flex items-center justify-end gap-2 mb-4">
                    <span className="text-sm text-base-content/60">Total Pengeluaran:</span>
                    <span className="font-bold text-error text-lg">{formatCurrency(totalExpenses)}</span>
                </div>
            )}

            {/* Table */}
            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th>Tanggal</th>
                                <th>Kategori</th>
                                <th className="text-right">Jumlah</th>
                                <th>Deskripsi</th>
                                <th>User</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {expenses.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6}>
                                        <div className="text-center py-16">
                                            <Banknote className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada pengeluaran</p>
                                            <Link href={route('store.expenses.create')} className="btn btn-primary btn-sm mt-4 gap-2">
                                                <Plus className="w-4 h-4" /> Catat Pengeluaran
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                expenses.data.map((expense) => (
                                    <tr key={expense.id} className="hover:bg-base-200/50 transition-colors">
                                        <td className="text-xs whitespace-nowrap">
                                            {formatDateTime(expense.created_at)}
                                        </td>
                                        <td>
                                            <span className="badge badge-outline badge-sm">
                                                {expense.expense_category?.name || '-'}
                                            </span>
                                        </td>
                                        <td className="text-sm font-semibold text-right text-error">
                                            -{formatCurrency(expense.amount)}
                                        </td>
                                        <td className="text-sm max-w-xs truncate">
                                            {expense.description || '-'}
                                        </td>
                                        <td className="text-sm text-base-content/60">
                                            {expense.user?.name || '-'}
                                        </td>
                                        <td>
                                            <div className="flex justify-center gap-1">
                                                <Link
                                                    href={route('store.expenses.edit', expense.id)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Edit"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => confirmDelete(expense.id)}
                                                    className="btn btn-ghost btn-xs btn-square text-error hover:bg-error/10"
                                                    title="Hapus"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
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
                <Pagination links={expenses.links} meta={expenses} />
            </div>

            <ConfirmDialog
                open={showDelete}
                onClose={() => setShowDelete(false)}
                onConfirm={handleDelete}
                title="Hapus Pengeluaran"
                message="Yakin ingin menghapus pengeluaran ini?"
                confirmLabel="Hapus"
                variant="error"
            />
        </AppLayout>
    );
}

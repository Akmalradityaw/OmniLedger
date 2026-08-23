import { useForm, Link, router } from '@inertiajs/react';
import {
    ArrowLeft, Save, Banknote, FolderOpen, FileText, Upload, Info, Trash2,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';
import { formatCurrency } from '@/Lib/utils';
import { useState } from 'react';

export default function Edit({ expense, categories }) {
    const [showDelete, setShowDelete] = useState(false);
    const [amountDisplay, setAmountDisplay] = useState(
        expense.amount ? expense.amount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.') : ''
    );

    const { data, setData, put, processing, errors } = useForm({
        expense_category_id: expense.expense_category_id || '',
        amount: expense.amount || '',
        description: expense.description || '',
        receipt_image: null,
    });

    const formatToRupiah = (value) => {
        const num = parseFloat(value);
        if (isNaN(num) || num === 0) return '';
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    };

    const parseRupiah = (value) => {
        if (!value) return 0;
        return parseInt(value.replace(/\./g, ''), 10) || 0;
    };

    const handleAmountChange = (e) => {
        const inputValue = e.target.value;
        const numericValue = inputValue.replace(/[^0-9]/g, '');
        const rawValue = parseRupiah(numericValue);
        const displayValue = formatToRupiah(rawValue);
        setAmountDisplay(displayValue);
        setData('amount', rawValue);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('store.expenses.update', expense.id));
    };

    const handleDelete = () => {
        router.delete(route('store.expenses.destroy', expense.id));
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('store.expenses.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Edit Pengeluaran</h1>
                    <p className="text-sm text-base-content/60 mt-1">ID: {expense.id}</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form - 2 kolom */}
                    <div className="lg:col-span-2">
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Banknote className="w-5 h-5 text-primary" />
                                    Detail Pengeluaran
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-4">
                                    {/* Kategori */}
                                    <div className="form-control sm:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <FolderOpen className="w-3 h-3" /> Kategori *
                                            </span>
                                        </label>
                                        <select
                                            value={data.expense_category_id}
                                            onChange={(e) => setData('expense_category_id', e.target.value)}
                                            className={`select select-bordered w-full text-base-content ${errors.expense_category_id ? 'select-error' : ''}`}
                                        >
                                            <option value="">Pilih kategori...</option>
                                            {categories?.map((c) => (
                                                <option key={c.id} value={c.id}>{c.name}</option>
                                            ))}
                                        </select>
                                    </div>

                                    {/* Jumlah */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Jumlah (Rp) *</span>
                                        </label>
                                        <div className="relative">
                                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-base-content/40 font-medium">
                                                Rp
                                            </span>
                                            <input
                                                type="text"
                                                inputMode="numeric"
                                                value={amountDisplay}
                                                onChange={handleAmountChange}
                                                className={`input input-bordered w-full pl-10 text-right font-mono ${errors.amount ? 'input-error' : ''}`}
                                                placeholder="0"
                                            />
                                        </div>
                                    </div>

                                    {/* Kosong */}
                                    <div></div>

                                    {/* Deskripsi */}
                                    <div className="form-control sm:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <FileText className="w-3 h-3" /> Deskripsi
                                            </span>
                                        </label>
                                        <textarea
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="textarea textarea-bordered w-full"
                                            rows={3}
                                        ></textarea>
                                    </div>

                                    {/* Upload */}
                                    <div className="form-control sm:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Upload className="w-3 h-3" /> Ganti Bukti (Opsional)
                                            </span>
                                        </label>
                                        {expense.receipt_image && (
                                            <div className="mb-2">
                                                <img
                                                    src={`/storage/${expense.receipt_image}`}
                                                    alt="Bukti"
                                                    className="w-24 h-24 object-cover rounded-lg border"
                                                />
                                            </div>
                                        )}
                                        <input
                                            type="file"
                                            accept="image/*,application/pdf"
                                            onChange={(e) => setData('receipt_image', e.target.files[0])}
                                            className="file-input file-input-bordered w-full"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Ringkasan + Actions */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Info className="w-5 h-5 text-info" />
                                    Ringkasan
                                </h3>
                                <div className="space-y-3 mt-4 text-sm">
                                    <div className="flex items-center justify-between">
                                        <span className="text-base-content/60">Kategori</span>
                                        <span className="badge badge-outline badge-sm">
                                            {expense.expense_category?.name || '-'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-base-content/60">Jumlah</span>
                                        <span className="font-semibold text-error">
                                            {formatCurrency(expense.amount)}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-base-content/60">User</span>
                                        <span>{expense.user?.name || '-'}</span>
                                    </div>
                                </div>

                                {/* HANYA TOMBOL DI SINI - TIDAK DOUBLE */}
                                <div className="mt-6 space-y-2">
                                    <button type="submit" className="btn btn-primary w-full gap-2" disabled={processing}>
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setShowDelete(true)}
                                        className="btn btn-error btn-outline w-full gap-2"
                                    >
                                        <Trash2 className="w-4 h-4" /> Hapus Pengeluaran
                                    </button>
                                    <Link href={route('store.expenses.index')} className="btn btn-ghost w-full">
                                        Batal
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>

            <ConfirmDialog
                open={showDelete}
                onClose={() => setShowDelete(false)}
                onConfirm={handleDelete}
                title="Hapus Pengeluaran"
                message="Yakin ingin menghapus pengeluaran ini? Kas akan dikoreksi."
                confirmLabel="Hapus"
                variant="error"
            />
        </AppLayout>
    );
}

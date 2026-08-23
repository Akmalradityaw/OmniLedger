import { useForm, Link } from '@inertiajs/react';
import {
    ArrowLeft, Save, Banknote, FolderOpen, FileText, Upload, Info,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import { useState } from 'react';

export default function Create({ categories }) {
    const [amountDisplay, setAmountDisplay] = useState('');

    const { data, setData, post, processing, errors } = useForm({
        expense_category_id: '',
        amount: '',
        description: '',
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
        post(route('store.expenses.store'));
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('store.expenses.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Catat Pengeluaran</h1>
                    <p className="text-sm text-base-content/60 mt-1">Input pengeluaran baru</p>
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
                                                <FolderOpen className="w-3 h-3" /> Kategori Pengeluaran *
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
                                        {errors.expense_category_id && (
                                            <span className="text-error text-xs mt-1">{errors.expense_category_id}</span>
                                        )}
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
                                        {errors.amount && (
                                            <span className="text-error text-xs mt-1">{errors.amount}</span>
                                        )}
                                    </div>

                                    {/* Kosong untuk balance */}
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
                                            placeholder="Deskripsi pengeluaran..."
                                        ></textarea>
                                    </div>

                                    {/* Upload */}
                                    <div className="form-control sm:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Upload className="w-3 h-3" /> Bukti Pengeluaran (Opsional)
                                            </span>
                                        </label>
                                        <input
                                            type="file"
                                            accept="image/*,application/pdf"
                                            onChange={(e) => setData('receipt_image', e.target.files[0])}
                                            className="file-input file-input-bordered w-full"
                                        />
                                        {data.receipt_image && (
                                            <p className="text-xs text-success mt-1">✓ {data.receipt_image.name}</p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2 mt-6">
                                    <Link href={route('store.expenses.index')} className="btn btn-ghost">
                                        Batal
                                    </Link>
                                    <button type="submit" className="btn btn-primary gap-2" disabled={processing}>
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Pengeluaran'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Panduan */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Info className="w-5 h-5 text-info" />
                                    Panduan
                                </h3>
                                <div className="space-y-3 mt-4 text-sm">
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">1.</span>
                                        <span><strong>Kategori</strong> memudahkan pengelompokan pengeluaran.</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">2.</span>
                                        <span><strong>Jumlah</strong> otomatis diformat ke Rupiah.</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">3.</span>
                                        <span><strong>Bukti</strong> bisa berupa foto struk atau PDF.</span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">4.</span>
                                        <span>Kas akan otomatis berkurang sesuai jumlah pengeluaran.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </AppLayout>
    );
}

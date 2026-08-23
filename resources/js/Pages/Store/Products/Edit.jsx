import { useForm, Link, router } from '@inertiajs/react';
import {
    ArrowLeft, Save, Package, PackageX, AlertTriangle, Barcode as BarcodeIcon, Hash,
    FolderOpen, Ruler, DollarSign, Tag, AlertCircle,
    Power, PowerOff, TrendingUp, TrendingDown
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import BarcodeModal from '@/Components/UI/BarcodeModal';
import { formatCurrency } from '@/Lib/utils';
import { useState } from 'react';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';

export default function Edit({ product, categories, units }) {
    const [showDeactivate, setShowDeactivate] = useState(false);
    const [showBarcode, setShowBarcode] = useState(false);

    const { data, setData, put, processing, errors } = useForm({
        product_code: product.product_code || '',
        name: product.name || '',
        category_id: product.category_id || '',
        unit_id: product.unit_id || '',
        purchase_price: product.purchase_price || '',
        selling_price: product.selling_price || '',
        min_stock: product.min_stock || 5,
        description: product.description || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('store.products.update', product.id));
    };

    const handleDeactivate = () => {
        router.delete(route('store.products.destroy', product.id), {
            onSuccess: () => setShowDeactivate(false),
        });
    };

    const handleReactivate = () => {
        put(route('store.products.update', product.id), {
            ...data,
            is_active: true,
        });
    };

    // Mengubah angka murni atau desimal database menjadi format ribuan Indonesia
    const formatRupiah = (value) => {
        if (value === null || value === undefined || value === '') return '';

        // 1. Jika input mengandung titik desimal dari database (contoh: "25000.00")
        const stringValue = value.toString();
        const mainPart = stringValue.split('.')[0];

        // 2. Bersihkan karakter non-angka yang tersisa
        const cleanNumber = mainPart.replace(/[^0-9]/g, '');
        if (!cleanNumber) return '';

        // 3. Format menjadi ribuan Indonesia
        return new Intl.NumberFormat('id-ID').format(parseInt(cleanNumber, 10));
    };

    // Mengubah format string (25.000) kembali menjadi angka murni untuk disimpan ke state
    const sanitizeNumber = (value) => {
        return value.replace(/[^0-9]/g, '');
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('store.products.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Edit Produk</h1>
                    <p className="text-sm text-base-content/60 mt-1">{product.name}</p>
                </div>
            </div>

            {/* Status Alert */}
            {!product.is_active && (
                <div className="alert alert-warning mb-6">
                    <AlertCircle className="w-5 h-5" />
                    <div>
                        <p className="font-medium">Produk ini sedang nonaktif</p>
                        <p className="text-sm">Tidak akan muncul di POS. Klik "Aktifkan" untuk mengaktifkan kembali.</p>
                    </div>
                    <button onClick={handleReactivate} className="btn btn-sm btn-success ml-auto">
                        <Power className="w-4 h-4" /> Aktifkan
                    </button>
                </div>
            )}

            {/* Stock Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">

                {/* Kartu Status Stok */}
                <div className="stat bg-base-100 rounded-xl shadow-sm border border-base-300 p-4 transition-all duration-200 hover:border-base-content/10">
                    <div className="stat-figure text-base-content/30">
                        {product.stock === 0 ? (
                            <AlertTriangle className="w-8 h-8 text-error" />
                        ) : product.stock <= product.min_stock ? (
                            <PackageX className="w-8 h-8 text-warning" />
                        ) : (
                            <Package className="w-8 h-8 text-success" />
                        )}
                    </div>
                    <div className="stat-title text-xs font-medium uppercase tracking-wider text-base-content/60">Stok Saat Ini</div>
                    <div className={`stat-value text-2xl font-bold mt-1 ${product.stock === 0
                        ? 'text-error'
                        : product.stock <= product.min_stock
                            ? 'text-warning'
                            : 'text-success'
                        }`}>
                        {product.stock} <span className="text-xs font-normal text-base-content/50">{product.unit?.abbreviation || ''}</span>
                    </div>
                    <div className="stat-desc font-medium mt-1">
                        {product.stock === 0 ? (
                            <span className="text-error flex items-center gap-1">Stok Habis!</span>
                        ) : product.stock <= product.min_stock ? (
                            <span className="text-warning flex items-center gap-1">Stok menipis!</span>
                        ) : (
                            <span className="text-success flex items-center gap-1">Stok aman</span>
                        )}
                    </div>
                </div>

                {/* Kartu Harga Beli */}
                <div className="stat bg-base-100 rounded-xl shadow-sm border border-base-300 p-4 transition-all duration-200 hover:border-base-content/10">
                    <div className="stat-figure text-base-content/20">
                        <TrendingDown className="w-8 h-8 text-base-content/40" />
                    </div>
                    <div className="stat-title text-xs font-medium uppercase tracking-wider text-base-content/60">Harga Beli</div>
                    <div className="stat-value text-2xl font-bold mt-1 text-base-content">
                        {formatCurrency(product.purchase_price)}
                    </div>
                    <div className="stat-desc text-base-content/40 mt-1">Modal per item</div>
                </div>

                {/* Kartu Harga Jual */}
                <div className="stat bg-base-100 rounded-xl shadow-sm border border-base-300 p-4 transition-all duration-200 hover:border-base-content/10">
                    <div className="stat-figure text-primary/20">
                        <TrendingUp className="w-8 h-8 text-primary" />
                    </div>
                    <div className="stat-title text-xs font-medium uppercase tracking-wider text-base-content/60">Harga Jual</div>
                    <div className="stat-value text-2xl font-bold mt-1 text-primary">
                        {formatCurrency(product.selling_price)}
                    </div>
                    <div className="stat-desc text-primary/70 font-medium mt-1 flex items-center gap-1">
                        <span>Margin: {formatCurrency(product.selling_price - product.purchase_price)}</span>
                    </div>
                </div>

            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form - 2 kolom */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Package className="w-5 h-5 text-primary" />
                                    Informasi Dasar
                                </h3>

                                <div className="space-y-4 mt-4">
                                    {/* Product Code */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Kode Barang / Barcode *</span>
                                        </label>

                                        <div className="join w-full">
                                            <input
                                                type="text"
                                                value={data.product_code}
                                                onChange={(e) => setData('product_code', e.target.value)}
                                                className={`input input-bordered join-item flex-1 font-mono h-12 ${errors.product_code ? 'input-error' : ''
                                                    }`}
                                                placeholder="Scan barcode atau input manual"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setData('product_code', 'BRG-' + Math.random().toString(36).substring(2, 8).toUpperCase())}
                                                className="btn btn-primary join-item h-12 normal-case font-medium px-4 gap-1.5 transition-all duration-200"
                                            >
                                                <Hash className="w-4 h-4" />
                                                <span>Generate</span>
                                            </button>
                                        </div>

                                        {errors.product_code && (
                                            <span className="text-error text-xs mt-1">{errors.product_code}</span>
                                        )}
                                    </div>

                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Nama Produk *</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                        />
                                        {errors.name && <span className="text-error text-xs mt-1">{errors.name}</span>}
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Kategori</span>
                                            </label>
                                            <select
                                                value={data.category_id}
                                                onChange={(e) => setData('category_id', e.target.value)}
                                                className="select select-bordered w-full text-base-content"
                                            >
                                                <option value="">Pilih kategori</option>
                                                {categories?.map((c) => (
                                                    <option key={c.id} value={c.id}>{c.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Satuan</span>
                                            </label>
                                            <select
                                                value={data.unit_id}
                                                onChange={(e) => setData('unit_id', e.target.value)}
                                                className="select select-bordered w-full text-base-content"
                                            >
                                                <option value="">Pilih satuan</option>
                                                {units?.map((u) => (
                                                    <option key={u.id} value={u.id}>{u.name} ({u.abbreviation})</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Deskripsi</span>
                                        </label>
                                        <textarea
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="textarea textarea-bordered w-full"
                                            rows={3}
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <DollarSign className="w-5 h-5 text-primary" />
                                    Harga & Stok
                                </h3>

                                <div className="space-y-4 mt-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        {/* Input Harga Beli */}
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Harga Beli *</span>
                                            </label>
                                            <div className="join w-full">
                                                <span className="btn btn-sm join-item bg-base-300 pointer-events-none normal-case border border-bordered text-base-content/70 h-12">
                                                    Rp
                                                </span>
                                                <input
                                                    type="text"
                                                    inputMode="numeric"
                                                    value={formatRupiah(data.purchase_price)}
                                                    onChange={(e) => setData('purchase_price', sanitizeNumber(e.target.value))}
                                                    className={`input input-bordered join-item w-full h-12 ${errors.purchase_price ? 'input-error' : ''}`}
                                                    placeholder="0"
                                                />
                                            </div>
                                            {errors.purchase_price && (
                                                <span className="text-error text-xs mt-1">{errors.purchase_price}</span>
                                            )}
                                        </div>

                                        {/* Input Harga Jual */}
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Harga Jual *</span>
                                            </label>
                                            <div className="join w-full">
                                                <span className="btn btn-sm join-item bg-base-300 pointer-events-none normal-case border border-bordered text-base-content/70 h-12">
                                                    Rp
                                                </span>
                                                <input
                                                    type="text"
                                                    inputMode="numeric"
                                                    value={formatRupiah(data.selling_price)}
                                                    onChange={(e) => setData('selling_price', sanitizeNumber(e.target.value))}
                                                    className={`input input-bordered join-item w-full h-12 ${errors.selling_price ? 'input-error' : ''}`}
                                                    placeholder="0"
                                                />
                                            </div>
                                            {errors.selling_price && (
                                                <span className="text-error text-xs mt-1">{errors.selling_price}</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Minimum Stok (Alert)</span>
                                        </label>
                                        <input
                                            type="number"
                                            min="0"
                                            value={data.min_stock}
                                            onChange={(e) => setData('min_stock', e.target.value)}
                                            className="input input-bordered w-full"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Tag className="w-5 h-5 text-primary" />
                                    Ringkasan
                                </h3>
                                <div className="space-y-3 mt-4">
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-base-content/60">Kode</span>
                                        <code className="text-xs bg-base-200 px-2 py-0.5 rounded">{product.product_code}</code>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-base-content/60">Stok</span>
                                        <span className={`font-bold ${product.stock <= product.min_stock ? 'text-warning' : ''}`}>
                                            {product.stock}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-base-content/60">Margin</span>
                                        <span className="font-medium text-success">
                                            {formatCurrency(product.selling_price - product.purchase_price)}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-base-content/60">Status</span>
                                        {product.is_active ? (
                                            <span className="badge badge-success badge-sm">Aktif</span>
                                        ) : (
                                            <span className="badge badge-ghost badge-sm">Nonaktif</span>
                                        )}
                                    </div>

                                    <div className="divider my-2"></div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary w-full gap-2"
                                        disabled={processing}
                                    >
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </button>

                                    {product.is_active ? (
                                        <button
                                            type="button"
                                            onClick={() => setShowDeactivate(true)}
                                            className="btn btn-error btn-outline w-full gap-2"
                                        >
                                            <PowerOff className="w-4 h-4" /> Nonaktifkan Produk
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleReactivate}
                                            className="btn btn-success w-full gap-2"
                                        >
                                            <Power className="w-4 h-4" /> Aktifkan Produk
                                        </button>
                                    )}

                                    {/* Barcode Button */}
                                    <button
                                        type="button"
                                        onClick={() => setShowBarcode(true)}
                                        className="btn btn-outline w-full gap-2"
                                    >
                                        <BarcodeIcon className="w-4 h-4" /> Cetak Barcode
                                    </button>

                                    <Link
                                        href={route('store.products.index')}
                                        className="btn btn-ghost w-full"
                                    >
                                        Batal
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>

            <ConfirmDialog
                open={showDeactivate}
                onClose={() => setShowDeactivate(false)}
                onConfirm={handleDeactivate}
                title="Nonaktifkan Produk"
                message={`Nonaktifkan produk "${product.name}"? Produk tidak akan muncul di POS tapi data tetap tersimpan.`}
                confirmLabel="Nonaktifkan"
                variant="warning"
                type="button"
            />

            {/* Barcode Modal */}
            <BarcodeModal
                open={showBarcode}
                onClose={() => setShowBarcode(false)}
                product={product}
            />
        </AppLayout>
    );
}

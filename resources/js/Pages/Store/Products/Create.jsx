import { useForm, Link } from '@inertiajs/react';
import {
    ArrowLeft, Save, Package, Barcode, Hash,
    FolderOpen, Ruler, DollarSign, Tag, AlertCircle,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';

export default function Create({ categories, units }) {
    const { data, setData, post, processing, errors } = useForm({
        product_code: '',
        name: '',
        category_id: '',
        unit_id: '',
        purchase_price: '',
        selling_price: '',
        min_stock: '5',
        description: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('store.products.store'));
    };

    const generateCode = () => {
        const prefix = 'BRG';
        const random = Math.random().toString(36).substring(2, 8).toUpperCase();
        setData('product_code', `${prefix}-${random}`);
    };

    const formatRupiah = (value) => {
        if (value === null || value === undefined || value === '') return '';

        // Potong ekor desimal .00 bawaan database jika ada
        const stringValue = value.toString();
        const mainPart = stringValue.split('.')[0];

        const cleanNumber = mainPart.replace(/[^0-9]/g, '');
        if (!cleanNumber) return '';

        return new Intl.NumberFormat('id-ID').format(parseInt(cleanNumber, 10));
    };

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
                    <h1 className="text-2xl font-bold text-base-content">Tambah Produk</h1>
                    <p className="text-sm text-base-content/60 mt-1">Input produk baru ke database</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form - 2 kolom */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Informasi Dasar */}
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
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Barcode className="w-4 h-4 text-base-content/70" /> Kode Barang / Barcode *
                                            </span>
                                        </label>

                                        {/* Menggunakan DaisyUI Join agar input dan tombol menyatu kokoh */}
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
                                                onClick={generateCode}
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

                                    {/* Product Name */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Nama Produk *</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                            placeholder="Masukkan nama produk"
                                        />
                                        {errors.name && <span className="text-error text-xs mt-1">{errors.name}</span>}
                                    </div>

                                    {/* Category & Unit */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium flex items-center gap-1">
                                                    <FolderOpen className="w-3 h-3" /> Kategori
                                                </span>
                                            </label>
                                            <select
                                                value={data.category_id}
                                                onChange={(e) => setData('category_id', e.target.value)}
                                                className="select select-bordered w-full"
                                            >
                                                <option value="">Pilih kategori</option>
                                                {categories?.map((c) => (
                                                    <option key={c.id} value={c.id}>{c.name}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium flex items-center gap-1">
                                                    <Ruler className="w-3 h-3" /> Satuan
                                                </span>
                                            </label>
                                            <select
                                                value={data.unit_id}
                                                onChange={(e) => setData('unit_id', e.target.value)}
                                                className="select select-bordered w-full"
                                            >
                                                <option value="">Pilih satuan</option>
                                                {units?.map((u) => (
                                                    <option key={u.id} value={u.id}>
                                                        {u.name} ({u.abbreviation})
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    {/* Description */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Deskripsi</span>
                                        </label>
                                        <textarea
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="textarea textarea-bordered w-full"
                                            rows={3}
                                            placeholder="Deskripsi produk (opsional)"
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Harga & Stok */}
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
                                                <span className="btn btn-sm join-item bg-base-300 pointer-events-none normal-case border border-bordered text-base-content/70 h-12 px-4">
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
                                                <span className="btn btn-sm join-item bg-base-300 pointer-events-none normal-case border border-bordered text-base-content/70 h-12 px-4">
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
                                            placeholder="5"
                                        />
                                        <label className="label">
                                            <span className="label-text-alt text-base-content/50">
                                                Notifikasi akan muncul saat stok ≤ nilai ini
                                            </span>
                                        </label>
                                    </div>

                                    {/* Info Stok Awal */}
                                    <div className="alert bg-info/10 border border-info/20 text-sm">
                                        <AlertCircle className="w-4 h-4" />
                                        <span>
                                            Stok awal produk selalu <strong>0</strong>. Stok akan bertambah saat
                                            melakukan transaksi pembelian.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Panduan */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Tag className="w-5 h-5 text-primary" />
                                    Panduan
                                </h3>
                                <div className="space-y-3 mt-4 text-sm">
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">1.</span>
                                        <span>
                                            <strong>Kode Barang</strong> bisa di-scan dari barcode atau klik Generate
                                            untuk kode otomatis.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">2.</span>
                                        <span>
                                            <strong>Harga Beli</strong> adalah harga dari supplier.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">3.</span>
                                        <span>
                                            <strong>Harga Jual</strong> adalah harga ke customer.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">4.</span>
                                        <span>
                                            <strong>Minimum Stok</strong> untuk alert stok menipis.
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-2">
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-full gap-2"
                                        disabled={processing}
                                    >
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Produk'}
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
        </AppLayout>
    );
}

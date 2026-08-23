import { useState } from 'react';
import { useForm, Link, router } from '@inertiajs/react';
import {
    ArrowLeft, Save, ShoppingBag, Search, X, Plus, Minus,
    Truck, Package, DollarSign, FileText,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import { formatCurrency } from '@/Lib/utils';

export default function Create({ suppliers, products }) {
    const [cart, setCart] = useState([]);
    const [searchProduct, setSearchProduct] = useState('');

    const { data, setData, errors } = useForm({
        supplier_id: '',
        notes: '',
    });

    // Format angka ke tampilan Rupiah (tanpa simbol Rp)
    const formatToRupiah = (value) => {
        const num = parseFloat(value);
        if (isNaN(num) || num === 0) return '0';
        return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    };

    // Parse tampilan Rupiah ke angka mentah
    const parseRupiah = (value) => {
        if (!value || value === '0') return 0;
        return parseInt(value.replace(/\./g, ''), 10) || 0;
    };

    // Filter produk
    const filteredProducts = products.filter(p => {
        if (!searchProduct) return true;
        const s = searchProduct.toLowerCase();
        return p.name.toLowerCase().includes(s) || p.product_code.toLowerCase().includes(s);
    });

    // Tambah item
    const addItem = (product) => {
        const existing = cart.find(item => item.product_id === product.id);
        if (existing) {
            setCart(cart.map(item =>
                item.product_id === product.id
                    ? {
                        ...item,
                        quantity: item.quantity + 1,
                        subtotal: (item.quantity + 1) * Number(item.purchase_price)
                    }
                    : item
            ));
        } else {
            const purchasePrice = Number(product.purchase_price) || 0;
            setCart([...cart, {
                product_id: product.id,
                product_name: product.name,
                product_code: product.product_code,
                purchase_price: purchasePrice,
                purchase_price_display: formatToRupiah(purchasePrice),
                quantity: 1,
                subtotal: purchasePrice,
            }]);
        }
    };

    // Update quantity
    const updateQty = (productId, qty) => {
        const q = parseInt(qty) || 0;
        if (q <= 0) {
            removeItem(productId);
            return;
        }
        setCart(cart.map(item =>
            item.product_id === productId
                ? { ...item, quantity: q, subtotal: q * Number(item.purchase_price) }
                : item
        ));
    };

    // Handle input harga change
    const handlePriceChange = (productId, e) => {
        const inputValue = e.target.value;
        const numericValue = inputValue.replace(/[^0-9]/g, '');
        const rawValue = parseRupiah(numericValue);
        const displayValue = formatToRupiah(rawValue);

        setCart(cart.map(item =>
            item.product_id === productId
                ? {
                    ...item,
                    purchase_price: rawValue,
                    purchase_price_display: displayValue,
                    subtotal: item.quantity * rawValue
                }
                : item
        ));
    };

    // Hapus item
    const removeItem = (productId) => {
        setCart(cart.filter(item => item.product_id !== productId));
    };

    // Total
    const totalPrice = cart.reduce((sum, item) => {
        const subtotal = Number(item.subtotal) || 0;
        return sum + subtotal;
    }, 0);

    const totalItems = cart.reduce((sum, item) => {
        const qty = parseInt(item.quantity) || 0;
        return sum + qty;
    }, 0);

    // State untuk loading
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (cart.length === 0) {
            alert('Tambahkan minimal 1 produk!');
            return;
        }

        setSubmitting(true);

        // PAKAI router.post() — data sebagai parameter kedua
        router.post(route('store.purchases.store'), {
            supplier_id: data.supplier_id || '',
            notes: data.notes || '',
            items: cart.map(item => ({
                product_id: item.product_id,
                quantity: parseInt(item.quantity),
                purchase_price: Number(item.purchase_price),
            })),
        }, {
            onSuccess: () => {
                setCart([]);
                setSearchProduct('');
                setData('supplier_id', '');
                setData('notes', '');
                setSubmitting(false);
            },
            onError: (errors) => {
                console.error('Validation errors:', errors);
                alert(Object.values(errors).flat().join('\n'));
                setSubmitting(false);
            },
        });
    };

    const processing = submitting;

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('store.purchases.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Pembelian Baru</h1>
                    <p className="text-sm text-base-content/60 mt-1">Input pembelian dari supplier</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left: Products */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Supplier & Notes */}
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Truck className="w-5 h-5 text-primary" />
                                    Informasi Pembelian
                                </h3>
                                <div className="space-y-4 mt-4">
                                    {/* Supplier */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Supplier</span>
                                        </label>
                                        <select
                                            value={data.supplier_id}
                                            onChange={(e) => setData('supplier_id', e.target.value)}
                                            className={`select select-bordered w-full text-base-content ${errors.supplier_id ? 'select-error' : ''}`}
                                        >
                                            <option value="">Pilih supplier (opsional)</option>
                                            {suppliers?.map(s => (
                                                <option key={s.id} value={s.id}>{s.name}</option>
                                            ))}
                                        </select>
                                        {errors.supplier_id && (
                                            <span className="text-error text-xs mt-1">{errors.supplier_id}</span>
                                        )}
                                    </div>

                                    {/* Notes */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <FileText className="w-3 h-3" /> Catatan
                                            </span>
                                        </label>
                                        <textarea
                                            value={data.notes}
                                            onChange={(e) => setData('notes', e.target.value)}
                                            className="textarea textarea-bordered w-full"
                                            rows={2}
                                            placeholder="Catatan pembelian (opsional)"
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Product Selection */}
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Package className="w-5 h-5 text-primary" />
                                    Pilih Produk
                                </h3>

                                {/* Search */}
                                <div className="relative mt-4">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
                                    <input
                                        type="text"
                                        placeholder="Cari produk..."
                                        value={searchProduct}
                                        onChange={(e) => setSearchProduct(e.target.value)}
                                        className="input input-bordered input-sm w-full pl-10"
                                    />
                                    {searchProduct && (
                                        <button
                                            onClick={() => setSearchProduct('')}
                                            className="absolute right-3 top-1/2 -translate-y-1/2"
                                        >
                                            <X className="w-4 h-4 text-base-content/40" />
                                        </button>
                                    )}
                                </div>

                                {/* Product List */}
                                <div className="max-h-96 overflow-y-auto mt-4 space-y-1">
                                    {filteredProducts.length === 0 ? (
                                        <p className="text-center py-8 text-base-content/50 text-sm">
                                            Produk tidak ditemukan
                                        </p>
                                    ) : (
                                        filteredProducts.map(product => (
                                            <button
                                                key={product.id}
                                                type="button"
                                                onClick={() => addItem(product)}
                                                className="w-full flex items-center justify-between p-3 hover:bg-base-200 rounded-lg text-left transition-colors"
                                            >
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium truncate">{product.name}</p>
                                                    <p className="text-xs text-base-content/50">{product.product_code}</p>
                                                </div>
                                                <div className="text-right ml-3 flex-shrink-0">
                                                    <p className="text-sm font-semibold">
                                                        {formatCurrency(Number(product.purchase_price))}
                                                    </p>
                                                    <p className="text-xs text-base-content/50">Stok: {product.stock}</p>
                                                </div>
                                            </button>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Cart Items */}
                        {cart.length > 0 && (
                            <div className="card bg-base-100 shadow-sm border border-base-300">
                                <div className="card-body">
                                    <h3 className="card-title text-base flex items-center gap-2">
                                        <ShoppingBag className="w-5 h-5 text-primary" />
                                        Item Pembelian ({totalItems})
                                    </h3>
                                    <div className="space-y-3 mt-4">
                                        {cart.map((item, i) => {
                                            const itemSubtotal = (Number(item.quantity) || 0) * (Number(item.purchase_price) || 0);
                                            return (
                                                <div key={i} className="bg-base-200 rounded-xl p-4">
                                                    <div className="flex items-start justify-between mb-3">
                                                        <div className="flex-1 min-w-0">
                                                            <p className="font-medium text-sm truncate">{item.product_name}</p>
                                                            <p className="text-xs text-base-content/50">{item.product_code}</p>
                                                        </div>
                                                        <button
                                                            type="button"
                                                            onClick={() => removeItem(item.product_id)}
                                                            className="btn btn-ghost btn-xs text-error ml-2 flex-shrink-0"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                    <div className="grid grid-cols-3 gap-3">
                                                        <div>
                                                            <label className="text-xs text-base-content/50 mb-1 block">
                                                                Harga Beli
                                                            </label>
                                                            <div className="relative">
                                                                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-base-content/40 font-medium">
                                                                    Rp
                                                                </span>
                                                                <input
                                                                    type="text"
                                                                    inputMode="numeric"
                                                                    value={item.purchase_price_display || '0'}
                                                                    onChange={(e) => handlePriceChange(item.product_id, e)}
                                                                    className="input input-bordered input-sm w-full pl-10 text-right font-mono"
                                                                    placeholder="0"
                                                                />
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <label className="text-xs text-base-content/50 mb-1 block">Qty</label>
                                                            <div className="flex items-center gap-1">
                                                                <button
                                                                    type="button"
                                                                    onClick={() => updateQty(item.product_id, (Number(item.quantity) || 1) - 1)}
                                                                    className="btn btn-xs btn-outline btn-square"
                                                                >
                                                                    <Minus className="w-3 h-3" />
                                                                </button>
                                                                <input
                                                                    type="number"
                                                                    min="1"
                                                                    value={item.quantity}
                                                                    onChange={(e) => updateQty(item.product_id, e.target.value)}
                                                                    className="input input-bordered input-sm w-16 text-center"
                                                                />
                                                                <button
                                                                    type="button"
                                                                    onClick={() => updateQty(item.product_id, (Number(item.quantity) || 0) + 1)}
                                                                    className="btn btn-xs btn-outline btn-square"
                                                                >
                                                                    <Plus className="w-3 h-3" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                        <div className="text-right">
                                                            <label className="text-xs text-base-content/50 mb-1 block">Subtotal</label>
                                                            <p className="font-semibold text-sm">{formatCurrency(itemSubtotal)}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Right: Summary */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <DollarSign className="w-5 h-5 text-primary" />
                                    Ringkasan
                                </h3>

                                <div className="space-y-3 mt-4 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-base-content/60">Total Item</span>
                                        <span className="font-bold">{totalItems}</span>
                                    </div>
                                    <div className="flex justify-between border-t pt-3">
                                        <span className="text-base-content/60 font-bold">Total</span>
                                        <span className="font-bold text-error text-lg">
                                            {formatCurrency(totalPrice)}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-2">
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-full gap-2"
                                        disabled={processing || cart.length === 0}
                                    >
                                        {processing ? (
                                            <><span className="loading loading-spinner loading-xs"></span> Menyimpan...</>
                                        ) : (
                                            <><Save className="w-4 h-4" /> Simpan Pembelian</>
                                        )}
                                    </button>
                                    <Link
                                        href={route('store.purchases.index')}
                                        className="btn btn-ghost w-full"
                                    >
                                        Batal
                                    </Link>
                                </div>

                                {cart.length > 0 && (
                                    <p className="text-xs text-base-content/50 text-center mt-2">
                                        Kas akan berkurang sebesar total pembelian
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </AppLayout>
    );
}

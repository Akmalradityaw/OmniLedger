import { Link } from '@inertiajs/react';
import {
    ArrowLeft, Edit, Barcode, Package,
    FolderOpen, Ruler, DollarSign, AlertTriangle, CheckCircle,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import BarcodeModal from '@/Components/UI/BarcodeModal';
import { formatCurrency, formatDateTime } from '@/Lib/utils';
import { useState } from 'react';

export default function Show({ product }) {
    const [showBarcode, setShowBarcode] = useState(false);

    const margin = product.selling_price - product.purchase_price;
    const marginPercent = product.purchase_price > 0
        ? ((margin / product.purchase_price) * 100).toFixed(1)
        : 0;

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <Link href={route('store.products.index')} className="btn btn-ghost btn-sm btn-circle">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-base-content">{product.name}</h1>
                        <p className="text-sm text-base-content/50 font-mono">{product.product_code}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setShowBarcode(true)} className="btn btn-outline btn-sm gap-2">
                        <Barcode className="w-4 h-4" /> Barcode
                    </button>
                    <Link href={route('store.products.edit', product.id)} className="btn btn-primary btn-sm gap-2">
                        <Edit className="w-4 h-4" /> Edit
                    </Link>
                </div>
            </div>

            {/* Status */}
            {!product.is_active && (
                <div className="alert alert-warning mb-6">
                    <AlertTriangle className="w-5 h-5" />
                    <span>Produk ini sedang nonaktif. Tidak akan muncul di POS.</span>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Info */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <Package className="w-5 h-5 text-primary" />
                                Informasi Produk
                            </h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                <div>
                                    <p className="text-sm text-base-content/60 flex items-center gap-1">
                                        <FolderOpen className="w-4 h-4" /> Kategori
                                    </p>
                                    <p className="font-medium mt-1">{product.category?.name || '-'}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-base-content/60 flex items-center gap-1">
                                        <Ruler className="w-4 h-4" /> Satuan
                                    </p>
                                    <p className="font-medium mt-1">
                                        {product.unit ? `${product.unit.name} (${product.unit.abbreviation})` : '-'}
                                    </p>
                                </div>
                            </div>

                            {product.description && (
                                <div className="mt-4 pt-4 border-t border-base-300">
                                    <p className="text-sm text-base-content/60">Deskripsi</p>
                                    <p className="text-sm mt-1">{product.description}</p>
                                </div>
                            )}

                            <div className="mt-4 pt-4 border-t border-base-300 text-xs text-base-content/40">
                                Dibuat: {formatDateTime(product.created_at)} | Diupdate: {formatDateTime(product.updated_at)}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Sidebar Stats */}
                <div className="space-y-4">
                    {/* Stok */}
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body text-center">
                            <h3 className="card-title text-base justify-center">Stok</h3>
                            <p className={`text-5xl font-bold mt-2 ${product.stock <= product.min_stock ? 'text-warning' : 'text-success'}`}>
                                {product.stock}
                            </p>
                            <p className="text-sm text-base-content/50 mt-1">
                                {product.unit?.abbreviation || 'pcs'}
                            </p>
                            {product.stock <= product.min_stock && (
                                <div className="alert alert-warning text-xs mt-3 py-2">
                                    <AlertTriangle className="w-4 h-4" />
                                    Stok di bawah minimum ({product.min_stock})
                                </div>
                            )}
                            {product.stock > product.min_stock && (
                                <div className="text-xs text-success mt-2 flex items-center justify-center gap-1">
                                    <CheckCircle className="w-4 h-4" /> Stok aman
                                </div>
                            )}
                            <div className="mt-3 pt-3 border-t">
                                <div className="flex justify-between text-sm">
                                    <span className="text-base-content/60">Minimum Stok</span>
                                    <span className="font-medium">{product.min_stock}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Harga */}
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <DollarSign className="w-5 h-5 text-primary" />
                                Harga
                            </h3>
                            <div className="space-y-3 mt-4">
                                <div className="flex justify-between">
                                    <span className="text-sm text-base-content/60">Harga Beli</span>
                                    <span className="font-medium">{formatCurrency(product.purchase_price)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-sm text-base-content/60">Harga Jual</span>
                                    <span className="font-bold text-primary">{formatCurrency(product.selling_price)}</span>
                                </div>
                                <div className="flex justify-between border-t pt-3">
                                    <span className="text-sm text-base-content/60">Margin</span>
                                    <span className="font-bold text-success">
                                        {formatCurrency(margin)} ({marginPercent}%)
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Nilai Stok */}
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body text-center">
                            <h3 className="card-title text-base justify-center">Nilai Stok</h3>
                            <p className="text-2xl font-bold text-info mt-2">
                                {formatCurrency(product.stock * product.purchase_price)}
                            </p>
                            <p className="text-xs text-base-content/50">Berdasarkan harga beli</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Barcode Modal */}
            <BarcodeModal
                open={showBarcode}
                onClose={() => setShowBarcode(false)}
                product={product}
            />
        </AppLayout>
    );
}

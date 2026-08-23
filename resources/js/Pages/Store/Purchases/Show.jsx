import { Link, router } from '@inertiajs/react';
import {
    ArrowLeft, ShoppingBag, Truck, User, Calendar, FileText,
    Package, Trash2,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import { formatCurrency, formatDateTime } from '@/Lib/utils';

export default function Show({ purchase }) {
    const handleCancel = () => {
        if (confirm('Batalkan pembelian ini? Stok akan dikembalikan dan kas akan dikoreksi.')) {
            router.delete(route('store.purchases.destroy', purchase.id));
        }
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <Link href={route('store.purchases.index')} className="btn btn-ghost btn-sm btn-circle">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-base-content">
                            Pembelian #{purchase.invoice_number}
                        </h1>
                        <p className="text-sm text-base-content/50">
                            {formatDateTime(purchase.created_at)}
                        </p>
                    </div>
                </div>
                <button onClick={handleCancel} className="btn btn-error btn-outline btn-sm gap-2">
                    <Trash2 className="w-4 h-4" /> Batalkan
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Items */}
                <div className="lg:col-span-2">
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <Package className="w-5 h-5 text-primary" />
                                Detail Item
                            </h3>
                            <div className="overflow-x-auto mt-4">
                                <table className="table table-sm">
                                    <thead>
                                        <tr className="bg-base-200/50">
                                            <th>Produk</th>
                                            <th className="text-right">Harga</th>
                                            <th className="text-center">Qty</th>
                                            <th className="text-right">Subtotal</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {purchase.items?.map((item) => (
                                            <tr key={item.id} className="hover:bg-base-200/50">
                                                <td>
                                                    <Link
                                                        href={route('store.products.show', item.product?.id)}
                                                        className="font-medium hover:text-primary text-sm"
                                                    >
                                                        {item.product?.name || 'N/A'}
                                                    </Link>
                                                    <p className="text-xs text-base-content/50">{item.product?.product_code}</p>
                                                </td>
                                                <td className="text-sm text-right">{formatCurrency(item.purchase_price)}</td>
                                                <td className="text-center">{item.quantity}</td>
                                                <td className="text-sm font-semibold text-right">{formatCurrency(item.subtotal)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot>
                                        <tr className="border-t-2 border-base-300">
                                            <td colSpan={3} className="text-right font-bold">Total</td>
                                            <td className="text-right font-bold text-error text-lg">
                                                {formatCurrency(purchase.total_price)}
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>

                            {purchase.notes && (
                                <div className="mt-4 pt-4 border-t border-base-300">
                                    <p className="text-sm text-base-content/60 flex items-center gap-1">
                                        <FileText className="w-4 h-4" /> Catatan
                                    </p>
                                    <p className="text-sm mt-1">{purchase.notes}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Info Sidebar */}
                <div className="space-y-4">
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5 text-primary" />
                                Info Pembelian
                            </h3>
                            <div className="space-y-3 mt-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-base-content/60 flex items-center gap-1">
                                        <Truck className="w-4 h-4" /> Supplier
                                    </span>
                                    <span className="font-medium">{purchase.supplier?.name || '-'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-base-content/60 flex items-center gap-1">
                                        <User className="w-4 h-4" /> User
                                    </span>
                                    <span>{purchase.user?.name || '-'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-base-content/60 flex items-center gap-1">
                                        <Calendar className="w-4 h-4" /> Tanggal
                                    </span>
                                    <span className="text-xs">{formatDateTime(purchase.created_at)}</span>
                                </div>
                                <div className="flex justify-between border-t pt-3">
                                    <span className="font-bold">Total</span>
                                    <span className="font-bold text-error text-lg">
                                        -{formatCurrency(purchase.total_price)}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="alert bg-info/10 border border-info/20 text-sm">
                        <span>💡 Pembelian ini sudah mengurangi kas dan menambah stok produk terkait.</span>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

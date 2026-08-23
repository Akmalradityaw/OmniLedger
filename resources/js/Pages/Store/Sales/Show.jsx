import { Link, router } from '@inertiajs/react';
import {
    ArrowLeft, Receipt, User, Calendar, CreditCard, FileText,
    Package, Store, Phone, MapPin, Undo2,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import ReceiptModal from '@/Components/UI/ReceiptModal';
import StatusBadge from '@/Components/Shared/StatusBadge';
import { formatCurrency, formatDateTime } from '@/Lib/utils';
import { useState } from 'react';

export default function Show({ sale }) {
    const [showReceipt, setShowReceipt] = useState(false);

    const handleRefund = () => {
        if (confirm(`Refund transaksi #${sale.invoice_number}? Stok akan dikembalikan dan kas dikoreksi.`)) {
            router.post(route('store.sales.refund', sale.id));
        }
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                    <Link href={route('store.sales.index')} className="btn btn-ghost btn-sm btn-circle">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-base-content">
                            Penjualan #{sale.invoice_number}
                        </h1>
                        <p className="text-sm text-base-content/50">
                            {formatDateTime(sale.created_at)}
                        </p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => setShowReceipt(true)} className="btn btn-outline btn-sm gap-2">
                        <Receipt className="w-4 h-4" /> Struk
                    </button>
                    <button onClick={handleRefund} className="btn btn-error btn-outline btn-sm gap-2">
                        <Undo2 className="w-4 h-4" /> Refund
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <Package className="w-5 h-5 text-primary" />
                                Item Penjualan
                            </h3>
                            <div className="overflow-x-auto mt-4">
                                <table className="table table-sm">
                                    <thead>
                                        <tr className="bg-base-200/50">
                                            <th>Produk</th>
                                            <th className="text-right">Harga</th>
                                            <th className="text-center">Qty</th>
                                            <th className="text-right">Diskon</th>
                                            <th className="text-right">Subtotal</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {sale.items?.map((item) => (
                                            <tr key={item.id} className="hover:bg-base-200/50">
                                                <td>
                                                    <Link
                                                        href={route('store.products.show', item.product?.id)}
                                                        className="font-medium hover:text-primary text-sm"
                                                    >
                                                        {item.product?.name || 'N/A'}
                                                    </Link>
                                                </td>
                                                <td className="text-sm text-right">{formatCurrency(item.selling_price)}</td>
                                                <td className="text-center">{item.quantity}</td>
                                                <td className="text-sm text-right text-error">
                                                    {parseFloat(item.discount) > 0 ? `-${formatCurrency(item.discount)}` : '-'}
                                                </td>
                                                <td className="text-sm font-semibold text-right">{formatCurrency(item.subtotal)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                            <td colSpan={4} className="text-right text-sm">Subtotal</td>
                                            <td className="text-right font-semibold">{formatCurrency(sale.subtotal)}</td>
                                        </tr>
                                        {parseFloat(sale.discount_amount) > 0 && (
                                            <tr>
                                                <td colSpan={4} className="text-right text-sm text-error">
                                                    Diskon {sale.discount_type === 'persen' ? `${sale.discount_value}%` : ''}
                                                </td>
                                                <td className="text-right font-semibold text-error">-{formatCurrency(sale.discount_amount)}</td>
                                            </tr>
                                        )}
                                        <tr className="border-t-2 border-base-300">
                                            <td colSpan={4} className="text-right font-bold">Grand Total</td>
                                            <td className="text-right font-bold text-success text-lg">
                                                {formatCurrency(sale.grand_total)}
                                            </td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                            {sale.notes && (
                                <div className="mt-4 pt-4 border-t border-base-300">
                                    <p className="text-sm text-base-content/60 flex items-center gap-1">
                                        <FileText className="w-4 h-4" /> Catatan
                                    </p>
                                    <p className="text-sm mt-1">{sale.notes}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <Receipt className="w-5 h-5 text-primary" />
                                Detail Transaksi
                            </h3>
                            <div className="space-y-3 mt-4 text-sm">
                                <div className="flex justify-between">
                                    <span className="text-base-content/60">Invoice</span>
                                    <span className="font-mono font-medium">{sale.invoice_number}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-base-content/60 flex items-center gap-1"><Calendar className="w-4 h-4" /> Tanggal</span>
                                    <span className="text-xs">{formatDateTime(sale.created_at)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-base-content/60 flex items-center gap-1"><User className="w-4 h-4" /> Customer</span>
                                    <span>{sale.customer_name || 'Umum'}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-base-content/60 flex items-center gap-1"><CreditCard className="w-4 h-4" /> Pembayaran</span>
                                    <StatusBadge status={sale.payment_method} size="xs" />
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-base-content/60 flex items-center gap-1"><User className="w-4 h-4" /> Kasir</span>
                                    <span>{sale.user?.name || '-'}</span>
                                </div>
                                <div className="flex justify-between border-t pt-3">
                                    <span className="font-bold">Total</span>
                                    <span className="font-bold text-success text-lg">{formatCurrency(sale.grand_total)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {sale.store && (
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Store className="w-5 h-5 text-primary" /> Toko
                                </h3>
                                <div className="space-y-2 mt-4 text-sm">
                                    <p className="font-medium">{sale.store.name}</p>
                                    {sale.store.address && (
                                        <p className="text-base-content/60 flex items-start gap-1">
                                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" /> {sale.store.address}
                                        </p>
                                    )}
                                    {sale.store.phone && (
                                        <p className="text-base-content/60 flex items-center gap-1">
                                            <Phone className="w-4 h-4" /> {sale.store.phone}
                                        </p>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Receipt Modal */}
            <ReceiptModal
                open={showReceipt}
                onClose={() => setShowReceipt(false)}
                saleId={sale.id}
            />
        </AppLayout>
    );
}

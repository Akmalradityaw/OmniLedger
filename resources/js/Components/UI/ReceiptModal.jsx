import { useState, useEffect } from 'react';
import { Printer, Receipt, X } from 'lucide-react';
import Modal from '@/Components/UI/Modal';
import StatusBadge from '@/Components/Shared/StatusBadge';
import { formatCurrency, formatDateTime } from '@/Lib/utils';
import axios from '@/Lib/axios';

export default function ReceiptModal({ open, onClose, saleId }) {
    const [sale, setSale] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (open && saleId) {
            setLoading(true);
            axios.get(route('store.sales.receipt-data', saleId))
                .then(res => {
                    setSale(res.data.sale);
                    setLoading(false);
                })
                .catch(err => {
                    console.error('Failed to load receipt:', err);
                    setLoading(false);
                });
        } else {
            setSale(null);
        }
    }, [open, saleId]);

    const handlePrint = () => {
        window.print();
    };

    return (
        <Modal open={open} onClose={onClose} size="md">
            {loading ? (
                <div className="flex items-center justify-center py-12">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            ) : sale ? (
                <div className="space-y-3">
                    {/* Print Button */}
                    <div className="flex justify-end no-print">
                        <button onClick={handlePrint} className="btn btn-primary btn-sm gap-2">
                            <Printer className="w-4 h-4" /> Cetak Struk
                        </button>
                    </div>

                    {/* Receipt Content */}
                    <div id="receipt-print-area" className="text-center space-y-2 p-4 border border-dashed border-base-300 rounded-xl">
                        {/* Store Info */}
                        {sale.store?.logo && (
                            <img src={`/storage/${sale.store.logo}`} alt="Logo" className="w-16 h-16 mx-auto object-contain" />
                        )}
                        <h2 className="text-xl font-bold">{sale.store?.name || 'Toko'}</h2>
                        {sale.store?.address && <p className="text-xs text-base-content/60">{sale.store.address}</p>}
                        {sale.store?.phone && <p className="text-xs text-base-content/60">Telp: {sale.store.phone}</p>}

                        <div className="border-t border-dashed pt-2 mt-2">
                            <p className="text-xs font-mono font-bold">{sale.invoice_number}</p>
                            <p className="text-xs text-base-content/60">{formatDateTime(sale.created_at)}</p>
                            <p className="text-xs text-base-content/60">Kasir: {sale.user?.name || '-'}</p>
                            {sale.customer_name && <p className="text-xs">Customer: {sale.customer_name}</p>}
                            <p className="text-xs">Pembayaran: <StatusBadge status={sale.payment_method} size="xs" /></p>
                        </div>

                        {/* Items */}
                        <div className="border-t border-dashed pt-2 mt-2">
                            <table className="w-full text-xs">
                                <thead>
                                    <tr className="border-b border-dashed">
                                        <th className="text-left py-1 font-medium">Item</th>
                                        <th className="text-center py-1 font-medium">Qty</th>
                                        <th className="text-right py-1 font-medium">Harga</th>
                                        <th className="text-right py-1 font-medium">Total</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {sale.items?.map((item, i) => (
                                        <tr key={i}>
                                            <td className="text-left py-1 truncate max-w-[120px]">{item.product?.name}</td>
                                            <td className="text-center py-1">{item.quantity}</td>
                                            <td className="text-right py-1">{formatCurrency(item.selling_price)}</td>
                                            <td className="text-right py-1">{formatCurrency(item.subtotal)}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {/* Totals */}
                        <div className="border-t border-dashed pt-2 mt-2">
                            <div className="flex justify-between text-xs">
                                <span>Subtotal</span>
                                <span>{formatCurrency(sale.subtotal)}</span>
                            </div>
                            {parseFloat(sale.discount_amount) > 0 && (
                                <div className="flex justify-between text-xs text-error">
                                    <span>Diskon</span>
                                    <span>-{formatCurrency(sale.discount_amount)}</span>
                                </div>
                            )}
                            <div className="flex justify-between font-bold text-base border-t border-dashed pt-2 mt-2">
                                <span>TOTAL</span>
                                <span>{formatCurrency(sale.grand_total)}</span>
                            </div>
                        </div>

                        {/* Footer */}
                        <div className="border-t border-dashed pt-2 mt-2">
                            <p className="text-xs">{sale.store?.footer_text || 'Terima Kasih'}</p>
                            <p className="text-[10px] text-base-content/40 mt-1">=== Terima Kasih ===</p>
                        </div>
                    </div>
                </div>
            ) : (
                <div className="text-center py-8 text-base-content/50">
                    <Receipt className="w-12 h-12 mx-auto mb-2 opacity-30" />
                    <p>Gagal memuat data struk</p>
                </div>
            )}

            {/* Print Styles */}
            <style>{`
                @media print {
                    body { background: white !important; margin: 0; padding: 0; }
                    .modal, .btn, .alert, .no-print, .navbar { display: none !important; }
                    #receipt-print-area { display: block !important; position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); border: none !important; }
                    @page { margin: 5mm; size: 80mm auto; }
                }
            `}</style>
        </Modal>
    );
}

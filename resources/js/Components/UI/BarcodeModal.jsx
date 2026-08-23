import { Printer, Barcode, DollarSign, X } from 'lucide-react';
import Modal from '@/Components/UI/Modal';
import { formatCurrency } from '@/Lib/utils';

export default function BarcodeModal({ open, onClose, product }) {
    if (!product) return null;

    const handlePrint = () => {
        window.print();
    };

    return (
        <Modal open={open} onClose={onClose} size="md">
            <div className="space-y-4" id="barcode-print-area">
                {/* Print Button */}
                <div className="flex justify-end no-print">
                    <button onClick={handlePrint} className="btn btn-primary btn-sm gap-2">
                        <Printer className="w-4 h-4" /> Cetak Label
                    </button>
                </div>

                {/* Barcode Content */}
                <div className="text-center space-y-4 p-4 border-2 border-dashed border-base-300 rounded-xl">
                    {/* Store Name */}
                    <p className="text-xs text-base-content/40 uppercase tracking-wider">OmniLedger</p>

                    {/* Product Name */}
                    <h3 className="text-xl font-bold text-base-content">{product.name}</h3>

                    {/* Price */}
                    <div className="flex items-center justify-center gap-1">
                        <DollarSign className="w-5 h-5 text-primary" />
                        <p className="text-2xl font-bold text-primary">{formatCurrency(product.selling_price)}</p>
                    </div>

                    {/* Barcode Image */}
                    {product.barcode_image ? (
                        <img
                            src={`/storage/${product.barcode_image}`}
                            alt={`Barcode ${product.product_code}`}
                            className="mx-auto max-w-full h-auto"
                        />
                    ) : (
                        <div className="border-2 border-dashed border-base-300 rounded-xl p-8 mx-auto max-w-xs">
                            <Barcode className="w-16 h-16 text-base-content/20 mx-auto mb-3" />
                            <p className="text-sm text-base-content/50 mb-1">Barcode belum dibuat</p>
                            <p className="text-xs text-base-content/40">
                                Barcode akan otomatis dibuat oleh sistem
                            </p>
                        </div>
                    )}

                    {/* Product Code */}
                    <div className="pt-4 border-t border-dashed border-base-300">
                        <p className="text-xs text-base-content/50 mb-1">Kode Produk</p>
                        <p className="font-mono text-xl font-bold tracking-widest">{product.product_code}</p>
                    </div>

                    {/* Footer */}
                    <div className="pt-4 border-t border-dashed border-base-300">
                        <p className="text-xs text-base-content/40">Terima Kasih</p>
                    </div>
                </div>

                {/* Tips */}
                <div className="no-print">
                    <div className="alert bg-info/10 border border-info/20 text-sm">
                        <span>💡</span>
                        <div>
                            <p className="font-medium">Tips Penggunaan:</p>
                            <ul className="list-disc list-inside text-xs mt-1 space-y-1">
                                <li>Tempel label ini pada produk atau rak display</li>
                                <li>Gunakan scanner barcode di POS untuk scan otomatis</li>
                                <li>Cetak menggunakan printer thermal 58mm atau 80mm</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Print Styles */}
            <style>{`
                @media print {
                    body { background: white !important; margin: 0; padding: 0; }
                    .modal, .btn, .alert, .no-print, .card, .navbar { display: none !important; }
                    #barcode-print-area {
                        display: block !important;
                        position: fixed;
                        top: 50%;
                        left: 50%;
                        transform: translate(-50%, -50%);
                    }
                    @page { margin: 3mm; size: 58mm auto; }
                }
            `}</style>
        </Modal>
    );
}

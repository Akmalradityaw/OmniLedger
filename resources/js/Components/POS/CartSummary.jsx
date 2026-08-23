import { CreditCard, Banknote, QrCode, ArrowLeftRight, ShoppingCart, AlertTriangle } from 'lucide-react';
import { formatCurrency } from '@/Lib/utils';

const paymentIcons = {
    cash: Banknote,
    transfer: ArrowLeftRight,
    qris: QrCode,
    credit: CreditCard,
};

export default function CartSummary({
    subtotal = 0,
    discountType = 'nominal',
    discountValue = 0,
    discountAmount = 0,
    grandTotal = 0,
    totalItems = 0,
    paymentMethod = 'cash',
    paymentMethods = [],
    notes = '',
    needApproval = false,
    discountPercent = 0,
    onChangeDiscountType,
    onChangeDiscountValue,
    onChangePaymentMethod,
    onChangeNotes,
    onCheckout,
    onClearCart,
    processing = false,
}) {
    return (
        <div className="bg-base-200/50">
            {/* Diskon Transaksi */}
            <div className="p-4 pb-2">
                <label className="text-xs font-medium mb-1 block flex items-center gap-1">
                    Diskon Transaksi
                    <span className="text-[10px] text-base-content/40 font-normal">(semua item)</span>
                </label>
                <div className="flex gap-2">
                    <select
                        value={discountType}
                        onChange={(e) => onChangeDiscountType?.(e.target.value)}
                        className="select select-bordered select-sm text-base-content leading-none py-0"
                    >
                        <option value="nominal">Rp</option>
                        <option value="persen">%</option>
                    </select>
                    <input
                        type="number"
                        min="0"
                        placeholder="0"
                        className="input input-bordered input-sm flex-1"
                        value={discountValue || ''}
                        onChange={(e) => onChangeDiscountValue?.(parseFloat(e.target.value) || 0)}
                    />
                </div>

                {/* Warning diskon besar */}
                {needApproval && (
                    <div className="alert alert-warning text-xs py-2 mt-2">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Diskon {discountPercent.toFixed(1)}% perlu approval!</span>
                    </div>
                )}
            </div>

            {/* Totals */}
            <div className="px-4 pb-3 space-y-1">
                <div className="flex justify-between text-sm">
                    <span className="text-base-content/60">Subtotal ({totalItems} item)</span>
                    <span>{formatCurrency(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                    <div className="flex justify-between text-sm text-error">
                        <span>Diskon Transaksi</span>
                        <span>-{formatCurrency(discountAmount)}</span>
                    </div>
                )}
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                    <span>Total</span>
                    <span className="text-primary">{formatCurrency(grandTotal)}</span>
                </div>
            </div>

            {/* Payment Method */}
            <div className="px-4 pb-2">
                <label className="text-xs font-medium mb-1 block">Metode Pembayaran</label>
                <div className="grid grid-cols-4 gap-1">
                    {paymentMethods.map((pm) => {
                        const Icon = paymentIcons[pm.value] || CreditCard;
                        return (
                            <button
                                key={pm.value}
                                onClick={() => onChangePaymentMethod?.(pm.value)}
                                className={`btn btn-sm flex-col gap-0 h-auto py-2 ${paymentMethod === pm.value ? 'btn-primary' : 'btn-outline'}`}
                            >
                                <Icon className="w-4 h-4" />
                                <span className="text-xs">{pm.label}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Notes */}
            <div className="px-4 pb-2">
                <label className="text-xs font-medium mb-1 block">Catatan</label>
                <textarea
                    placeholder="Catatan transaksi..."
                    className="textarea textarea-bordered textarea-sm w-full"
                    rows={2}
                    value={notes}
                    onChange={(e) => onChangeNotes?.(e.target.value)}
                ></textarea>
            </div>

            {/* Actions */}
            <div className="p-4">
                <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={onClearCart}
                        className="btn btn-outline btn-sm"
                        disabled={processing || totalItems === 0}
                    >
                        <ShoppingCart className="w-4 h-4" /> Kosongkan
                    </button>
                    <button
                        onClick={onCheckout}
                        className="btn btn-primary btn-sm gap-2"
                        disabled={totalItems === 0 || processing}
                    >
                        {processing ? (
                            <><span className="loading loading-spinner loading-xs"></span> Proses...</>
                        ) : (
                            <><CreditCard className="w-4 h-4" /> Bayar</>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}

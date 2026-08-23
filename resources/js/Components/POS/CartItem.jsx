import { Minus, Plus, X } from 'lucide-react';
import { formatCurrency } from '@/Lib/utils';

export default function CartItem({ item, onIncrease, onDecrease, onRemove, onQtyChange, onDiscountChange }) {
    // Stok yang tersedia = stok gudang + jumlah yang sudah di keranjang (untuk item ini)
    const availableStock = (item.stock || 0) + (parseInt(item.qty) || 0);
    const subtotal = item.selling_price * item.qty - (item.discount || 0);

    // Cek apakah qty tidak valid
    const isQtyInvalid = item.qty === '' || parseInt(item.qty) <= 0 || isNaN(item.qty);
    // Cek apakah qty melebihi stok
    const isOverStock = parseInt(item.qty) > availableStock;

    return (
        <div className={`bg-base-200/80 rounded-xl p-3 transition-colors ${isOverStock ? 'bg-error/10 border border-error/30' : 'hover:bg-base-200'}`}>
            {/* Header & Tombol Hapus */}
            <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-base-content/50">
                        {formatCurrency(item.selling_price)} / {item.unit?.abbreviation || 'pcs'}
                    </p>
                </div>
                <button
                    onClick={() => onRemove?.(item.id)}
                    className="btn btn-ghost btn-xs text-error hover:bg-error/10 ml-1"
                    title="Batal / Hapus item"
                >
                    <X className="w-4 h-4" />
                </button>
            </div>

            {/* Kontrol Kuantitas */}
            <div className="flex items-center gap-2 mb-2">
                <button
                    onClick={() => onDecrease?.(item.id)}
                    className="btn btn-xs btn-outline btn-square"
                    disabled={item.qty <= 1 || isQtyInvalid}
                >
                    <Minus className="w-3 h-3" />
                </button>

                <input
                    type="number"
                    min="1"
                    max={availableStock}
                    className={`input input-xs input-bordered w-16 text-center font-bold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${isQtyInvalid || isOverStock ? 'input-error border-error text-error animate-pulse' : ''
                        }`}
                    value={item.qty}
                    onChange={(e) => {
                        const val = e.target.value;
                        if (val === '') {
                            onQtyChange?.(item.id, '');
                            return;
                        }
                        const parsed = parseInt(val) || 0;
                        if (parsed > availableStock) {
                            onQtyChange?.(item.id, availableStock); // Kunci max stok
                        } else {
                            onQtyChange?.(item.id, parsed);
                        }
                    }}
                />

                <button
                    onClick={() => onIncrease?.(item.id)}
                    className="btn btn-xs btn-outline btn-square"
                    disabled={item.qty >= availableStock || isQtyInvalid}
                >
                    <Plus className="w-3 h-3" />
                </button>

                <div className="flex-1 text-right">
                    <p className="text-sm font-semibold">
                        {isQtyInvalid ? formatCurrency(0) : formatCurrency(subtotal)}
                    </p>
                </div>
            </div>

            {/* Warning over stock */}
            {isOverStock && (
                <p className="text-[10px] text-error mb-2">
                    ⚠️ Stok tidak mencukupi! Tersedia: {item.stock || 0}
                </p>
            )}

            {/* Diskon per item */}
            <div className="flex items-center gap-2">
                <span className="text-[10px] text-base-content/50">Potongan Harga:</span>
                <div className="relative flex items-center">
                    <span className="absolute left-2 text-[10px] text-base-content/40 font-semibold">Rp</span>
                    <input
                        type="number"
                        min="0"
                        placeholder="0"
                        className="input input-xs input-bordered pl-7 w-28 font-medium"
                        value={item.discount || ''}
                        onChange={(e) => onDiscountChange?.(item.id, parseFloat(e.target.value) || 0)}
                    />
                </div>
            </div>
        </div>
    );
}

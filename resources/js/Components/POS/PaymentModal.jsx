import { useState, useEffect } from 'react';
import { Check, CreditCard, Banknote, QrCode, ArrowLeftRight, Calendar, User, Plus, X } from 'lucide-react';
import Modal from '@/Components/UI/Modal';
import { formatCurrency } from '@/Lib/utils';
import axios from '@/Lib/axios';

export default function PaymentModal({
    open,
    onClose,
    total = 0,
    paymentMethod = 'cash',
    customers = [],
    onConfirm,
    loading = false,
}) {
    const [paidAmount, setPaidAmount] = useState('');
    const paid = parseFloat(paidAmount) || 0;
    const change = paid - total;

    // State tambahan non-tunai
    const [referenceNumber, setReferenceNumber] = useState('');
    const [bankName, setBankName] = useState('');
    const [bankAccountName, setBankAccountName] = useState('');
    const [selectedCustomer, setSelectedCustomer] = useState('');
    const [dueDate, setDueDate] = useState('');

    // Quick Add Customer
    const [showQuickAdd, setShowQuickAdd] = useState(false);
    const [quickName, setQuickName] = useState('');
    const [quickPhone, setQuickPhone] = useState('');
    const [quickSaving, setQuickSaving] = useState(false);
    const [localCustomers, setLocalCustomers] = useState(customers);

    // Sync local customers dengan props
    useEffect(() => {
        setLocalCustomers(customers);
    }, [customers]);

    // Reset form saat modal dibuka / metode diganti
    useEffect(() => {
        if (open) {
            setPaidAmount('');
            setReferenceNumber('');
            setBankName('');
            setBankAccountName('');
            setSelectedCustomer('');
            setDueDate('');
            setShowQuickAdd(false);
            setQuickName('');
            setQuickPhone('');
        }
    }, [open, paymentMethod]);

    const handleQuickAdd = async () => {
        if (!quickName.trim()) {
            alert('Nama customer wajib diisi!');
            return;
        }

        setQuickSaving(true);

        try {
            const { data } = await axios.post(route('store.customers.quick-store'), {
                name: quickName.trim(),
                phone: quickPhone.trim(),
            });

            if (data.success) {
                // Tambah customer baru ke list lokal
                setLocalCustomers(prev => [...prev, data.customer]);
                // Auto-select customer baru
                setSelectedCustomer(data.customer.id.toString());
                // Tutup quick add
                setShowQuickAdd(false);
                setQuickName('');
                setQuickPhone('');
            }
        } catch (error) {
            alert('Gagal menambah customer: ' + (error.response?.data?.message || 'Coba lagi.'));
        } finally {
            setQuickSaving(false);
        }
    };

    const handleConfirm = () => {
        if (paymentMethod === 'cash' && paid < total) {
            alert('Jumlah pembayaran kurang!');
            return;
        }

        if (paymentMethod === 'credit') {
            if (!selectedCustomer) {
                alert('Untuk metode Kredit, Anda wajib memilih data Pelanggan!');
                return;
            }
            if (!dueDate) {
                alert('Silakan tentukan tanggal jatuh tempo pembayaran kredit!');
                return;
            }
        }

        onConfirm?.({
            paid_amount: paymentMethod === 'cash' ? paid : total,
            change: paymentMethod === 'cash' ? Math.max(0, change) : 0,
            reference_number: referenceNumber || null,
            bank_name: bankName || null,
            bank_account_name: bankAccountName || null,
            customer_id: selectedCustomer || null,
            due_date: dueDate || null,
        });
    };

    const quickAmounts = [
        Math.ceil(total / 1000) * 1000,
        Math.ceil(total / 5000) * 5000,
        Math.ceil(total / 10000) * 10000,
        Math.ceil(total / 50000) * 50000,
        Math.ceil(total / 100000) * 100000,
        total,
    ].filter((v, i, a) => a.indexOf(v) === i).slice(0, 6);

    const PaymentIcon = paymentMethod === 'cash' ? Banknote :
        paymentMethod === 'qris' ? QrCode :
            paymentMethod === 'transfer' ? ArrowLeftRight : CreditCard;

    return (
        <Modal open={open} onClose={onClose} title="Selesaikan Pembayaran" size="md">
            <div className="space-y-4">
                {/* Total */}
                <div className="text-center p-4 bg-primary/5 rounded-xl border border-primary/20">
                    <p className="text-xs text-base-content/60 font-medium">Tagihan Belanja</p>
                    <p className="text-3xl font-extrabold text-primary">{formatCurrency(total)}</p>
                    <div className="flex items-center justify-center gap-1.5 mt-1 text-base-content/60">
                        <PaymentIcon className="w-4 h-4 text-primary" />
                        <span className="text-xs font-semibold uppercase">{paymentMethod}</span>
                    </div>
                </div>

                {/* TUNAI */}
                {paymentMethod === 'cash' && (
                    <div className="space-y-3">
                        <div>
                            <label className="text-xs font-semibold mb-1 block">Jumlah Uang Diterima</label>
                            <input
                                type="number"
                                min="0"
                                className="input input-bordered w-full text-xl text-center font-bold"
                                value={paidAmount}
                                onChange={(e) => setPaidAmount(e.target.value)}
                                placeholder="Masukkan jumlah uang kertas..."
                                autoFocus
                            />
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                            {quickAmounts.map((amount, i) => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => setPaidAmount(amount.toString())}
                                    className={`btn btn-sm text-xs ${paid === amount ? 'btn-primary font-bold' : 'btn-outline'}`}
                                >
                                    {formatCurrency(amount)}
                                </button>
                            ))}
                        </div>
                        {paid >= total && (
                            <div className="text-center p-3 bg-success/10 rounded-xl border border-success/20">
                                <p className="text-xs text-success font-medium">Uang Kembalian</p>
                                <p className="text-xl font-bold text-success">{formatCurrency(change)}</p>
                            </div>
                        )}
                        {paid > 0 && paid < total && (
                            <div className="text-center p-3 bg-error/10 rounded-xl border border-error/20">
                                <p className="text-xs text-error font-medium">Kekurangan Uang</p>
                                <p className="text-xl font-bold text-error">{formatCurrency(total - paid)}</p>
                            </div>
                        )}
                    </div>
                )}

                {/* QRIS */}
                {paymentMethod === 'qris' && (
                    <div className="space-y-3 text-center">
                        <div className="p-2 bg-white inline-block rounded-xl border mx-auto">
                            <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(window.location.origin)}/payment/pos-${Date.now()}`}
                                alt="QRIS Code Toko"
                                className="w-40 h-40 mx-auto"
                            />
                        </div>
                        <p className="text-[11px] text-base-content/60 leading-relaxed max-w-xs mx-auto">
                            Tunjukkan kode QRIS di atas kepada pelanggan. Pastikan dana telah terverifikasi masuk.
                        </p>
                        <div className="text-left border-t pt-3">
                            <label className="text-xs font-semibold mb-1 block">Nomor Referensi Transaksi (Reff ID)</label>
                            <input
                                type="text"
                                placeholder="Contoh: IDP1283019203"
                                className="input input-bordered input-sm w-full font-mono"
                                value={referenceNumber}
                                onChange={(e) => setReferenceNumber(e.target.value)}
                            />
                        </div>
                    </div>
                )}

                {/* TRANSFER */}
                {paymentMethod === 'transfer' && (
                    <div className="space-y-3">
                        <div className="p-3 bg-base-300/60 rounded-xl text-xs space-y-1">
                            <p className="font-semibold text-base-content/50">Rekening Penerima:</p>
                            <p className="font-mono font-bold text-sm">BCA: 8420-1122-33 (a/n CV. Toko Jaya Sentosa)</p>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="text-xs font-semibold mb-1 block">Nama Bank Pengirim</label>
                                <input
                                    type="text"
                                    placeholder="Contoh: Mandiri, BRI"
                                    className="input input-bordered input-sm w-full"
                                    value={bankName}
                                    onChange={(e) => setBankName(e.target.value)}
                                />
                            </div>
                            <div>
                                <label className="text-xs font-semibold mb-1 block">Nama Pemilik Rekening</label>
                                <input
                                    type="text"
                                    placeholder="Contoh: Budi Santoso"
                                    className="input input-bordered input-sm w-full"
                                    value={bankAccountName}
                                    onChange={(e) => setBankAccountName(e.target.value)}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="text-xs font-semibold mb-1 block">Nomor Referensi / Bukti Transfer</label>
                            <input
                                type="text"
                                placeholder="Masukkan nomor bukti transfer..."
                                className="input input-bordered input-sm w-full font-mono"
                                value={referenceNumber}
                                onChange={(e) => setReferenceNumber(e.target.value)}
                            />
                        </div>
                    </div>
                )}

                {/* KREDIT */}
                {paymentMethod === 'credit' && (
                    <div className="space-y-3">
                        <div className="alert alert-warning text-xs py-2 gap-2">
                            <span>Metode kredit akan dicatat sebagai Piutang Toko. Anda wajib mengidentifikasi pembeli.</span>
                        </div>

                        {/* Customer Select + Quick Add */}
                        <div>
                            <label className="text-xs font-semibold mb-1 block flex items-center gap-1">
                                <User className="w-3.5 h-3.5" /> Pilih Pelanggan (Wajib)
                            </label>
                            <div className="flex gap-2">
                                <select
                                    className="select select-bordered select-sm flex-1 text-xs"
                                    value={selectedCustomer}
                                    onChange={(e) => setSelectedCustomer(e.target.value)}
                                >
                                    <option value="">-- Cari / Pilih Customer --</option>
                                    {localCustomers.map((cust) => (
                                        <option key={cust.id} value={cust.id}>
                                            {cust.name} {cust.phone ? `(${cust.phone})` : ''}
                                        </option>
                                    ))}
                                </select>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowQuickAdd(!showQuickAdd);
                                        setQuickName('');
                                        setQuickPhone('');
                                    }}
                                    className="btn btn-outline btn-sm gap-1 flex-shrink-0"
                                >
                                    <Plus className="w-3.5 h-3.5" /> Baru
                                </button>
                            </div>
                        </div>

                        {/* Quick Add Form */}
                        {showQuickAdd && (
                            <div className="p-3 bg-base-200 rounded-xl space-y-2 border border-base-300">
                                <div className="flex items-center justify-between">
                                    <p className="text-xs font-semibold">Tambah Customer Baru</p>
                                    <button
                                        type="button"
                                        onClick={() => setShowQuickAdd(false)}
                                        className="btn btn-ghost btn-xs btn-circle"
                                    >
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                                <div className="grid grid-cols-2 gap-2">
                                    <div>
                                        <label className="text-[10px] font-medium mb-0.5 block">Nama *</label>
                                        <input
                                            type="text"
                                            placeholder="Nama customer"
                                            className="input input-bordered input-xs w-full"
                                            value={quickName}
                                            onChange={(e) => setQuickName(e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-medium mb-0.5 block">Telepon</label>
                                        <input
                                            type="text"
                                            placeholder="0812-..."
                                            className="input input-bordered input-xs w-full"
                                            value={quickPhone}
                                            onChange={(e) => setQuickPhone(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleQuickAdd}
                                    disabled={quickSaving || !quickName.trim()}
                                    className="btn btn-primary btn-xs w-full gap-1"
                                >
                                    {quickSaving ? (
                                        <><span className="loading loading-spinner loading-xs"></span> Menyimpan...</>
                                    ) : (
                                        <><Check className="w-3 h-3" /> Simpan & Pilih</>
                                    )}
                                </button>
                            </div>
                        )}

                        {/* Due Date */}
                        <div>
                            <label className="text-xs font-semibold mb-1 block flex items-center gap-1">
                                <Calendar className="w-3.5 h-3.5" /> Tanggal Jatuh Tempo (Wajib)
                            </label>
                            <input
                                type="date"
                                className="input input-bordered input-sm w-full text-xs"
                                value={dueDate}
                                onChange={(e) => setDueDate(e.target.value)}
                                min={new Date().toISOString().split('T')[0]}
                            />
                        </div>
                    </div>
                )}

                {/* Actions */}
                <div className="flex gap-2 justify-end border-t pt-3">
                    <button onClick={onClose} className="btn btn-sm btn-ghost" disabled={loading}>
                        Kembali
                    </button>
                    <button
                        onClick={handleConfirm}
                        className="btn btn-sm btn-primary gap-1.5"
                        disabled={loading || (paymentMethod === 'cash' && paid < total)}
                    >
                        {loading ? (
                            <>
                                <span className="loading loading-spinner loading-xs"></span>
                                Memproses Transaksi...
                            </>
                        ) : (
                            <>
                                <Check className="w-4 h-4" />
                                Konfirmasi Pembayaran
                            </>
                        )}
                    </button>
                </div>
            </div>
        </Modal>
    );
}

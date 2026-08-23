import { useState, useRef } from 'react';
import { router } from '@inertiajs/react';
import {
    Search, X, ShoppingCart, RotateCcw, User,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import ProductGrid from '@/Components/POS/ProductGrid';
import CartItem from '@/Components/POS/CartItem';
import CartSummary from '@/Components/POS/CartSummary';
import PaymentModal from '@/Components/POS/PaymentModal';
import { formatCurrency } from '@/Lib/utils';

export default function Index({ products: initialProducts, payment_methods, customers = [] }) {
    const [cart, setCart] = useState([]);
    const [customerName, setCustomerName] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('cash');
    const [discountType, setDiscountType] = useState('nominal');
    const [discountValue, setDiscountValue] = useState(0);
    const [notes, setNotes] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [processing, setProcessing] = useState(false);
    const [showPaymentModal, setShowPaymentModal] = useState(false);
    const barcodeInputRef = useRef(null);

    const filteredProducts = initialProducts.filter((p) => {
        if (!searchTerm) return true;
        const s = searchTerm.toLowerCase();
        return p.name.toLowerCase().includes(s) || p.product_code.toLowerCase().includes(s);
    });

    const subtotal = cart.reduce((sum, item) => sum + item.selling_price * item.qty - (item.discount || 0), 0);
    const discountAmount = discountType === 'persen' ? subtotal * (discountValue / 100) : discountValue;
    const grandTotal = Math.max(0, subtotal - discountAmount);
    const totalItems = cart.reduce((sum, item) => sum + (parseInt(item.qty) || 0), 0);
    const discountPercent = subtotal > 0 ? (discountAmount / subtotal) * 100 : 0;
    const needApproval = discountPercent > 10;

    const addToCart = (product) => {
        setCart((prev) => {
            const existing = prev.find((item) => item.id === product.id);
            if (existing) {
                return prev.map((item) =>
                    item.id === product.id
                        ? { ...item, qty: Math.min((parseInt(item.qty) || 0) + 1, item.stock + (parseInt(item.qty) || 0)) }
                        : item
                );
            }
            return [...prev, { ...product, qty: 1, discount: 0 }];
        });
    };

    const increaseQty = (productId) => {
        setCart((prev) =>
            prev.map((item) => {
                if (item.id === productId) {
                    const maxQty = item.stock + (parseInt(item.qty) || 0);
                    return { ...item, qty: Math.min((parseInt(item.qty) || 0) + 1, maxQty) };
                }
                return item;
            })
        );
    };

    const decreaseQty = (productId) => {
        setCart((prev) =>
            prev
                .map((item) =>
                    item.id === productId ? { ...item, qty: (parseInt(item.qty) || 0) - 1 } : item
                )
                .filter((item) => (parseInt(item.qty) || 0) > 0)
        );
    };

    const removeItem = (productId) => {
        setCart((prev) => prev.filter((item) => item.id !== productId));
    };

    // Handler untuk input qty manual
    const handleQtyChange = (productId, qty) => {
        setCart((prev) =>
            prev.map((item) =>
                item.id === productId ? { ...item, qty: qty } : item
            )
        );
    };

    const updateItemDiscount = (productId, discount) => {
        setCart((prev) =>
            prev.map((item) =>
                item.id === productId ? { ...item, discount: parseFloat(discount) || 0 } : item
            )
        );
    };

    const handleBarcodeKeyDown = (e) => {
        if (e.key === 'Enter') {
            const code = e.target.value.trim();
            if (code) {
                const product = initialProducts.find((p) => p.product_code === code);
                if (product) {
                    addToCart(product);
                } else {
                    alert('Produk dengan kode tersebut tidak ditemukan.');
                }
                e.target.value = '';
                setSearchTerm('');
            }
        }
    };

    const clearCart = () => {
        if (cart.length === 0) return;
        setCart([]);
        setCustomerName('');
        setDiscountValue(0);
        setDiscountType('nominal');
        setNotes('');
        setShowPaymentModal(false);
    };

    // FIX: handleCheckout dengan callback Inertia yang benar
    const handleCheckout = (paymentData) => {
        if (cart.length === 0) {
            alert('Keranjang belanja kosong!');
            return;
        }

        const saleData = {
            customer_name: customerName || null,
            customer_id: paymentData.customer_id || null,
            payment_method: paymentMethod,
            discount_type: discountValue > 0 ? discountType : null,
            discount_value: discountValue,
            discount_amount: discountAmount,
            notes: notes || null,
            paid_amount: paymentData.paid_amount || grandTotal,
            change: paymentData.change || 0,
            reference_number: paymentData.reference_number || null,
            bank_name: paymentData.bank_name || null,
            bank_account_name: paymentData.bank_account_name || null,
            due_date: paymentData.due_date || null,
            items: cart.map((item) => ({
                product_id: item.id,
                quantity: parseInt(item.qty) || 0,
                selling_price: item.selling_price,
                discount: item.discount || 0,
            })),
        };

        router.post(route('store.transactions.store'), saleData, {
            onBefore: () => setProcessing(true),
            onSuccess: () => {
                setCart([]);
                setCustomerName('');
                setDiscountValue(0);
                setDiscountType('nominal');
                setNotes('');
                setShowPaymentModal(false);
            },
            onError: (errors) => {
                alert(Object.values(errors).flat().join('\n'));
            },
            onFinish: () => setProcessing(false),
        });
    };

    return (
        <AppLayout>
            <div className="flex flex-col lg:flex-row gap-0 h-[calc(100vh-8rem)] overflow-hidden">
                {/* LEFT: Products */}
                <div className="flex-1 flex flex-col min-h-0 min-w-0 p-4 lg:p-6">
                    <div className="flex gap-2 mb-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-base-content/40" />
                            <input
                                ref={barcodeInputRef}
                                type="text"
                                placeholder="Scan barcode atau cari produk..."
                                className="input input-bordered w-full pl-10 text-sm"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                onKeyDown={handleBarcodeKeyDown}
                                autoFocus
                            />
                            {searchTerm && (
                                <button onClick={() => setSearchTerm('')} className="absolute right-3 top-1/2 -translate-y-1/2">
                                    <X className="w-4 h-4 text-base-content/40 hover:text-base-content" />
                                </button>
                            )}
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto pr-1">
                        <ProductGrid products={filteredProducts} onProductClick={addToCart} />
                    </div>
                </div>

                {/* RIGHT: Cart */}
                <div className="w-full lg:w-96 h-full flex-shrink-0 border-l-2 border-base-300 bg-base-100">
                    <div className="flex flex-col h-full">
                        <div className="flex-shrink-0 p-4 border-b border-base-300 bg-base-100">
                            <div className="flex items-center justify-between mb-3">
                                <h2 className="text-lg font-bold flex items-center gap-2">
                                    <ShoppingCart className="w-5 h-5 text-primary" /> Keranjang
                                </h2>
                                {cart.length > 0 && (
                                    <button onClick={clearCart} className="btn btn-ghost btn-xs text-error gap-1">
                                        <RotateCcw className="w-3 h-3" /> Reset
                                    </button>
                                )}
                            </div>
                            <div className="flex items-center justify-between text-sm text-base-content/50 mb-3">
                                <span>{totalItems} item</span>
                                <span>{formatCurrency(subtotal)}</span>
                            </div>
                            <div className="relative">
                                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
                                <input
                                    type="text"
                                    placeholder="Nama Customer (opsional)"
                                    className="input input-bordered input-sm w-full pl-9"
                                    value={customerName}
                                    onChange={(e) => setCustomerName(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-2 min-h-0 border-b border-base-300">
                            {cart.length === 0 ? (
                                <div className="text-center py-12 text-base-content/50">
                                    <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                    <p className="text-sm">Keranjang kosong</p>
                                    <p className="text-xs mt-1">Scan barcode atau klik produk</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <CartItem
                                        key={item.id}
                                        item={item}
                                        onIncrease={increaseQty}
                                        onDecrease={decreaseQty}
                                        onRemove={removeItem}
                                        onQtyChange={handleQtyChange}
                                        onDiscountChange={updateItemDiscount}
                                    />
                                ))
                            )}
                        </div>

                        <div className="flex-shrink-0">
                            <CartSummary
                                subtotal={subtotal}
                                discountType={discountType}
                                discountValue={discountValue}
                                discountAmount={discountAmount}
                                grandTotal={grandTotal}
                                totalItems={totalItems}
                                paymentMethod={paymentMethod}
                                paymentMethods={payment_methods}
                                notes={notes}
                                needApproval={needApproval}
                                discountPercent={discountPercent}
                                onChangeDiscountType={setDiscountType}
                                onChangeDiscountValue={setDiscountValue}
                                onChangePaymentMethod={setPaymentMethod}
                                onChangeNotes={setNotes}
                                onCheckout={() => setShowPaymentModal(true)}
                                onClearCart={clearCart}
                                processing={processing}
                            />
                        </div>
                    </div>
                </div>
            </div>

            <PaymentModal
                open={showPaymentModal}
                onClose={() => setShowPaymentModal(false)}
                total={grandTotal}
                paymentMethod={paymentMethod}
                customers={customers}
                onConfirm={handleCheckout}
                loading={processing}
            />
        </AppLayout>
    );
}

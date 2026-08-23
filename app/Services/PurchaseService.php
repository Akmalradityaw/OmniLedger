<?php

namespace App\Services;

use App\Events\StockLow;
use App\Models\Product;
use App\Models\Purchase;
use App\Models\PurchaseItem;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class PurchaseService
{
    protected ProductService $productService;
    protected CashFlowService $cashFlowService;

    public function __construct(ProductService $productService, CashFlowService $cashFlowService)
    {
        $this->productService = $productService;
        $this->cashFlowService = $cashFlowService;
    }

    public function create(array $data): Purchase
    {
        return DB::transaction(function () use ($data) {
            $invoiceNumber = $this->generateInvoiceNumber($data['store_id']);

            $totalPrice = 0;
            $items = [];

            foreach ($data['items'] as $item) {
                $subtotal = $item['quantity'] * $item['purchase_price'];
                $totalPrice += $subtotal;
                $items[] = [
                    'product_id' => $item['product_id'],
                    'quantity' => $item['quantity'],
                    'purchase_price' => $item['purchase_price'],
                    'subtotal' => $subtotal,
                ];
            }

            $purchase = Purchase::create([
                'store_id' => $data['store_id'],
                'invoice_number' => $invoiceNumber,
                'supplier_id' => $data['supplier_id'] ?? null,
                'user_id' => $data['user_id'] ?? auth()->id(),
                'total_price' => $totalPrice,
                'notes' => $data['notes'] ?? null,
            ]);

            foreach ($items as $item) {
                $item['purchase_id'] = $purchase->id;
                PurchaseItem::create($item);

                $product = Product::findOrFail($item['product_id']);
                $this->productService->addStock($product, $item['quantity']);
            }

            $this->cashFlowService->recordOut(
                storeId: $data['store_id'],
                amount: $totalPrice,
                description: "Pembelian #{$invoiceNumber}",
                referenceType: 'purchase',
                referenceId: $purchase->id
            );

            return $purchase->load('items.product');
        });
    }

    /**
     * Cek stok menipis & kirim notifikasi ke owner toko.
     */
    public function checkLowStockAndNotify(int $storeId): void
    {
        $lowStockProducts = Product::where('store_id', $storeId)
            ->whereColumn('stock', '<=', 'min_stock')
            ->where('is_active', true)
            ->get();

        if ($lowStockProducts->isEmpty()) return;

        // Ambil user dengan role owner di toko ini
        $owners = User::where('store_id', $storeId)
            ->whereHas('roles', fn($q) => $q->where('name', 'owner'))
            ->get();

        foreach ($lowStockProducts as $product) {
            // Trigger event
            event(new StockLow($product));

            // Kirim notifikasi database ke semua owner
            foreach ($owners as $owner) {
                $owner->notify(new \App\Notifications\StockLowNotification($product));
            }
        }
    }

    private function generateInvoiceNumber(int $storeId): string
    {
        $prefix = 'PO-' . $storeId . '-' . Carbon::now()->format('Ymd');
        $lastPurchase = Purchase::where('store_id', $storeId)
            ->whereDate('created_at', Carbon::today())
            ->latest()
            ->first();

        if ($lastPurchase) {
            $lastNumber = (int) substr($lastPurchase->invoice_number, -4);
            $newNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
        } else {
            $newNumber = '0001';
        }

        return $prefix . '-' . $newNumber;
    }

    public function cancel(Purchase $purchase): void
    {
        DB::transaction(function () use ($purchase) {
            foreach ($purchase->items as $item) {
                $product = $item->product;
                $product->decrement('stock', $item->quantity);
            }
            $purchase->cashFlow()->delete();
            $purchase->delete();
        });
    }
}

<?php

namespace App\Services;

use App\Models\Product;
use App\Models\Sale;
use App\Models\SaleItem;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;

class SaleService
{
    protected ProductService $productService;
    protected CashFlowService $cashFlowService;

    public function __construct(ProductService $productService, CashFlowService $cashFlowService)
    {
        $this->productService = $productService;
        $this->cashFlowService = $cashFlowService;
    }

    /**
     * Membuat transaksi penjualan baru.
     */
    public function create(array $data): Sale
    {
        return DB::transaction(function () use ($data) {
            $invoiceNumber = $this->generateInvoiceNumber($data['store_id']);

            $subtotal = 0;
            $items = [];

            // 1. Validasi stok & hitung subtotal
            foreach ($data['items'] as $item) {
                $product = Product::where('id', $item['product_id'])
                    ->where('store_id', $data['store_id'])
                    ->lockForUpdate()
                    ->firstOrFail();

                if ($product->stock < $item['quantity']) {
                    throw new \Exception(
                        "Stok '{$product->name}' tidak mencukupi. Tersedia: {$product->stock}, Dibutuhkan: {$item['quantity']}"
                    );
                }

                $itemDiscount = $item['discount'] ?? 0;
                $itemSubtotal = ($item['quantity'] * $item['selling_price']) - $itemDiscount;
                $subtotal += $itemSubtotal;

                $items[] = [
                    'product_id' => $item['product_id'],
                    'quantity' => $item['quantity'],
                    'selling_price' => $item['selling_price'],
                    'discount' => $itemDiscount,
                    'subtotal' => $itemSubtotal,
                ];
            }

            // 2. Hitung diskon & grand total
            $discountType = $data['discount_type'] ?? null;
            $discountValue = $data['discount_value'] ?? 0;
            $discountAmount = $data['discount_amount'] ?? 0;

            if ($discountType === 'persen' && $discountAmount === 0) {
                $discountAmount = $subtotal * ($discountValue / 100);
            } elseif ($discountType === 'nominal' && $discountAmount === 0) {
                $discountAmount = $discountValue;
            }

            $grandTotal = $subtotal - $discountAmount;

            // 3. Simpan Sale dengan field baru
            $sale = Sale::create([
                'store_id' => $data['store_id'],
                'invoice_number' => $invoiceNumber,
                'user_id' => $data['user_id'] ?? auth()->id(),
                'customer_name' => $data['customer_name'] ?? null,
                'customer_id' => $data['customer_id'] ?? null,
                'payment_method' => $data['payment_method'] ?? 'cash',
                'reference_number' => $data['reference_number'] ?? null,
                'bank_name' => $data['bank_name'] ?? null,
                'bank_account_name' => $data['bank_account_name'] ?? null,
                'due_date' => $data['due_date'] ?? null,
                'subtotal' => $subtotal,
                'discount_type' => $discountType,
                'discount_value' => $discountValue,
                'discount_amount' => $discountAmount,
                'grand_total' => $grandTotal,
                'paid_amount' => $data['paid_amount'] ?? $grandTotal,
                'change_amount' => $data['change_amount'] ?? $data['change'] ?? 0,
                'notes' => $data['notes'] ?? null,
            ]);

            // 4. Simpan Sale Items & Kurangi Stok
            foreach ($items as $item) {
                $item['sale_id'] = $sale->id;
                SaleItem::create($item);

                $product = Product::findOrFail($item['product_id']);
                $this->productService->reduceStock($product, $item['quantity']);
            }

            // 5. Catat arus kas MASUK
            $this->cashFlowService->recordIn(
                storeId: $data['store_id'],
                amount: $grandTotal,
                description: "Penjualan #{$invoiceNumber}",
                referenceType: 'sale',
                referenceId: $sale->id
            );

            return $sale->load('items.product');
        });
    }

    /**
     * Generate nomor invoice penjualan.
     */
    private function generateInvoiceNumber(int $storeId): string
    {
        $prefix = 'INV-' . $storeId . '-' . Carbon::now()->format('Ymd');
        $lastSale = Sale::where('store_id', $storeId)
            ->whereDate('created_at', Carbon::today())
            ->latest()
            ->first();

        if ($lastSale) {
            $lastNumber = (int) substr($lastSale->invoice_number, -4);
            $newNumber = str_pad($lastNumber + 1, 4, '0', STR_PAD_LEFT);
        } else {
            $newNumber = '0001';
        }

        return $prefix . '-' . $newNumber;
    }

    /**
     * Refund / batalkan penjualan.
     */
    public function refund(Sale $sale): void
    {
        DB::transaction(function () use ($sale) {
            foreach ($sale->items as $item) {
                $product = $item->product;
                $product->increment('stock', $item->quantity);
            }

            $sale->cashFlow()->delete();
            $sale->delete();
        });
    }
}

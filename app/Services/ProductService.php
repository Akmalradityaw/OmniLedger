<?php

namespace App\Services;

use App\Models\Product;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

class ProductService
{
    /**
     * Membuat produk baru.
     * Stok awal selalu 0, stok hanya bertambah dari pembelian.
     */
    public function create(array $data): Product
    {
        $data['slug'] = Str::slug($data['name']);
        $data['stock'] = 0; // STOK AWAL SELALU 0

        return Product::create($data);
    }

    /**
     * Update produk.
     * Harga beli & harga jual BISA diubah, tapi STOK TIDAK BOLEH diubah langsung.
     */
    public function update(Product $product, array $data): Product
    {
        if (isset($data['name'])) {
            $data['slug'] = Str::slug($data['name']);
        }

        // STOK TIDAK BOLEH DIUBAH LANGSUNG (hanya via pembelian/penjualan)
        unset($data['stock']);

        $product->update($data);
        return $product->fresh();
    }

    /**
     * Soft delete / nonaktifkan produk.
     * Produk tidak benar-benar dihapus, hanya dinonaktifkan.
     */
    public function deactivate(Product $product): Product
    {
        $product->update(['is_active' => false]);
        return $product;
    }

    /**
     * Mengaktifkan kembali produk.
     */
    public function activate(Product $product): Product
    {
        $product->update(['is_active' => true]);
        return $product;
    }

    /**
     * Menambah stok produk (dipanggil dari PurchaseService).
     * STOK = STOK + QUANTITY (BUKAN stok = quantity!)
     */
    public function addStock(Product $product, int $quantity): Product
    {
        $product->increment('stock', $quantity);
        return $product->fresh();
    }

    /**
     * Mengurangi stok produk (dipanggil dari SaleService).
     * Validasi stok tidak boleh minus.
     */
    public function reduceStock(Product $product, int $quantity): Product
    {
        if ($product->stock < $quantity) {
            throw new \Exception("Stok produk '{$product->name}' tidak mencukupi. Stok tersedia: {$product->stock}, dibutuhkan: {$quantity}");
        }

        $product->decrement('stock', $quantity);
        return $product->fresh();
    }

    /**
     * Cek produk dengan stok menipis (di bawah min_stock).
     */
    public function getLowStockProducts(int $storeId = null)
    {
        $query = Product::whereColumn('stock', '<=', 'min_stock')
            ->where('is_active', true);

        if ($storeId) {
            $query->where('store_id', $storeId);
        }

        return $query->get();
    }

    /**
     * Generate barcode image untuk produk (placeholder untuk nanti).
     */
    public function generateBarcode(Product $product): string
    {
        // TODO: Implement barcode generation dengan library seperti milon/barcode
        // Untuk sekarang return path kosong
        return '';
    }

    /**
     * Cari produk berdasarkan product_code (untuk scan barcode di POS).
     */
    public function findByCode(string $code, int $storeId): ?Product
    {
        return Product::where('product_code', $code)
            ->where('store_id', $storeId)
            ->where('is_active', true)
            ->first();
    }
}

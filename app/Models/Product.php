<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'category_id',
        'unit_id',
        'product_code',
        'name',
        'slug',
        'barcode_image',
        'purchase_price',
        'selling_price',
        'stock',
        'min_stock',
        'description',
        'is_active',
    ];

    protected $casts = [
        'purchase_price' => 'decimal:2',
        'selling_price' => 'decimal:2',
        'is_active' => 'boolean',
    ];

    // Relasi: produk belongs to store
    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    // Relasi: produk belongs to category
    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    // Relasi: produk belongs to unit
    public function unit()
    {
        return $this->belongsTo(Unit::class);
    }

    // Relasi: 1 produk ada di banyak purchase_items
    public function purchaseItems()
    {
        return $this->hasMany(PurchaseItem::class);
    }

    // Relasi: 1 produk ada di banyak sale_items
    public function saleItems()
    {
        return $this->hasMany(SaleItem::class);
    }

    // Helper: cek apakah stok menipis
    public function isLowStock(): bool
    {
        return $this->stock <= $this->min_stock;
    }

    // Helper: nilai total stok (harga beli)
    public function totalStockValue(): float
    {
        return $this->stock * $this->purchase_price;
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PurchaseItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'purchase_id',
        'product_id',
        'quantity',
        'purchase_price',
        'subtotal',
    ];

    protected $casts = [
        'purchase_price' => 'decimal:2',
        'subtotal' => 'decimal:2',
    ];

    // Relasi: item belongs to purchase
    public function purchase()
    {
        return $this->belongsTo(Purchase::class);
    }

    // Relasi: item belongs to product
    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}

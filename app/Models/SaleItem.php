<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SaleItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'sale_id',
        'product_id',
        'quantity',
        'selling_price',
        'discount',
        'subtotal',
    ];

    protected $casts = [
        'selling_price' => 'decimal:2',
        'discount' => 'decimal:2',
        'subtotal' => 'decimal:2',
    ];

    // Relasi: item belongs to sale
    public function sale()
    {
        return $this->belongsTo(Sale::class);
    }

    // Relasi: item belongs to product
    public function product()
    {
        return $this->belongsTo(Product::class);
    }
}

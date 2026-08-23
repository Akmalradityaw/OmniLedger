<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Purchase extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'invoice_number',
        'supplier_id',
        'user_id',
        'total_price',
        'notes',
    ];

    protected $casts = [
        'total_price' => 'decimal:2',
    ];

    // Relasi: pembelian belongs to store
    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    // Relasi: pembelian belongs to supplier
    public function supplier()
    {
        return $this->belongsTo(Supplier::class);
    }

    // Relasi: pembelian diinput oleh user
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relasi: 1 pembelian punya banyak item
    public function items()
    {
        return $this->hasMany(PurchaseItem::class);
    }

    // Relasi: 1 pembelian punya 1 arus kas (polymorphic)
    public function cashFlow()
    {
        return $this->morphOne(CashFlow::class, 'reference');
    }
}

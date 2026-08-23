<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Supplier extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'name',
        'contact_person',
        'phone',
        'email',
        'address',
        'description',
        'is_active',
    ];

    protected $casts = [
        'is_active' => 'boolean',
    ];

    // Relasi: supplier belongs to store
    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    // Relasi: 1 supplier punya banyak transaksi pembelian
    public function purchases()
    {
        return $this->hasMany(Purchase::class);
    }
}

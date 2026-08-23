<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Unit extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'name',
        'abbreviation',
    ];

    // Relasi: unit belongs to store
    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    // Relasi: 1 unit punya banyak produk
    public function products()
    {
        return $this->hasMany(Product::class);
    }
}

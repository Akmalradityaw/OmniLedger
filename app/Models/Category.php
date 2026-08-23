<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'name',
        'slug',
        'description',
    ];

    // Relasi: kategori belongs to store
    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    // Relasi: 1 kategori punya banyak produk
    public function products()
    {
        return $this->hasMany(Product::class);
    }
}

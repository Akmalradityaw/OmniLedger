<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Plan extends Model
{
    use HasFactory;

    protected $fillable = [
        'slug',
        'name',
        'price',
        'description',
        'features',
        'is_active',
        'sort_order',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'features' => 'array',
        'is_active' => 'boolean',
    ];

    // Scope: hanya plan aktif
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    // Scope: urut berdasarkan sort_order
    public function scopeOrdered($query)
    {
        return $query->orderBy('sort_order');
    }
}

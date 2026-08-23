<?php

namespace App\Models;

use App\Traits\HasStoreScope;                                                                                   
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CashFlow extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'type',
        'amount',
        'description',
        'reference_type',
        'reference_id',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
    ];

    // Relasi: cash flow belongs to store
    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    // Relasi polymorphic: bisa reference ke Purchase, Sale, Expense, dll
    public function reference()
    {
        return $this->morphTo();
    }
}

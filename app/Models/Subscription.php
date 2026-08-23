<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Subscription extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'plan',
        'price',
        'start_date',
        'end_date',
        'status',
        'payment_proof',
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'start_date' => 'date',
        'end_date' => 'date',
    ];

    // Relasi: subscription belongs to store
    public function store()
    {
        return $this->belongsTo(Store::class);
    }
}

<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'key',
        'value',
        'type',
        'group',
    ];

    // Relasi: setting belongs to store (NULL untuk setting global)
    public function store()
    {
        return $this->belongsTo(Store::class);
    }
}

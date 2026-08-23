<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Backup extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'user_id',
        'filename',
        'file_size',
        'format',
        'type',
    ];

    // Relasi: backup belongs to store (NULL untuk backup global)
    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    // Relasi: backup dibuat oleh user
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}

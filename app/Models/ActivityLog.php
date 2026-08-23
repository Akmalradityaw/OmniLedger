<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ActivityLog extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'user_id',
        'action',
        'module',
        'description',
        'ip_address',
        'user_agent',   
    ];

    // Relasi: activity log belongs to store
    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    // Relasi: activity log dilakukan oleh user
    public function user()
    {
        return $this->belongsTo(User::class);
    }
}

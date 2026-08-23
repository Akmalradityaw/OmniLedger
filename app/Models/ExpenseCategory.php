<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ExpenseCategory extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'name',
    ];

    // Relasi: kategori pengeluaran belongs to store
    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    // Relasi: 1 kategori punya banyak pengeluaran
    public function expenses()
    {
        return $this->hasMany(Expense::class);
    }
}

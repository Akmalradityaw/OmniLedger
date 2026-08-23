<?php

namespace App\Models;

use App\Traits\HasStoreScope;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Expense extends Model
{
    use HasFactory, HasStoreScope;

    protected $fillable = [
        'store_id',
        'user_id',
        'expense_category_id',
        'amount',
        'description',
        'receipt_image',
    ];

    protected $casts = [
        'amount' => 'decimal:2',
    ];

    // Relasi: pengeluaran belongs to store
    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    // Relasi: pengeluaran diinput oleh user
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // Relasi: pengeluaran belongs to expense category
    public function expenseCategory()
    {
        return $this->belongsTo(ExpenseCategory::class);
    }

    // Relasi: 1 pengeluaran punya 1 arus kas (polymorphic)
    public function cashFlow()
    {
        return $this->morphOne(CashFlow::class, 'reference');
    }
}

<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Store extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'slug',
        'domain',
        'email',
        'phone',
        'address',
        'logo',
        'primary_color',
        'secondary_color',
        'footer_text',
        'subscription_plan',
        'subscription_expired_at',
        'status',
    ];

    protected $casts = [
        'subscription_expired_at' => 'datetime',
    ];

    // Relasi: 1 toko punya banyak user
    public function users()
    {
        return $this->hasMany(User::class);
    }

    // Relasi: 1 toko punya banyak role
    public function roles()
    {
        return $this->hasMany(Role::class);
    }

    // Relasi: 1 toko punya banyak produk
    public function products()
    {
        return $this->hasMany(Product::class);
    }

    // Relasi: 1 toko punya banyak kategori
    public function categories()
    {
        return $this->hasMany(Category::class);
    }

    // Relasi: 1 toko punya banyak supplier
    public function suppliers()
    {
        return $this->hasMany(Supplier::class);
    }

    // Relasi: 1 toko punya banyak transaksi penjualan
    public function sales()
    {
        return $this->hasMany(Sale::class);
    }

    // Relasi: 1 toko punya banyak transaksi pembelian
    public function purchases()
    {
        return $this->hasMany(Purchase::class);
    }

    // Relasi: 1 toko punya banyak arus kas
    public function cashFlows()
    {
        return $this->hasMany(CashFlow::class);
    }

    // Relasi: 1 toko punya banyak pengeluaran
    public function expenses()
    {
        return $this->hasMany(Expense::class);
    }

    // Relasi: 1 toko punya banyak setting
    public function settings()
    {
        return $this->hasMany(Setting::class);
    }

    // Relasi: 1 toko punya banyak backup
    public function backups()
    {
        return $this->hasMany(Backup::class);
    }

    // Relasi: 1 toko punya banyak activity log
    public function activityLogs()
    {
        return $this->hasMany(ActivityLog::class);
    }

    // Relasi: 1 toko punya banyak subscription
    public function subscriptions()
    {
        return $this->hasMany(Subscription::class);
    }
}

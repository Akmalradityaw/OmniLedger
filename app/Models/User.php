<?php

namespace App\Models;

use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable implements MustVerifyEmail
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'store_id',
        'name',
        'email',
        'password',
        'avatar',
        'is_active',
        'last_login_at',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed',
        'is_active' => 'boolean',
        'last_login_at' => 'datetime',
    ];

    public function store()
    {
        return $this->belongsTo(Store::class);
    }

    public function roles()
    {
        return $this->belongsToMany(Role::class, 'role_user')->withTimestamps();
    }

    public function sales()
    {
        return $this->hasMany(Sale::class);
    }

    public function purchases()
    {
        return $this->hasMany(Purchase::class);
    }

    public function expenses()
    {
        return $this->hasMany(Expense::class);
    }

    public function backups()
    {
        return $this->hasMany(Backup::class);
    }

    public function activityLogs()
    {
        return $this->hasMany(ActivityLog::class);
    }

    /**
     * Cek apakah user adalah Super Admin (store_id = NULL).
     */
    public function isSuperAdmin(): bool
    {
        // Super Admin: store_id = null
        if (is_null($this->store_id)) {
            return true;
        }

        // Admin Role: punya role dengan is_admin = true
        return $this->roles()->where('is_admin', true)->exists();
    }

    /**
     * Cek apakah user memiliki role tertentu.
     */
    public function hasRole(string $roleName): bool
    {
        return $this->getActiveRoles()->contains('name', $roleName);
    }

    /**
     * Cek apakah user memiliki permission tertentu.
     * Support active_role_id dari session.
     */
    public function hasPermission(string $permissionName): bool
    {
        return $this->getActiveRoles()
            ->flatMap->permissions
            ->contains('name', $permissionName);
    }

    /**
     * Dapatkan roles yang aktif.
     * Jika ada session active_role_id, filter hanya role itu.
     */
    public function getActiveRoles()
    {
        $activeRoleId = session('active_role_id');

        if ($activeRoleId && $this->roles->contains('id', $activeRoleId)) {
            return $this->roles->where('id', $activeRoleId);
        }

        return $this->roles;
    }

    /**
     * Dapatkan active role (untuk ditampilkan di UI).
     */
    public function getActiveRoleAttribute()
    {
        $activeRoleId = session('active_role_id');

        if ($activeRoleId) {
            return $this->roles->firstWhere('id', $activeRoleId);
        }

        return $this->roles->first();
    }
}

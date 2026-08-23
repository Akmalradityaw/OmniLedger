<?php

namespace App\Scopes;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Scope;
use Illuminate\Support\Facades\Auth;

class StoreScope implements Scope
{
    /**
     * Apply the scope to a given Eloquent query builder.
     *
     * Otomatis filter data berdasarkan store_id user yang sedang login.
     * Super Admin (store_id = NULL) bisa melihat SEMUA data.
     */
    public function apply(Builder $builder, Model $model): void
    {
        // Jika ada user yang login
        if (Auth::check()) {
            $user = Auth::user();

            // Super Admin bisa lihat semua data (tidak difilter)
            if ($user->isSuperAdmin()) {
                return;
            }

            // User biasa hanya bisa lihat data tokonya sendiri
            if ($user->store_id) {
                $builder->where($model->getTable() . '.store_id', $user->store_id);
            }
        }
    }
}

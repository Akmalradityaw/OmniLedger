<?php

namespace App\Http\Middleware;

use App\Models\Store;
use Closure;
use Illuminate\Http\Request;

class SetActiveStore
{
    /**
     * Set active store context untuk user non-Super Admin.
     * Middleware ini memastikan user hanya mengakses data tokonya sendiri.
     */
    public function handle(Request $request, Closure $next): mixed
    {
        $user = $request->user();

        // Super Admin bisa akses semua
        if ($user && $user->isSuperAdmin()) {
            return $next($request);
        }

        // User biasa harus punya store_id
        if ($user && $user->store_id) {
            // Cek apakah toko masih aktif
            $store = Store::find($user->store_id);

            if (!$store || $store->status !== 'active') {
                if ($request->inertia()) {
                    return redirect()->route('dashboard')->with('error', 'Toko Anda tidak aktif atau telah ditangguhkan.');
                }
                return response()->json(['message' => 'Toko tidak aktif.'], 403);
            }

            // Cek subscription expired
            if ($store->subscription_expired_at && now()->gt($store->subscription_expired_at)) {
                if ($request->inertia()) {
                    return redirect()->route('dashboard')->with('warning', 'Langganan Anda telah berakhir. Silakan perpanjang.');
                }
            }
        }

        return $next($request);
    }
}

<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;

class CheckStoreSubscription
{
    /**
     * Memeriksa apakah subscription toko masih aktif.
     */
    public function handle(Request $request, Closure $next): mixed
    {
        $user = $request->user();

        // Super Admin tidak terpengaruh
        if (!$user || $user->isSuperAdmin()) {
            return $next($request);
        }

        $store = $user->store;

        if ($store && $store->status === 'expired') {
            if ($request->inertia()) {
                return redirect()->route('subscription.expired');
            }
            return response()->json(['message' => 'Langganan telah berakhir.'], 402);
        }

        if ($store && $store->status === 'suspended') {
            if ($request->inertia()) {
                return redirect()->route('subscription.suspended');
            }
            return response()->json(['message' => 'Toko ditangguhkan.'], 403);
        }

        return $next($request);
    }
}

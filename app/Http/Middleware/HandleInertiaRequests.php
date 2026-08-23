<?php

namespace App\Http\Middleware;

use App\Models\Store;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @var string
     */
    protected $rootView = 'app';  // <-- HAPUS type hint ": string"

    /**
     * Determines the current asset version.
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     */
    public function share(Request $request): array
    {
        return array_merge(parent::share($request), [
            // Auth
            'auth' => [
                'user' => $request->user() ? $this->formatUser($request->user()) : null,
            ],

            // Flash messages (pakai closure biar lazy)
            'flash' => [
                'success' => fn() => $request->session()->get('success'),
                'error' => fn() => $request->session()->get('error'),
                'warning' => fn() => $request->session()->get('warning'),
                'info' => fn() => $request->session()->get('info'),
            ],

            // Ziggy routes untuk React
            'ziggy' => fn() => [
                ...(new Ziggy())->toArray(),
                'location' => $request->url(),
            ],

            // Active store info
            'activeStore' => $this->getActiveStore($request),

            // App settings global
            'appSettings' => [
                'name' => config('app.name', 'OmniLedger'),
                'timezone' => config('app.timezone', 'Asia/Jakarta'),
                'currency' => config('app.currency', 'Rp'),
            ],
        ]);
    }

    /**
     * Format user data untuk frontend.
     */
    private function formatUser($user): array
    {
        if (!$user) return [];

        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'avatar' => $user->avatar ? asset('storage/' . $user->avatar) : null,
            'is_active' => (bool) $user->is_active,
            'is_super_admin' => $user->isSuperAdmin(),
            'store_id' => $user->store_id,
            'roles' => $user->roles->map(fn($role) => [
                'name' => $role->name,
                'display_name' => $role->display_name,
            ])->values(),
            'permissions' => $user->roles->flatMap->permissions->pluck('name')->unique()->values(),
            'active_role_id' => session('active_role_id'),
            'active_role' => $user->active_role ? [
                'id' => $user->active_role->id,
                'name' => $user->active_role->name,
                'display_name' => $user->active_role->display_name,
            ] : null,
        ];
    }

    /**
     * Mendapatkan informasi toko aktif.
     */
    private function getActiveStore(Request $request): ?array
    {
        $user = $request->user();

        if (!$user) return null;

        // Cek apakah user adalah admin (Super Admin atau Admin Role)
        $isAdmin = $user->isSuperAdmin() || $user->roles()->where('is_admin', true)->exists();

        if ($isAdmin) {
            return null; // Admin tidak punya activeStore
        }

        $store = Store::find($user->store_id);

        if (!$store) return null;

        return [
            'id' => $store->id,
            'name' => $store->name,
            'slug' => $store->slug,
            'logo' => $store->logo ? asset('storage/' . $store->logo) : null,
            'primary_color' => $store->primary_color ?? '#F59E0B',
            'secondary_color' => $store->secondary_color ?? '#3B82F6',
            'status' => $store->status,
            'subscription_plan' => $store->subscription_plan,
            'subscription_expired_at' => $store->subscription_expired_at,
        ];
    }
}

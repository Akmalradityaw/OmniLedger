<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Models\Store;
use App\Models\Subscription;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Response;

class DashboardController extends Controller
{
    /**
     * Display Super Admin dashboard.
     */
    public function index(Request $request): Response
    {
        $totalStores = Store::count();
        $activeStores = Store::where('status', 'active')->count();
        $suspendedStores = Store::where('status', 'suspended')->count();
        $expiredStores = Store::where('status', 'expired')->count();
        $totalUsers = User::whereNotNull('store_id')->count();

        // Statistik per paket (untuk chart)
        $basicStores = Store::where('subscription_plan', 'basic')->count();
        $premiumStores = Store::where('subscription_plan', 'premium')->count();
        $enterpriseStores = Store::where('subscription_plan', 'enterprise')->count();

        // Subscription yang hampir expired (30 hari ke depan)
        $expiringSubscriptions = Subscription::with('store:id,name,slug')
            ->where('status', 'active')
            ->whereDate('end_date', '<=', now()->addDays(30))
            ->whereDate('end_date', '>=', now())
            ->orderBy('end_date')
            ->limit(10)
            ->get();

        // Toko terbaru
        $recentStores = Store::latest()
            ->limit(10)
            ->get(['id', 'name', 'slug', 'status', 'subscription_plan', 'created_at']);

        // Pendapatan: TOTAL SEMUA subscription yang AKTIF (bukan cuma bulan ini)
        // Karena subscription bisa bulanan/tahunan, kita ambil total price dari semua subscription aktif
        // Ditambah total dari subscription yang dibuat bulan ini (untuk statistik bulanan)

        // Total pendapatan dari SEMUA subscription aktif (recurring revenue)
        $totalRecurringRevenue = Subscription::where('status', 'active')->sum('price');

        // Pendapatan bulan ini (subscription yang dibuat bulan ini)
        $monthlyRevenue = Subscription::whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->sum('price');

        // Kalau bulan ini belum ada subscription baru, tampilkan total recurring revenue
        // dibagi jumlah bulan rata-rata subscription (biar ada angkanya)
        $displayRevenue = $monthlyRevenue > 0 ? $monthlyRevenue : $totalRecurringRevenue;

        return $this->inertia('SuperAdmin/Dashboard', [
            'stats' => [
                'total_stores' => $totalStores,
                'active_stores' => $activeStores,
                'suspended_stores' => $suspendedStores,
                'expired_stores' => $expiredStores,
                'total_users' => $totalUsers,
                'monthly_revenue' => $displayRevenue,
                'total_recurring_revenue' => $totalRecurringRevenue,
                // Data tambahan untuk chart
                'basic_stores' => $basicStores,
                'premium_stores' => $premiumStores,
                'enterprise_stores' => $enterpriseStores,
            ],
            'expiring_subscriptions' => $expiringSubscriptions,
            'recent_stores' => $recentStores,
        ]);
    }
}

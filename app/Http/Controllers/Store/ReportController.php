<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Services\ReportService;
use Illuminate\Http\Request;
use Inertia\Response;

class ReportController extends Controller
{
    protected ReportService $reportService;

    public function __construct(ReportService $reportService)
    {
        $this->reportService = $reportService;
    }

    /**
     * Sales report.
     */
    public function sales(Request $request): Response
    {
        $storeId = $request->user()->store_id;
        $startDate = $request->date_from ?? now()->startOfMonth()->format('Y-m-d');
        $endDate = $request->date_to ?? now()->format('Y-m-d');

        $salesPerDay = $this->reportService->salesPerDay($storeId, $startDate, $endDate);
        $topProducts = $this->reportService->topSellingProducts($storeId, 10);

        return $this->inertia('Store/Reports/Sales', [
            'sales_per_day' => $salesPerDay,
            'top_products' => $topProducts,
            'filters' => compact('startDate', 'endDate'),
        ]);
    }

    /**
     * Financial report (Profit & Loss).
     */
    public function financial(Request $request): Response
    {
        $storeId = $request->user()->store_id;
        $startDate = $request->date_from ?? now()->startOfMonth()->format('Y-m-d');
        $endDate = $request->date_to ?? now()->format('Y-m-d');

        $profitLoss = $this->reportService->profitLoss($storeId, $startDate, $endDate);

        return $this->inertia('Store/Reports/Financial', [
            'profit_loss' => $profitLoss,
            'filters' => compact('startDate', 'endDate'),
        ]);
    }

    /**
     * Stock report.
     */
    public function stock(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $lowStockProducts = \App\Models\Product::where('store_id', $storeId)
            ->whereColumn('stock', '<=', 'min_stock')
            ->where('is_active', true)
            ->with('category:id,name')
            ->get();

        return $this->inertia('Store/Reports/Stock', [
            'low_stock_products' => $lowStockProducts,
        ]);
    }

    /**
     * Product report.
     */
    public function products(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $topSelling = $this->reportService->topSellingProducts($storeId, 20);

        return $this->inertia('Store/Reports/Products', [
            'top_selling' => $topSelling,
        ]);
    }

    /**
     * Supplier report.
     */
    public function suppliers(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $supplierPurchases = \App\Models\Supplier::where('store_id', $storeId)
            ->withCount('purchases')
            ->withSum('purchases', 'total_price')
            ->orderByDesc('purchases_sum_total_price')
            ->get();

        return $this->inertia('Store/Reports/Suppliers', [
            'supplier_purchases' => $supplierPurchases,
        ]);
    }

    /**
     * User/Cashier performance report.
     */
    public function users(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $userPerformance = \App\Models\User::where('store_id', $storeId)
            ->withCount('sales')
            ->withSum('sales', 'grand_total')
            ->orderByDesc('sales_sum_grand_total')
            ->get(['id', 'name', 'avatar']);

        return $this->inertia('Store/Reports/Users', [
            'user_performance' => $userPerformance,
        ]);
    }

    /**
     * Export report.
     */
    public function export(Request $request, string $type)
    {
        // TODO: Implement export menggunakan Laravel Excel atau mPDF
        // Format: pdf, excel, csv
        $this->flashSuccess('Fitur export akan segera hadir.');
        return back();
    }
}

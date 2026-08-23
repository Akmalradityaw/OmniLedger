<?php

namespace App\Services;

use App\Models\CashFlow;
use App\Models\Product;
use App\Models\Purchase;
use App\Models\Sale;
use App\Models\SaleItem;
use Illuminate\Support\Facades\DB;

class ReportService
{
    /**
     * Laporan penjualan per hari.
     */
    public function salesPerDay(int $storeId, string $startDate, string $endDate): array
    {
        return Sale::where('store_id', $storeId)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->select(
                DB::raw('DATE(created_at) as date'),
                DB::raw('COUNT(*) as total_transactions'),
                DB::raw('SUM(grand_total) as total_sales'),
                DB::raw('SUM(discount_amount) as total_discount')
            )
            ->groupBy('date')
            ->orderBy('date')
            ->get()
            ->toArray();
    }

    /**
     * Laporan penjualan per produk (produk terlaris).
     */
    public function topSellingProducts(int $storeId, int $limit = 10): array
    {
        return SaleItem::whereHas('sale', function ($query) use ($storeId) {
            $query->where('store_id', $storeId);
        })
            ->select(
                'product_id',
                DB::raw('SUM(quantity) as total_qty'),
                DB::raw('SUM(subtotal) as total_revenue')
            )
            ->groupBy('product_id')
            ->orderByDesc('total_qty')
            ->limit($limit)
            ->with('product:id,name')
            ->get()
            ->toArray();
    }

    /**
     * Laporan laba rugi sederhana.
     * Laba kotor = Total penjualan - HPP
     * Laba bersih = Laba kotor - Beban operasional
     */
    public function profitLoss(int $storeId, string $startDate, string $endDate): array
    {
        // Total penjualan
        $totalSales = Sale::where('store_id', $storeId)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->sum('grand_total');

        // HPP (Harga Pokok Penjualan): harga beli x quantity terjual
        $hpp = SaleItem::whereHas('sale', function ($query) use ($storeId, $startDate, $endDate) {
            $query->where('store_id', $storeId)
                ->whereBetween('created_at', [$startDate, $endDate]);
        })
            ->join('products', 'sale_items.product_id', '=', 'products.id')
            ->select(DB::raw('SUM(sale_items.quantity * products.purchase_price) as total_hpp'))
            ->value('total_hpp') ?? 0;

        // Total pengeluaran operasional
        $totalExpenses = \App\Models\Expense::where('store_id', $storeId)
            ->whereBetween('created_at', [$startDate, $endDate])
            ->sum('amount');

        $grossProfit = $totalSales - $hpp;
        $netProfit = $grossProfit - $totalExpenses;

        return [
            'total_sales' => $totalSales,
            'hpp' => $hpp,
            'gross_profit' => $grossProfit,
            'gross_margin_percent' => $totalSales > 0 ? round(($grossProfit / $totalSales) * 100, 2) : 0,
            'total_expenses' => $totalExpenses,
            'net_profit' => $netProfit,
            'net_margin_percent' => $totalSales > 0 ? round(($netProfit / $totalSales) * 100, 2) : 0,
        ];
    }

    /**
     * Ringkasan dashboard.
     */
    public function dashboardSummary(int $storeId): array
    {
        $today = now()->format('Y-m-d');
        $thisMonth = now()->format('Y-m');

        return [
            'today_sales' => Sale::where('store_id', $storeId)
                ->whereDate('created_at', $today)
                ->sum('grand_total'),
            'today_transactions' => Sale::where('store_id', $storeId)
                ->whereDate('created_at', $today)
                ->count(),
            'month_sales' => Sale::where('store_id', $storeId)
                ->whereMonth('created_at', now()->month)
                ->sum('grand_total'),
            'total_products' => Product::where('store_id', $storeId)->count(),
            'low_stock_count' => Product::where('store_id', $storeId)
                ->whereColumn('stock', '<=', 'min_stock')
                ->count(),
            'cash_balance' => (new CashFlowService())->getBalance($storeId),
        ];
    }
}

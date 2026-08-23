<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Models\CashFlow;
use App\Services\CashFlowService;
use Illuminate\Http\Request;
use Inertia\Response;

class CashFlowController extends Controller
{
    protected CashFlowService $cashFlowService;

    public function __construct(CashFlowService $cashFlowService)
    {
        $this->cashFlowService = $cashFlowService;
    }

    /**
     * Display cash flow report.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;
        $startDate = $request->date_from ?? now()->startOfMonth()->format('Y-m-d');
        $endDate = $request->date_to ?? now()->format('Y-m-d');

        $cashFlows = CashFlow::where('store_id', $storeId)
            ->when($request->type, fn($q, $type) => $q->where('type', $type))
            ->when($startDate, fn($q) => $q->whereDate('created_at', '>=', $startDate))
            ->when($endDate, fn($q) => $q->whereDate('created_at', '<=', $endDate))
            ->latest()
            ->paginate(30)
            ->withQueryString();

        $summary = $this->cashFlowService->getSummary($storeId, $startDate . ' 00:00:00', $endDate . ' 23:59:59');
        $currentBalance = $this->cashFlowService->getBalance($storeId);
        $chartData = $this->cashFlowService->getChartData($storeId, $startDate, $endDate);

        return $this->inertia('Store/CashFlow/Index', [
            'cash_flows' => $cashFlows,
            'summary' => $summary,
            'current_balance' => $currentBalance,
            'chart_data' => $chartData,
            'filters' => $request->only(['type', 'date_from', 'date_to']),
        ]);
    }
}

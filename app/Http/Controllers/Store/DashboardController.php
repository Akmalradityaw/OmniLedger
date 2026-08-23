<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Services\ReportService;
use Illuminate\Http\Request;
use Inertia\Response;

class DashboardController extends Controller
{
    protected ReportService $reportService;

    public function __construct(ReportService $reportService)
    {
        $this->reportService = $reportService;
    }

    /**
     * Display store dashboard.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;
        $summary = $this->reportService->dashboardSummary($storeId);

        return $this->inertia('Store/Dashboard', [
            'summary' => $summary,
        ]);
    }
}

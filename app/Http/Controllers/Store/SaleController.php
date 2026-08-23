<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Models\Sale;
use App\Services\SaleService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class SaleController extends Controller
{
    protected SaleService $saleService;

    public function __construct(SaleService $saleService)
    {
        $this->saleService = $saleService;
    }

    /**
     * Display a listing of sales.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $sales = Sale::with(['user:id,name', 'items.product:id,name'])
            ->where('store_id', $storeId)
            ->when($request->search, function ($query, $search) {
                $query->where('invoice_number', 'like', "%{$search}%")
                    ->orWhere('customer_name', 'like', "%{$search}%");
            })
            ->when($request->payment_method, fn($q, $method) => $q->where('payment_method', $method))
            ->when($request->date_from, fn($q, $date) => $q->whereDate('created_at', '>=', $date))
            ->when($request->date_to, fn($q, $date) => $q->whereDate('created_at', '<=', $date))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('Store/Sales/Index', [
            'sales' => $sales,
            'filters' => $request->only(['search', 'payment_method', 'date_from', 'date_to']),
        ]);
    }

    /**
     * Display the specified sale.
     */
    public function show(Sale $sale): Response
    {
        $sale->load(['user:id,name', 'items.product:id,name,product_code', 'store:id,name,address,phone']);

        return $this->inertia('Store/Sales/Show', [
            'sale' => $sale,
        ]);
    }

    /**
     * Show receipt for printing.
     */
    public function receipt(Sale $sale): Response
    {
        $sale->load(['user:id,name', 'items.product:id,name,product_code', 'store:id,name,address,phone,footer_text,logo']);

        return $this->inertia('Store/Sales/Receipt', [
            'sale' => $sale,
        ]);
    }

    /**
     * Refund a sale.
     */
    public function refund(Request $request, Sale $sale): RedirectResponse
    {
        try {
            $this->saleService->refund($sale);
            $this->flashSuccess('Transaksi berhasil di-refund.');
        } catch (\Exception $e) {
            $this->flashError('Refund gagal: ' . $e->getMessage());
        }

        return back();
    }

    /**
     * Get receipt data as JSON (untuk modal).
     */
    public function receiptData(Sale $sale): \Illuminate\Http\JsonResponse
    {
        $sale->load([
            'user:id,name',
            'items.product:id,name,product_code',
            'store:id,name,address,phone,footer_text,logo',
        ]);

        return response()->json(['sale' => $sale]);
    }
}

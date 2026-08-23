<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store\StorePurchaseRequest;
use App\Models\Product;
use App\Models\Purchase;
use App\Models\Supplier;
use App\Services\PurchaseService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class PurchaseController extends Controller
{
    protected PurchaseService $purchaseService;

    public function __construct(PurchaseService $purchaseService)
    {
        $this->purchaseService = $purchaseService;
    }

    /**
     * Display a listing of purchases.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $purchases = Purchase::with(['supplier:id,name', 'user:id,name'])
            ->where('store_id', $storeId)
            ->when($request->search, fn ($q, $s) => $q->where('invoice_number', 'like', "%{$s}%"))
            ->when($request->supplier_id, fn ($q, $id) => $q->where('supplier_id', $id))
            ->when($request->date_from, fn ($q, $d) => $q->whereDate('created_at', '>=', $d))
            ->when($request->date_to, fn ($q, $d) => $q->whereDate('created_at', '<=', $d))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('Store/Purchases/Index', [
            'purchases' => $purchases,
            'filters' => $request->only(['search', 'supplier_id', 'date_from', 'date_to']),
        ]);
    }

    /**
     * Show the form for creating a new purchase.
     */
    public function create(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        return $this->inertia('Store/Purchases/Create', [
            'suppliers' => Supplier::where('store_id', $storeId)->where('is_active', true)->orderBy('name')->get(['id', 'name']),
            'products' => Product::where('store_id', $storeId)->where('is_active', true)->orderBy('name')->get(['id', 'name', 'product_code', 'purchase_price', 'stock', 'unit_id'])->load('unit:id,name,abbreviation'),
        ]);
    }

    /**
     * Store a newly created purchase.
     */
    public function store(StorePurchaseRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['store_id'] = $request->user()->store_id;
        $data['user_id'] = $request->user()->id;

        try {
            $purchase = $this->purchaseService->create($data);

            $this->flashSuccess("Pembelian #{$purchase->invoice_number} berhasil disimpan. Stok produk telah diperbarui.");

            return redirect()->route('store.purchases.show', $purchase->id);
        } catch (\Exception $e) {
            $this->flashError('Pembelian gagal: ' . $e->getMessage());
            return back()->withInput();
        }
    }

    /**
     * Display the specified purchase.
     */
    public function show(Purchase $purchase): Response
    {
        $purchase->load(['supplier', 'user', 'items.product:id,name,product_code']);

        return $this->inertia('Store/Purchases/Show', [
            'purchase' => $purchase,
        ]);
    }

    /**
     * Remove the specified purchase.
     */
    public function destroy(Purchase $purchase): RedirectResponse
    {
        try {
            $this->purchaseService->cancel($purchase);
            $this->flashSuccess('Pembelian berhasil dibatalkan dan stok dikembalikan.');
        } catch (\Exception $e) {
            $this->flashError('Gagal membatalkan: ' . $e->getMessage());
        }

        return back();
    }
}

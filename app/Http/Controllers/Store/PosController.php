<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store\StoreSaleRequest;
use App\Models\Customer;
use App\Models\Product;
use App\Services\SaleService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class PosController extends Controller
{
    protected SaleService $saleService;

    public function __construct(SaleService $saleService)
    {
        $this->saleService = $saleService;
    }

    /**
     * Display POS interface.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        return $this->inertia('Store/Pos/Index', [
            'products' => Product::where('store_id', $storeId)
                ->where('is_active', true)
                ->where('stock', '>', 0)
                ->orderBy('name')
                ->get(['id', 'name', 'product_code', 'selling_price', 'stock', 'unit_id'])
                ->load('unit:id,name,abbreviation'),
            'payment_methods' => [
                ['value' => 'cash', 'label' => 'Tunai'],
                ['value' => 'transfer', 'label' => 'Transfer'],
                ['value' => 'qris', 'label' => 'QRIS'],
                ['value' => 'credit', 'label' => 'Kredit'],
            ],
            'customers' => Customer::where('store_id', $storeId)
                ->where('is_active', true)
                ->orderBy('name')
                ->get(['id', 'name', 'phone']),
        ]);
    }

    /**
     * Scan product by barcode (AJAX).
     */
    public function scan(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'code' => 'required|string|max:50',
        ]);

        $storeId = $request->user()->store_id;

        $product = Product::where('store_id', $storeId)
            ->where('product_code', $validated['code'])
            ->where('is_active', true)
            ->first();

        if (!$product) {
            return response()->json([
                'success' => false,
                'message' => 'Produk tidak ditemukan.',
            ], 404);
        }

        if ($product->stock <= 0) {
            return response()->json([
                'success' => false,
                'message' => "Stok '{$product->name}' habis.",
            ], 400);
        }

        return response()->json([
            'success' => true,
            'product' => [
                'id' => $product->id,
                'name' => $product->name,
                'product_code' => $product->product_code,
                'selling_price' => (float) $product->selling_price,
                'stock' => $product->stock,
                'unit' => $product->unit?->abbreviation,
            ],
        ]);
    }

    /**
     * Process sale transaction.
     */
    public function store(StoreSaleRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['store_id'] = $request->user()->store_id;
        $data['user_id'] = $request->user()->id;

        try {
            $sale = $this->saleService->create($data);

            $this->flashSuccess('Transaksi berhasil!');

            return redirect()->route('store.sales.receipt', $sale->id);
        } catch (\Exception $e) {
            $this->flashError('Transaksi gagal: ' . $e->getMessage());
            return back();
        }
    }
}

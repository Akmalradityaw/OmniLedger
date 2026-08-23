<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store\StoreProductRequest;
use App\Models\Category;
use App\Models\Product;
use App\Models\Unit;
use App\Services\ProductService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class ProductController extends Controller
{
    protected ProductService $productService;

    public function __construct(ProductService $productService)
    {
        $this->productService = $productService;
    }

    /**
     * Display a listing of products.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $products = Product::with(['category:id,name', 'unit:id,name,abbreviation'])
            ->where('store_id', $storeId)
            ->when($request->search, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('product_code', 'like', "%{$search}%");
                });
            })
            ->when($request->category_id, fn($q, $id) => $q->where('category_id', $id))
            ->when($request->status === 'low_stock', function ($query) {
                $query->whereColumn('stock', '<=', 'min_stock');
            })
            ->when($request->status === 'active', fn($q) => $q->where('is_active', true))
            ->when($request->status === 'inactive', fn($q) => $q->where('is_active', false))
            ->orderBy($request->sort_by ?? 'name', $request->sort_dir ?? 'asc')
            ->paginate($request->per_page ?? 20)
            ->withQueryString();

        $categories = Category::where('store_id', $storeId)->orderBy('name')->get(['id', 'name']);

        return $this->inertia('Store/Products/Index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => $request->only(['search', 'category_id', 'status', 'sort_by', 'sort_dir', 'per_page']),
        ]);
    }

    /**
     * Show the form for creating a new product.
     */
    public function create(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        return $this->inertia('Store/Products/Create', [
            'categories' => Category::where('store_id', $storeId)->orderBy('name')->get(['id', 'name']),
            'units' => Unit::where('store_id', $storeId)->orderBy('name')->get(['id', 'name', 'abbreviation']),
        ]);
    }

    /**
     * Store a newly created product.
     */
    public function store(StoreProductRequest $request): RedirectResponse
    {
        $data = $request->validated();
        $data['store_id'] = $request->user()->store_id;

        $product = $this->productService->create($data);

        $this->flashSuccess("Produk '{$product->name}' berhasil ditambahkan.");

        return redirect()->route('store.products.index');
    }

    /**
     * Display the specified product.
     */
    public function show(Product $product): Response
    {
        $product->load(['category', 'unit']);

        return $this->inertia('Store/Products/Show', [
            'product' => $product,
        ]);
    }

    /**
     * Show the form for editing the specified product.
     */
    public function edit(Product $product): Response
    {
        $storeId = auth()->user()->store_id;
        $product->load(['category', 'unit']);

        return $this->inertia('Store/Products/Edit', [
            'product' => $product,
            'categories' => Category::where('store_id', $storeId)->orderBy('name')->get(['id', 'name']),
            'units' => Unit::where('store_id', $storeId)->orderBy('name')->get(['id', 'name', 'abbreviation']),
        ]);
    }

    /**
     * Update the specified product.
     */
    public function update(StoreProductRequest $request, Product $product): RedirectResponse
    {
        $this->productService->update($product, $request->validated());

        $this->flashSuccess("Produk '{$product->fresh()->name}' berhasil diperbarui.");

        return redirect()->route('store.products.index');
    }

    /**
     * Remove the specified product (deactivate).
     */
    public function destroy(Product $product): RedirectResponse
    {
        $this->productService->deactivate($product);

        $this->flashSuccess("Produk '{$product->name}' berhasil dinonaktifkan.");

        return back();
    }

    /**
     * Bulk delete products.
     */
    public function bulkDelete(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'ids' => 'required|array',
            'ids.*' => 'exists:products,id',
        ]);

        Product::whereIn('id', $validated['ids'])->update(['is_active' => false]);

        $this->flashSuccess(count($validated['ids']) . ' produk berhasil dinonaktifkan.');

        return back();
    }

    /**
     * Show barcode for a product.
     */
    public function barcode(Product $product): Response
    {
        return $this->inertia('Store/Products/Barcode', [
            'product' => $product->only(['id', 'name', 'product_code', 'barcode_image']),
        ]);
    }
}

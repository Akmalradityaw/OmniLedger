<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store\StoreCategoryRequest;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Response;

class CategoryController extends Controller
{
    /**
     * Display a listing of categories.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $categories = Category::withCount('products')
            ->where('store_id', $storeId)
            ->when($request->search, fn($q, $s) => $q->where('name', 'like', "%{$s}%"))
            ->orderBy('name')
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('Store/Categories/Index', [
            'categories' => $categories,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Store a newly created category.
     */
    public function store(StoreCategoryRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $validated['store_id'] = $request->user()->store_id;
        $validated['slug'] = Str::slug($validated['name']);

        Category::create($validated);

        $this->flashSuccess('Kategori berhasil ditambahkan.');
        return back();
    }

    /**
     * Update the specified category.
     */
    public function update(StoreCategoryRequest $request, Category $category): RedirectResponse
    {
        $validated = $request->validated();
        $validated['slug'] = Str::slug($validated['name']);

        $category->update($validated);

        $this->flashSuccess('Kategori berhasil diperbarui.');
        return back();
    }

    /**
     * Remove the specified category.
     */
    public function destroy(Category $category): RedirectResponse
    {
        // Cek apakah ada produk yang menggunakan kategori ini
        if ($category->products()->count() > 0) {
            $this->flashError('Kategori tidak bisa dihapus karena masih digunakan oleh produk.');
            return back();
        }

        $category->delete();

        $this->flashSuccess('Kategori berhasil dihapus.');
        return back();
    }
}

<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Models\ExpenseCategory;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class ExpenseCategoryController extends Controller
{
    /**
     * Display a listing of expense categories.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $categories = ExpenseCategory::withCount('expenses')
            ->withSum('expenses', 'amount')
            ->where('store_id', $storeId)
            ->when($request->search, fn($q, $s) => $q->where('name', 'like', "%{$s}%"))
            ->orderBy('name')
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('Store/ExpenseCategories/Index', [
            'categories' => $categories,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Store a newly created expense category.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:expense_categories,name,NULL,id,store_id,' . $request->user()->store_id,
        ]);

        $validated['store_id'] = $request->user()->store_id;

        ExpenseCategory::create($validated);

        $this->flashSuccess('Kategori pengeluaran berhasil ditambahkan.');
        return back();
    }

    /**
     * Update the specified expense category.
     */
    public function update(Request $request, ExpenseCategory $expenseCategory): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:expense_categories,name,' . $expenseCategory->id . ',id,store_id,' . $request->user()->store_id,
        ]);

        $expenseCategory->update($validated);

        $this->flashSuccess('Kategori pengeluaran berhasil diperbarui.');
        return back();
    }

    /**
     * Remove the specified expense category.
     */
    public function destroy(ExpenseCategory $expenseCategory): RedirectResponse
    {
        if ($expenseCategory->expenses()->count() > 0) {
            $this->flashError('Kategori tidak bisa dihapus karena masih digunakan.');
            return back();
        }

        $expenseCategory->delete();

        $this->flashSuccess('Kategori pengeluaran berhasil dihapus.');
        return back();
    }
}

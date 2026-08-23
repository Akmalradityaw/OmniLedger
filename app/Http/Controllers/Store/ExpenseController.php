<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store\StoreExpenseRequest;
use App\Models\Expense;
use App\Models\ExpenseCategory;
use App\Services\CashFlowService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Response;

class ExpenseController extends Controller
{
    protected CashFlowService $cashFlowService;

    public function __construct(CashFlowService $cashFlowService)
    {
        $this->cashFlowService = $cashFlowService;
    }

    /**
     * Display a listing of expenses.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $expenses = Expense::with(['expenseCategory:id,name', 'user:id,name'])
            ->where('store_id', $storeId)
            ->when($request->search, fn($q, $s) => $q->where('description', 'like', "%{$s}%"))
            ->when($request->category_id, fn($q, $id) => $q->where('expense_category_id', $id))
            ->when($request->date_from, fn($q, $d) => $q->whereDate('created_at', '>=', $d))
            ->when($request->date_to, fn($q, $d) => $q->whereDate('created_at', '<=', $d))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        $categories = ExpenseCategory::where('store_id', $storeId)->orderBy('name')->get(['id', 'name']);

        return $this->inertia('Store/Expenses/Index', [
            'expenses' => $expenses,
            'categories' => $categories,
            'filters' => $request->only(['search', 'category_id', 'date_from', 'date_to']),
        ]);
    }

    /**
     * Show the form for creating a new expense.
     */
    public function create(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        return $this->inertia('Store/Expenses/Create', [
            'categories' => ExpenseCategory::where('store_id', $storeId)->orderBy('name')->get(['id', 'name']),
        ]);
    }

    /**
     * Store a newly created expense.
     */
    public function store(StoreExpenseRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $validated['store_id'] = $request->user()->store_id;
        $validated['user_id'] = $request->user()->id;

        // Upload receipt jika ada
        if ($request->hasFile('receipt_image')) {
            $validated['receipt_image'] = $request->file('receipt_image')->store('receipts', 'public');
        }

        DB::transaction(function () use ($validated) {
            $expense = Expense::create($validated);

            // Catat arus kas KELUAR
            $this->cashFlowService->recordOut(
                storeId: $validated['store_id'],
                amount: $validated['amount'],
                description: "Pengeluaran: {$expense->description}",
                referenceType: 'expense',
                referenceId: $expense->id
            );
        });

        $this->flashSuccess('Pengeluaran berhasil dicatat.');

        return redirect()->route('store.expenses.index');
    }

    /**
     * Show the form for editing the specified expense.
     */
    public function edit(Expense $expense): Response
    {
        $storeId = auth()->user()->store_id;

        // LOAD RELASI AGAR DATA MUNCUL DI FRONTEND
        $expense->load(['expenseCategory:id,name', 'user:id,name']);

        return $this->inertia('Store/Expenses/Edit', [
            'expense' => $expense,
            'categories' => ExpenseCategory::where('store_id', $storeId)->orderBy('name')->get(['id', 'name']),
        ]);
    }

    /**
     * Update the specified expense.
     */
    public function update(StoreExpenseRequest $request, Expense $expense): RedirectResponse
    {
        $validated = $request->validated();

        if ($request->hasFile('receipt_image')) {
            $validated['receipt_image'] = $request->file('receipt_image')->store('receipts', 'public');
        }

        $expense->update($validated);

        $this->flashSuccess('Pengeluaran berhasil diperbarui.');

        return redirect()->route('store.expenses.index');
    }

    /**
     * Remove the specified expense.
     */
    public function destroy(Expense $expense): RedirectResponse
    {
        DB::transaction(function () use ($expense) {
            // Hapus cash flow terkait
            $expense->cashFlow()->delete();
            $expense->delete();
        });

        $this->flashSuccess('Pengeluaran berhasil dihapus.');

        return back();
    }
}

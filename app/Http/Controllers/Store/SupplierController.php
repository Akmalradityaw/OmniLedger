<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store\StoreSupplierRequest;
use App\Models\Supplier;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class SupplierController extends Controller
{
    /**
     * Display a listing of suppliers.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $suppliers = Supplier::withCount('purchases')
            ->withSum('purchases', 'total_price')
            ->where('store_id', $storeId)
            ->when($request->search, fn($q, $s) => $q->where('name', 'like', "%{$s}%")
                ->orWhere('contact_person', 'like', "%{$s}%")
                ->orWhere('phone', 'like', "%{$s}%"))
            ->when($request->status === 'active', fn($q) => $q->where('is_active', true))
            ->when($request->status === 'inactive', fn($q) => $q->where('is_active', false))
            ->orderBy('name')
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('Store/Suppliers/Index', [
            'suppliers' => $suppliers,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    /**
     * Show the form for creating a new supplier.
     */
    public function create(): Response
    {
        return $this->inertia('Store/Suppliers/Create');
    }

    /**
     * Store a newly created supplier.
     */
    public function store(StoreSupplierRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $validated['store_id'] = $request->user()->store_id;

        $supplier = Supplier::create($validated);

        $this->flashSuccess("Supplier '{$supplier->name}' berhasil ditambahkan.");

        return redirect()->route('store.suppliers.index');
    }

    /**
     * Display the specified supplier.
     */
    public function show(Supplier $supplier): Response
    {
        $supplier->load(['purchases' => fn($q) => $q->latest()->limit(20), 'purchases.user:id,name']);

        return $this->inertia('Store/Suppliers/Show', [
            'supplier' => $supplier,
        ]);
    }

    /**
     * Show the form for editing the specified supplier.
     */
    public function edit(Supplier $supplier): Response
    {
        // Load purchases + count + sum untuk sidebar
        $supplier->loadCount('purchases');
        $supplier->loadSum('purchases', 'total_price');
        $supplier->load(['purchases' => fn($q) => $q->latest()->limit(5)]);

        return $this->inertia('Store/Suppliers/Edit', [
            'supplier' => $supplier,
        ]);
    }

    /**
     * Update the specified supplier.
     */
    public function update(StoreSupplierRequest $request, Supplier $supplier): RedirectResponse
    {
        $supplier->update($request->validated());

        $this->flashSuccess('Data supplier berhasil diperbarui.');

        return redirect()->route('store.suppliers.index');
    }

    /**
     * Remove the specified supplier (deactivate).
     */
    public function destroy(Supplier $supplier): RedirectResponse
    {
        $supplier->update(['is_active' => false]);

        $this->flashSuccess("Supplier '{$supplier->name}' berhasil dinonaktifkan.");

        return back();
    }
}

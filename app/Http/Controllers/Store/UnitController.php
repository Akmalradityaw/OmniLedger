<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store\StoreUnitRequest;
use App\Models\Unit;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class UnitController extends Controller
{
    /**
     * Display a listing of units.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $units = Unit::withCount('products')
            ->where('store_id', $storeId)
            ->when($request->search, fn($q, $s) => $q->where('name', 'like', "%{$s}%"))
            ->orderBy('name')
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('Store/Units/Index', [
            'units' => $units,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Store a newly created unit.
     */
    public function store(StoreUnitRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $validated['store_id'] = $request->user()->store_id;

        Unit::create($validated);

        $this->flashSuccess('Satuan berhasil ditambahkan.');
        return back();
    }

    /**
     * Update the specified unit.
     */
    public function update(StoreUnitRequest $request, Unit $unit): RedirectResponse
    {
        $unit->update($request->validated());

        $this->flashSuccess('Satuan berhasil diperbarui.');
        return back();
    }

    /**
     * Remove the specified unit.
     */
    public function destroy(Unit $unit): RedirectResponse
    {
        if ($unit->products()->count() > 0) {
            $this->flashError('Satuan tidak bisa dihapus karena masih digunakan oleh produk.');
            return back();
        }

        $unit->delete();

        $this->flashSuccess('Satuan berhasil dihapus.');
        return back();
    }
}

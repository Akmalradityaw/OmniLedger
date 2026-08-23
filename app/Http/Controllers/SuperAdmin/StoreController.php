<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SuperAdmin\StoreStoreRequest;
use App\Models\Plan;
use App\Models\Store;
use App\Models\Subscription;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Response;

class StoreController extends Controller
{
    public function index(Request $request): Response
    {
        $stores = Store::query()
            ->when($request->search, function ($query, $search) {
                $query->where('name', 'like', "%{$search}%")
                    ->orWhere('email', 'like', "%{$search}%")
                    ->orWhere('domain', 'like', "%{$search}%");
            })
            ->when($request->status, function ($query, $status) {
                $query->where('status', $status);
            })
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('SuperAdmin/Stores/Index', [
            'stores' => $stores,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    public function create(): Response
    {
        return $this->inertia('SuperAdmin/Stores/Create');
    }

    /**
     * Store a newly created store.
     * Otomatis bikin trial subscription record.
     */
    public function store(StoreStoreRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $validated['slug'] = Str::slug($validated['name']);

        // Ambil default plan dari DB (basic)
        $defaultPlan = Plan::where('slug', 'basic')->first();
        $planSlug = $defaultPlan ? $defaultPlan->slug : 'basic';

        $validated['subscription_plan'] = $planSlug;
        $validated['subscription_expired_at'] = $validated['subscription_expired_at']
            ?? now()->addDays(config('app.trial_days', 14))->format('Y-m-d');
        $validated['status'] = 'active';

        $store = Store::create($validated);

        // BUAT SUBSCRIPTION RECORD UNTUK TRIAL
        Subscription::create([
            'store_id' => $store->id,
            'plan' => $planSlug,
            'price' => 0,
            'start_date' => now()->format('Y-m-d'),
            'end_date' => $validated['subscription_expired_at'],
            'status' => 'active',
        ]);

        $this->flashSuccess("Toko '{$store->name}' berhasil dibuat dengan paket Basic (Trial 14 hari).");

        return redirect()->route('admin.stores.index');
    }

    public function show(Store $store): Response
    {
        $store->loadCount(['users', 'products', 'sales', 'purchases']);
        $store->load(['subscriptions' => fn($q) => $q->latest()->limit(10)]);

        return $this->inertia('SuperAdmin/Stores/Show', [
            'store' => $store,
        ]);
    }

    public function edit(Store $store): Response
    {
        return $this->inertia('SuperAdmin/Stores/Edit', [
            'store' => $store,
        ]);
    }

    public function update(StoreStoreRequest $request, Store $store): RedirectResponse
    {
        $validated = $request->validated();

        if (isset($validated['name'])) {
            $validated['slug'] = Str::slug($validated['name']);
        }

        $store->update($validated);

        $this->flashSuccess('Data toko berhasil diperbarui.');

        return redirect()->route('admin.stores.index');
    }

    public function suspend(Store $store): RedirectResponse
    {
        $store->update(['status' => 'suspended']);

        $this->flashWarning("Toko '{$store->name}' telah ditangguhkan.");

        return back();
    }

    public function activate(Store $store): RedirectResponse
    {
        $store->update(['status' => 'active']);

        $this->flashSuccess("Toko '{$store->name}' telah diaktifkan.");

        return back();
    }

    public function destroy(Store $store): RedirectResponse
    {
        $storeName = $store->name;
        $store->delete();

        $this->flashSuccess("Toko '{$storeName}' berhasil dihapus.");

        return redirect()->route('admin.stores.index');
    }
}

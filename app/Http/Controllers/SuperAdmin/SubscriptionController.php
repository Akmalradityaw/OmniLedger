<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Events\SubscriptionExpiring;
use App\Http\Controllers\Controller;
use App\Http\Requests\SuperAdmin\SubscriptionRequest;
use App\Models\Plan;
use App\Models\Store;
use App\Models\Subscription;
use App\Models\User;
use App\Notifications\SubscriptionExpiringNotification;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class SubscriptionController extends Controller
{
    /**
     * Display a listing of subscriptions.
     */
    public function index(Request $request): Response
    {
        $subscriptions = Subscription::with('store:id,name,slug')
            ->when($request->store_id, fn($q, $id) => $q->where('store_id', $id))
            ->when($request->plan, fn($q, $plan) => $q->where('plan', $plan))
            ->when($request->status, fn($q, $status) => $q->where('status', $status))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        $stores = Store::orderBy('name')->get(['id', 'name']);

        // Ambil plans dari database
        $plans = Plan::active()->ordered()->pluck('name', 'slug')->toArray();

        return $this->inertia('SuperAdmin/Subscriptions/Index', [
            'subscriptions' => $subscriptions,
            'stores' => $stores,
            'filters' => $request->only(['store_id', 'plan', 'status']),
            'plans' => $plans,
        ]);
    }

    /**
     * Show the form for creating a new subscription.
     */
    public function create(Request $request): Response
    {
        $stores = Store::orderBy('name')->get(['id', 'name']);
        $selectedStore = null;

        if ($request->store_id) {
            $selectedStore = Store::find($request->store_id);
        }

        // AMBIL PLANS DARI DATABASE
        $plans = Plan::active()->ordered()->get();

        return $this->inertia('SuperAdmin/Subscriptions/Create', [
            'stores' => $stores,
            'selectedStore' => $selectedStore,
            'plans' => $plans,
        ]);
    }

    /**
     * Store a newly created subscription.
     */
    public function store(SubscriptionRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        // Upload payment proof jika ada
        if ($request->hasFile('payment_proof')) {
            $validated['payment_proof'] = $request->file('payment_proof')
                ->store('payment_proofs', 'public');
        }

        if (!isset($validated['start_date'])) {
            $validated['start_date'] = now()->format('Y-m-d');
        }
        if (!isset($validated['end_date'])) {
            $validated['end_date'] = now()->addMonth()->format('Y-m-d');
        }

        $subscription = Subscription::create($validated);

        // SYNC ke tabel stores
        Store::where('id', $subscription->store_id)->update([
            'subscription_plan' => $subscription->plan,
            'subscription_expired_at' => $subscription->end_date,
            'status' => $subscription->status === 'active' ? 'active' : 'expired',
        ]);

        $this->flashSuccess('Langganan berhasil dibuat dan data toko telah disinkronkan.');

        return redirect()->route('admin.subscriptions.index');
    }

    /**
     * Display the specified subscription.
     */
    public function show(Subscription $subscription): Response
    {
        $subscription->load('store');

        return $this->inertia('SuperAdmin/Subscriptions/Show', [
            'subscription' => $subscription,
        ]);
    }

    /**
     * Update subscription.
     */
    public function update(SubscriptionRequest $request, Subscription $subscription): RedirectResponse
    {
        $validated = $request->validated();

        if ($request->hasFile('payment_proof')) {
            $validated['payment_proof'] = $request->file('payment_proof')
                ->store('payment_proofs', 'public');
        }

        $subscription->update($validated);

        $store = Store::find($subscription->store_id);
        if ($store) {
            $store->update([
                'status' => $subscription->status === 'active' ? 'active' : 'expired',
                'subscription_plan' => $subscription->plan,
                'subscription_expired_at' => $subscription->end_date,
            ]);
        }

        $this->flashSuccess('Langganan berhasil diperbarui.');

        return back();
    }

    /**
     * Cancel subscription.
     */
    public function cancel(Request $request, Subscription $subscription): RedirectResponse
    {
        $subscription->update(['status' => 'cancelled']);
        Store::where('id', $subscription->store_id)->update(['status' => 'expired']);

        $this->flashWarning('Langganan berhasil dibatalkan.');

        return back();
    }

    /**
     * Cek subscription yang hampir expired & kirim notifikasi.
     * Bisa dipanggil dari scheduled task atau manual.
     */
    public function checkExpiringSubscriptions(): void
    {
        $daysToCheck = [30, 14, 7, 3, 1]; // Notifikasi di hari-hari ini

        foreach ($daysToCheck as $days) {
            $expiringStores = Store::where('status', 'active')
                ->whereDate('subscription_expired_at', '=', now()->addDays($days)->format('Y-m-d'))
                ->get();

            foreach ($expiringStores as $store) {
                // Trigger event
                event(new SubscriptionExpiring($store, $days));

                // Kirim notifikasi ke owner toko
                $owners = User::where('store_id', $store->id)
                    ->whereHas('roles', fn($q) => $q->where('name', 'owner'))
                    ->get();

                foreach ($owners as $owner) {
                    $owner->notify(new SubscriptionExpiringNotification($store, $days));
                }
            }
        }
    }
}

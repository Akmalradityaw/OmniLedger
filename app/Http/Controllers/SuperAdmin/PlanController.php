<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SuperAdmin\PlanRequest;
use App\Models\Plan;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class PlanController extends Controller
{
    /**
     * Display a listing of plans.
     */
    public function index(Request $request): Response
    {
        $plans = Plan::ordered()
            ->when($request->search, fn($q, $s) => $q->where('name', 'like', "%{$s}%"))
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('SuperAdmin/Plans/Index', [
            'plans' => $plans,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Show the form for creating a new plan.
     */
    public function create(): Response
    {
        return $this->inertia('SuperAdmin/Plans/Create');
    }

    /**
     * Store a newly created plan.
     */
    public function store(PlanRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        if (!isset($validated['features'])) {
            $validated['features'] = [];
        }

        $plan = Plan::create($validated);

        $this->flashSuccess("Paket '{$plan->name}' berhasil dibuat.");

        return redirect()->route('admin.plans.index');
    }

    /**
     * Show the form for editing the specified plan.
     */
    public function edit(Plan $plan): Response
    {
        return $this->inertia('SuperAdmin/Plans/Edit', [
            'plan' => $plan,
        ]);
    }

    /**
     * Update the specified plan.
     */
    public function update(PlanRequest $request, Plan $plan): RedirectResponse
    {
        $validated = $request->validated();

        if (!isset($validated['features'])) {
            $validated['features'] = [];
        }

        $plan->update($validated);

        $this->flashSuccess("Paket '{$plan->name}' berhasil diperbarui.");

        return redirect()->route('admin.plans.index');
    }

    /**
     * Remove the specified plan.
     */
    public function destroy(Plan $plan): RedirectResponse
    {
        $planName = $plan->name;
        $plan->delete();

        $this->flashSuccess("Paket '{$planName}' berhasil dihapus.");

        return redirect()->route('admin.plans.index');
    }
}

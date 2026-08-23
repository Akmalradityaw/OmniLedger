<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store\StoreUserRequest;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Response;

class UserController extends Controller
{
    /**
     * Display a listing of users for this store.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $users = User::with('roles:id,name,display_name')
            ->where('store_id', $storeId)
            ->when($request->search, fn($q, $s) => $q->where('name', 'like', "%{$s}%")
                ->orWhere('email', 'like', "%{$s}%"))
            ->when($request->status === 'active', fn($q) => $q->where('is_active', true))
            ->when($request->status === 'inactive', fn($q) => $q->where('is_active', false))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('Store/Users/Index', [
            'users' => $users,
            'filters' => $request->only(['search', 'status']),
        ]);
    }

    /**
     * Show the form for creating a new user.
     */
    public function create(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        return $this->inertia('Store/Users/Create', [
            'roles' => Role::whereNull('store_id')
                ->orWhere('store_id', $storeId)
                ->where('name', '!=', 'super_admin')
                ->get(['id', 'name', 'display_name']),
        ]);
    }

    /**
     * Store a newly created user.
     */
    public function store(StoreUserRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $validated['store_id'] = $request->user()->store_id;
        $validated['password'] = Hash::make($validated['password']);

        $user = User::create($validated);

        // Assign role
        if (isset($validated['roles'])) {
            $user->roles()->sync($validated['roles']);
        }

        $this->flashSuccess("User '{$user->name}' berhasil dibuat.");

        return redirect()->route('store.users.index');
    }

    /**
     * Show the form for editing the specified user.
     */
    public function edit(User $user): Response
    {
        $storeId = auth()->user()->store_id;
        $user->load('roles:id');

        return $this->inertia('Store/Users/Edit', [
            'user' => $user,
            'roles' => Role::whereNull('store_id')
                ->orWhere('store_id', $storeId)
                ->where('name', '!=', 'super_admin')
                ->get(['id', 'name', 'display_name']),
            'userRoles' => $user->roles->pluck('id'),
        ]);
    }

    /**
     * Update the specified user.
     */
    public function update(StoreUserRequest $request, User $user): RedirectResponse
    {
        $validated = $request->validated();

        // Hanya update password jika diisi
        if (empty($validated['password'])) {
            unset($validated['password']);
        } else {
            $validated['password'] = Hash::make($validated['password']);
        }

        $user->update($validated);

        // Sync roles
        if (isset($validated['roles'])) {
            $user->roles()->sync($validated['roles']);
        }

        $this->flashSuccess('Data user berhasil diperbarui.');

        return redirect()->route('store.users.index');
    }

    /**
     * Toggle user active status.
     */
    public function destroy(User $user): RedirectResponse
    {
        $user->update(['is_active' => !$user->is_active]);

        $status = $user->is_active ? 'diaktifkan' : 'dinonaktifkan';
        $this->flashSuccess("User '{$user->name}' berhasil {$status}.");

        return back();
    }
}

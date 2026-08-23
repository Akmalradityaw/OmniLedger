<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Http\Requests\SuperAdmin\StoreAdminUserRequest;
use App\Models\Role;
use App\Models\User;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Response;

class AdminUserController extends Controller
{
    /**
     * Display a listing of admin users.
     */
    public function index(Request $request): Response
    {
        $users = User::with('roles:id,name,display_name')
            ->whereNull('store_id') // Hanya Super Admin users (store_id = NULL)
            ->when($request->search, fn($q, $s) => $q->where('name', 'like', "%{$s}%")->orWhere('email', 'like', "%{$s}%"))
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('SuperAdmin/AdminUsers/Index', [
            'users' => $users,
            'filters' => $request->only(['search']),
        ]);
    }

    /**
     * Show the form for creating a new admin user.
     */
    public function create(): Response
    {
        // Hanya tampilkan admin roles (is_admin = true)
        $roles = Role::where('is_admin', true)
            ->orderBy('display_name')
            ->get(['id', 'name', 'display_name']);

        return $this->inertia('SuperAdmin/AdminUsers/Create', [
            'roles' => $roles,
        ]);
    }

    /**
     * Store a newly created admin user.
     */
    public function store(StoreAdminUserRequest $request): RedirectResponse
    {
        $validated = $request->validated();
        $validated['store_id'] = null; // Admin user
        $validated['password'] = Hash::make($validated['password']);
        $validated['is_active'] = true;

        $user = User::create($validated);

        if (isset($validated['roles'])) {
            $user->roles()->sync($validated['roles']);
        }

        $this->flashSuccess("Admin '{$user->name}' berhasil dibuat.");

        return redirect()->route('admin.admin-users.index');
    }

    /**
     * Show the form for editing the specified admin user.
     */
    public function edit(User $user): Response
    {
        $user->load('roles:id');

        // Hanya tampilkan admin roles (is_admin = true)
        $roles = Role::where('is_admin', true)
            ->orderBy('display_name')
            ->get(['id', 'name', 'display_name']);

        return $this->inertia('SuperAdmin/AdminUsers/Edit', [
            'adminUser' => $user,
            'roles' => $roles,
            'userRoles' => $user->roles->pluck('id'),
        ]);
    }

    /**
     * Update the specified admin user.
     */
    public function update(StoreAdminUserRequest $request, User $user): RedirectResponse
    {
        $validated = $request->validated();

        if (empty($validated['password'])) {
            unset($validated['password']);
        } else {
            $validated['password'] = Hash::make($validated['password']);
        }

        $user->update($validated);

        if (isset($validated['roles'])) {
            $user->roles()->sync($validated['roles']);
        }

        $this->flashSuccess('Data admin berhasil diperbarui.');

        return redirect()->route('admin.admin-users.index');
    }

    /**
     * Toggle user active status.
     */
    public function destroy(User $user): RedirectResponse
    {
        // Jangan izinkan nonaktifkan diri sendiri
        if ($user->id === auth()->id()) {
            $this->flashError('Anda tidak bisa menonaktifkan akun sendiri.');
            return back();
        }

        $user->update(['is_active' => !$user->is_active]);
        $status = $user->is_active ? 'diaktifkan' : 'dinonaktifkan';

        $this->flashSuccess("Admin '{$user->name}' berhasil {$status}.");

        return back();
    }
}

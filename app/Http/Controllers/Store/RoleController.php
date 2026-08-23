<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use App\Models\Role;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class RoleController extends Controller
{
    /**
     * Display a listing of roles.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $roles = Role::withCount('users')
            ->withCount('permissions')
            ->whereNull('store_id')
            ->orWhere('store_id', $storeId)
            ->where('name', '!=', 'super_admin')
            ->orderBy('display_name')
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('Store/Roles/Index', [
            'roles' => $roles,
        ]);
    }

    /**
     * Show the form for editing the specified role.
     */
    public function edit(Role $role): Response
    {
        $role->load('permissions:id');

        $allPermissions = Permission::orderBy('display_name')->get();

        return $this->inertia('Store/Roles/Edit', [
            'role' => $role,
            'allPermissions' => $allPermissions,
            'rolePermissions' => $role->permissions->pluck('id'),
        ]);
    }

    /**
     * Update the specified role permissions.
     */
    public function update(Request $request, Role $role): RedirectResponse
    {
        $validated = $request->validate([
            'display_name' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'permissions' => 'required|array',
            'permissions.*' => 'exists:permissions,id',
        ]);

        $role->update([
            'display_name' => $validated['display_name'],
            'description' => $validated['description'],
        ]);

        $role->permissions()->sync($validated['permissions']);

        $this->flashSuccess('Role berhasil diperbarui.');

        return redirect()->route('store.roles.index');
    }
}

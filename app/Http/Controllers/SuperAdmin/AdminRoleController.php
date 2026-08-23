<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Models\Permission;
use App\Models\Role;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class AdminRoleController extends Controller
{
    /**
     * Display a listing of admin roles.
     */
    public function index(): Response
    {
        $roles = Role::withCount('users')
            ->withCount('permissions')
            ->where('is_admin', true) // Hanya admin roles
            ->orderBy('display_name')
            ->paginate(20);

        return $this->inertia('SuperAdmin/AdminRoles/Index', [
            'roles' => $roles,
        ]);
    }

    /**
     * Show the form for creating a new role.
     */
    public function create(): Response
    {
        $permissions = Permission::orderBy('display_name')->get();

        return $this->inertia('SuperAdmin/AdminRoles/Create', [
            'permissions' => $permissions,
        ]);
    }

    /**
     * Store a newly created role.
     */
    public function store(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:50|unique:roles,name,NULL,id,store_id,NULL',
            'display_name' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'permissions' => 'required|array',
            'permissions.*' => 'exists:permissions,id',
        ]);

        $validated['store_id'] = null;
        $validated['is_admin'] = true; // Admin role

        $role = Role::create($validated);
        $role->permissions()->sync($validated['permissions']);

        $this->flashSuccess("Role '{$role->display_name}' berhasil dibuat.");

        return redirect()->route('admin.admin-roles.index');
    }

    /**
     * Show the form for editing the specified role.
     */
    public function edit(Role $role): Response
    {
        $role->load('permissions:id');
        $permissions = Permission::orderBy('display_name')->get();

        return $this->inertia('SuperAdmin/AdminRoles/Edit', [
            'role' => $role,
            'permissions' => $permissions,
            'rolePermissions' => $role->permissions->pluck('id'),
        ]);
    }

    /**
     * Update the specified role.
     */
    public function update(Request $request, Role $role): RedirectResponse
    {
        // Proteksi: tidak bisa edit super_admin
        if ($role->name === 'super_admin') {
            $this->flashWarning('Role Super Admin tidak dapat diubah.');
            return back();
        }

        $validated = $request->validate([
            'display_name' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'permissions' => 'required|array',
            'permissions.*' => 'exists:permissions,id',
        ]);

        $role->update($validated);
        $role->permissions()->sync($validated['permissions']);

        $this->flashSuccess("Role '{$role->display_name}' berhasil diperbarui.");

        return redirect()->route('admin.admin-roles.index');
    }

    /**
     * Remove the specified role.
     */
    public function destroy(Role $role): RedirectResponse
    {
        // Proteksi
        if ($role->name === 'super_admin') {
            $this->flashError('Role Super Admin tidak dapat dihapus.');
            return back();
        }

        if ($role->users()->count() > 0) {
            $this->flashError('Role masih digunakan oleh user.');
            return back();
        }

        $role->delete();

        $this->flashSuccess('Role berhasil dihapus.');

        return redirect()->route('admin.admin-roles.index');
    }
}

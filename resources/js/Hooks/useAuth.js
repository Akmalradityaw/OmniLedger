import { usePage } from '@inertiajs/react';
import { useMemo } from 'react';

export default function useAuth() {
    const { auth } = usePage().props;
    const user = auth?.user || null;

    const isAuthenticated = !!user;
    const isSuperAdmin = user?.is_super_admin || false;

    // Cek apakah user memiliki role tertentu
    const hasRole = (roleName) => {
        if (!user) return false;
        if (isSuperAdmin) return true; // Super Admin bisa semua
        return user.roles?.some((role) => role.name === roleName) || false;
    };

    // Cek apakah user memiliki salah satu dari beberapa role
    const hasAnyRole = (roleNames = []) => {
        if (!user) return false;
        if (isSuperAdmin) return true;
        return roleNames.some((role) => hasRole(role));
    };

    // Cek apakah user memiliki semua role yang diberikan
    const hasAllRoles = (roleNames = []) => {
        if (!user) return false;
        if (isSuperAdmin) return true;
        return roleNames.every((role) => hasRole(role));
    };

    // Cek apakah user memiliki permission tertentu
    const hasPermission = (permissionName) => {
        if (!user) return false;
        if (isSuperAdmin) return true;
        return user.permissions?.includes(permissionName) || false;
    };

    // Cek apakah user memiliki salah satu dari beberapa permission
    const hasAnyPermission = (permissionNames = []) => {
        if (!user) return false;
        if (isSuperAdmin) return true;
        return permissionNames.some((perm) => hasPermission(perm));
    };

    // Cek apakah user memiliki semua permission yang diberikan
    const hasAllPermissions = (permissionNames = []) => {
        if (!user) return false;
        if (isSuperAdmin) return true;
        return permissionNames.every((perm) => hasPermission(perm));
    };

    // Dapatkan semua role user
    const roles = useMemo(() => user?.roles || [], [user]);

    // Dapatkan semua permission user
    const permissions = useMemo(() => user?.permissions || [], [user]);

    // Dapatkan primary role (role pertama)
    const primaryRole = roles[0]?.name || null;

    return {
        user,
        isAuthenticated,
        isSuperAdmin,
        roles,
        permissions,
        primaryRole,
        hasRole,
        hasAnyRole,
        hasAllRoles,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
    };
}

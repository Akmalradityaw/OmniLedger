import { usePage } from '@inertiajs/react';

/**
 * Conditional render based on user permissions.
 *
 * Usage:
 * <PermissionGuard permission="edit_stores">
 *   <button>Edit</button>
 * </PermissionGuard>
 *
 * <PermissionGuard permissions={['edit_stores', 'delete_stores']}>
 *   <button>Kelola</button>
 * </PermissionGuard>
 */
export default function PermissionGuard({ permission, permissions = [], children, fallback = null }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    if (!user) return fallback;

    const allPermissions = [...(permissions || []), permission].filter(Boolean);

    if (allPermissions.length === 0) return children;

    const hasAccess = allPermissions.some(p => user.permissions?.includes(p));

    return hasAccess ? children : fallback;
}

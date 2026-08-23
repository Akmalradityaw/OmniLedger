import { usePage } from '@inertiajs/react';

export default function RoleGuard({ roles = [], permissions = [], children, fallback = null }) {
    const { auth } = usePage().props;
    const user = auth?.user;

    if (!user) return fallback;

    // Super admin always has access
    if (user.is_super_admin) return children;

    // Check roles
    if (roles.length > 0) {
        const userRoles = user.roles?.map(r => r.name) || [];
        const hasRole = roles.some(r => userRoles.includes(r));
        if (!hasRole) return fallback;
    }

    // Check permissions
    if (permissions.length > 0) {
        const userPermissions = user.permissions || [];
        const hasPermission = permissions.some(p => userPermissions.includes(p));
        if (!hasPermission) return fallback;
    }

    return children;
}

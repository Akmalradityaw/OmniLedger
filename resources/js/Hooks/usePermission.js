import useAuth from './useAuth';

export default function usePermission() {
    const {
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        hasRole,
        hasAnyRole,
        hasAllRoles,
        isSuperAdmin,
    } = useAuth();

    /**
     * Cek apakah user bisa melakukan aksi tertentu.
     * Bisa passing permission name atau role name.
     */
    const can = (permissionOrRole) => {
        if (isSuperAdmin) return true;

        // Coba cek sebagai permission dulu
        if (hasPermission(permissionOrRole)) return true;

        // Kalau tidak ada, coba cek sebagai role
        return hasRole(permissionOrRole);
    };

    /**
     * Cek apakah user bisa melakukan salah satu dari banyak aksi.
     */
    const canAny = (permissionsOrRoles = []) => {
        if (isSuperAdmin) return true;
        return hasAnyPermission(permissionsOrRoles) || hasAnyRole(permissionsOrRoles);
    };

    /**
     * Cek apakah user bisa melakukan SEMUA aksi yang diberikan.
     */
    const canAll = (permissionsOrRoles = []) => {
        if (isSuperAdmin) return true;
        return hasAllPermissions(permissionsOrRoles) || hasAllRoles(permissionsOrRoles);
    };

    // Permission shortcuts untuk POS
    const canDoSales = can('do_sales');
    const canViewProducts = can('view_products');
    const canCreateProducts = can('create_products');
    const canEditProducts = can('edit_products');
    const canDeleteProducts = can('delete_products');
    const canManageCategories = can('manage_categories');
    const canViewSuppliers = can('view_suppliers');
    const canCreateSuppliers = can('create_suppliers');
    const canViewPurchases = can('view_purchases');
    const canCreatePurchases = can('create_purchases');
    const canViewAllSales = can('view_all_sales');
    const canApplyDiscount = can('apply_discount');
    const canApplyLargeDiscount = can('apply_large_discount');
    const canRefundSales = can('refund_sales');
    const canViewExpenses = can('view_expenses');
    const canCreateExpenses = can('create_expenses');
    const canViewFinancialReports = can('view_financial_reports');
    const canViewSalesReports = can('view_sales_reports');
    const canViewStockReports = can('view_stock_reports');
    const canExportReports = can('export_reports');
    const canManageUsers = can('view_users');
    const canCreateUsers = can('create_users');
    const canManageRoles = can('manage_roles');
    const canManageStoreSettings = can('manage_store_settings');
    const canCreateBackups = can('create_backups');
    const canRestoreBackups = can('restore_backups');
    const canViewActivityLogs = can('view_activity_logs');

    // Role shortcuts
    const isOwner = hasRole('owner');
    const isStoreManager = hasRole('store_manager');
    const isWarehouseStaff = hasRole('warehouse_staff');
    const isCashier = hasRole('cashier');
    const isAllRoundStaff = hasRole('all_round_staff');
    const isInvestor = hasRole('investor');
    const isAuditor = hasRole('auditor');

    return {
        can,
        canAny,
        canAll,
        // Permission shortcuts
        canDoSales,
        canViewProducts,
        canCreateProducts,
        canEditProducts,
        canDeleteProducts,
        canManageCategories,
        canViewSuppliers,
        canCreateSuppliers,
        canViewPurchases,
        canCreatePurchases,
        canViewAllSales,
        canApplyDiscount,
        canApplyLargeDiscount,
        canRefundSales,
        canViewExpenses,
        canCreateExpenses,
        canViewFinancialReports,
        canViewSalesReports,
        canViewStockReports,
        canExportReports,
        canManageUsers,
        canCreateUsers,
        canManageRoles,
        canManageStoreSettings,
        canCreateBackups,
        canRestoreBackups,
        canViewActivityLogs,
        // Role shortcuts
        isOwner,
        isStoreManager,
        isWarehouseStaff,
        isCashier,
        isAllRoundStaff,
        isInvestor,
        isAuditor,
    };
}

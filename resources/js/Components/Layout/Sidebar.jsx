import { Link, usePage } from '@inertiajs/react';
import RoleGuard from '@/Components/Shared/RoleGuard';

// Ini komponen sidebar terpisah (bisa dipakai ulang)
// Untuk AppLayout, sidebar sudah include di dalamnya
// Komponen ini untuk digunakan di tempat lain jika perlu sidebar standalone

const menuItems = [
    {
        label: 'Dashboard',
        icon: '📊',
        route: 'store.dashboard',
        roles: ['owner', 'store_manager', 'warehouse_staff', 'cashier', 'all_round_staff', 'investor', 'auditor'],
    },
    {
        label: 'POS / Kasir',
        icon: '🛒',
        route: 'store.pos.index',
        roles: ['owner', 'store_manager', 'cashier', 'all_round_staff'],
    },
    {
        label: 'Produk',
        icon: '📦',
        route: 'store.products.index',
        roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'],
    },
    {
        label: 'Kategori',
        icon: '📂',
        route: 'store.categories.index',
        roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'],
    },
    {
        label: 'Satuan',
        icon: '📏',
        route: 'store.units.index',
        roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'],
    },
    {
        label: 'Supplier',
        icon: '🚚',
        route: 'store.suppliers.index',
        roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'],
    },
    {
        label: 'Pembelian',
        icon: '📥',
        route: 'store.purchases.index',
        roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'],
    },
    {
        label: 'Penjualan',
        icon: '🧾',
        route: 'store.sales.index',
        roles: ['owner', 'store_manager', 'cashier', 'all_round_staff', 'auditor'],
    },
    {
        label: 'Pengeluaran',
        icon: '💸',
        route: 'store.expenses.index',
        roles: ['owner', 'store_manager'],
    },
    {
        label: 'Arus Kas',
        icon: '🏦',
        route: 'store.cash-flow.index',
        roles: ['owner', 'store_manager', 'investor', 'auditor'],
    },
    {
        label: 'Laporan',
        icon: '📈',
        route: '#',
        roles: ['owner', 'store_manager', 'investor', 'auditor', 'warehouse_staff', 'all_round_staff'],
        children: [
            { label: 'Penjualan', icon: '💰', route: 'store.reports.sales', roles: ['owner', 'store_manager', 'investor', 'auditor'] },
            { label: 'Keuangan', icon: '📋', route: 'store.reports.financial', roles: ['owner', 'store_manager', 'investor', 'auditor'] },
            { label: 'Stok', icon: '📦', route: 'store.reports.stock', roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'] },
            { label: 'Produk', icon: '🏷️', route: 'store.reports.products', roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'] },
            { label: 'Supplier', icon: '🚚', route: 'store.reports.suppliers', roles: ['owner', 'store_manager', 'warehouse_staff'] },
            { label: 'Karyawan', icon: '👥', route: 'store.reports.users', roles: ['owner', 'store_manager'] },
        ],
    },
    {
        label: 'User & Role',
        icon: '👥',
        route: '#',
        roles: ['owner', 'store_manager'],
        children: [
            { label: 'User', icon: '👤', route: 'store.users.index', roles: ['owner', 'store_manager'] },
            { label: 'Role', icon: '🔑', route: 'store.roles.index', roles: ['owner', 'store_manager'] },
        ],
    },
    {
        label: 'Backup',
        icon: '💾',
        route: 'store.backups.index',
        roles: ['owner', 'store_manager'],
    },
    {
        label: 'Pengaturan',
        icon: '⚙️',
        route: 'store.settings.index',
        roles: ['owner', 'store_manager'],
    },
    {
        label: 'Log Aktivitas',
        icon: '📝',
        route: 'store.activity-logs.index',
        roles: ['owner', 'auditor'],
    },
];

export default function Sidebar({ collapsed = false, onNavigate }) {
    const { url, props } = usePage();
    const { auth } = props;

    const isActive = (routeName) => {
        if (!routeName || routeName === '#') return false;
        try {
            return url.startsWith(route(routeName));
        } catch {
            return false;
        }
    };

    const handleClick = () => {
        onNavigate?.();
    };

    return (
        <ul className="menu p-4">
            {menuItems.map((item) => (
                <RoleGuard key={item.route} roles={item.roles} fallback={null}>
                    {item.children ? (
                        <li>
                            <details open={item.children.some(c => isActive(c.route))}>
                                <summary className={item.children.some(c => isActive(c.route)) ? 'text-primary font-medium' : ''}>
                                    {!collapsed && <span className="mr-2">{item.icon}</span>}
                                    {!collapsed && item.label}
                                </summary>
                                <ul>
                                    {item.children.map((child) => (
                                        <RoleGuard key={child.route} roles={child.roles} fallback={null}>
                                            <li>
                                                <Link
                                                    href={route(child.route)}
                                                    className={isActive(child.route) ? 'active bg-primary/10 text-primary' : ''}
                                                    onClick={handleClick}
                                                >
                                                    <span>{child.icon}</span>
                                                    {child.label}
                                                </Link>
                                            </li>
                                        </RoleGuard>
                                    ))}
                                </ul>
                            </details>
                        </li>
                    ) : (
                        <li>
                            <Link
                                href={route(item.route)}
                                className={isActive(item.route) ? 'active bg-primary/10 text-primary font-medium' : ''}
                                onClick={handleClick}
                            >
                                <span>{item.icon}</span>
                                {item.label}
                            </Link>
                        </li>
                    )}
                </RoleGuard>
            ))}
        </ul>
    );
}

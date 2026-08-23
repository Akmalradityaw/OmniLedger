import { useState, useEffect } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import {
    LayoutDashboard, ShoppingCart, Package, FolderOpen, Ruler,
    Truck, ShoppingBag, Receipt, Banknote, TrendingUp,
    Users, Shield, HardDrive, Settings, FileText,
    Menu, LogOut, User, ChevronDown, ChevronRight, Store,
    Layers, BarChart3, Wrench,
} from 'lucide-react';
import FlashMessages from '@/Components/Shared/FlashMessages';
import NotificationDropdown from '@/Components/NotificationDropdown';
import RoleGuard from '@/Components/Shared/RoleGuard';
import useStore from '@/Hooks/useStore';

// Menu items yang TIDAK masuk kategori (selalu di atas)
const topMenuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, route: 'store.dashboard', active: 'store.dashboard', roles: ['owner', 'store_manager', 'warehouse_staff', 'cashier', 'all_round_staff', 'investor', 'auditor'] },
    { label: 'POS / Kasir', icon: ShoppingCart, route: 'store.pos.index', active: 'store.pos.', roles: ['owner', 'store_manager', 'cashier', 'all_round_staff'] },
];

// Menu dikelompokkan per kategori (accordion)
const menuCategories = [
    {
        label: 'Inventori',
        icon: Package,
        items: [
            { label: 'Produk', icon: Package, route: 'store.products.index', active: 'store.products.', roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'] },
            { label: 'Kategori', icon: FolderOpen, route: 'store.categories.index', active: 'store.categories.', roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'] },
            { label: 'Satuan', icon: Ruler, route: 'store.units.index', active: 'store.units.', roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'] },
            { label: 'Supplier', icon: Truck, route: 'store.suppliers.index', active: 'store.suppliers.', roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'] },
        ],
    },
    {
        label: 'Transaksi',
        icon: Receipt,
        items: [
            { label: 'Pembelian', icon: ShoppingBag, route: 'store.purchases.index', active: 'store.purchases.', roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'] },
            { label: 'Penjualan', icon: Receipt, route: 'store.sales.index', active: 'store.sales.', roles: ['owner', 'store_manager', 'cashier', 'all_round_staff', 'auditor'] },
            { label: 'Pengeluaran', icon: Banknote, route: 'store.expenses.index', active: 'store.expenses.', roles: ['owner', 'store_manager'] },
            { label: 'Arus Kas', icon: TrendingUp, route: 'store.cash-flow.index', active: 'store.cash-flow.', roles: ['owner', 'store_manager', 'investor', 'auditor'] },
        ],
    },
    {
        label: 'Laporan',
        icon: BarChart3,
        items: [
            { label: 'Penjualan', icon: Receipt, route: 'store.reports.sales', active: 'store.reports.sales', roles: ['owner', 'store_manager', 'investor', 'auditor'] },
            { label: 'Keuangan', icon: TrendingUp, route: 'store.reports.financial', active: 'store.reports.financial', roles: ['owner', 'store_manager', 'investor', 'auditor'] },
            { label: 'Stok', icon: Package, route: 'store.reports.stock', active: 'store.reports.stock', roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'] },
            { label: 'Produk', icon: Package, route: 'store.reports.products', active: 'store.reports.products', roles: ['owner', 'store_manager', 'warehouse_staff', 'all_round_staff'] },
            { label: 'Supplier', icon: Truck, route: 'store.reports.suppliers', active: 'store.reports.suppliers', roles: ['owner', 'store_manager', 'warehouse_staff'] },
            { label: 'Karyawan', icon: Users, route: 'store.reports.users', active: 'store.reports.users', roles: ['owner', 'store_manager'] },
        ],
    },
    {
        label: 'Manajemen',
        icon: Wrench,
        items: [
            { label: 'User', icon: Users, route: 'store.users.index', active: 'store.users.', roles: ['owner', 'store_manager'] },
            { label: 'Role', icon: Shield, route: 'store.roles.index', active: 'store.roles.', roles: ['owner', 'store_manager'] },
            { label: 'Backup', icon: HardDrive, route: 'store.backups.index', active: 'store.backups.', roles: ['owner', 'store_manager'] },
            { label: 'Pengaturan', icon: Settings, route: 'store.settings.index', active: 'store.settings.', roles: ['owner', 'store_manager'] },
            { label: 'Log Aktivitas', icon: FileText, route: 'store.activity-logs.index', active: 'store.activity-logs.', roles: ['owner', 'auditor'] },
        ],
    },
];

const checkIsActive = (pattern, url) => {
    if (!pattern) return false;
    return pattern.split('|').some(p => {
        const cleanPattern = p.replace(/\.$/, '');
        const currentRouteLike = url.split('?')[0].replace(/^\//, '').replace(/\//g, '.');
        return currentRouteLike === cleanPattern || currentRouteLike.startsWith(`${cleanPattern}.`);
    });
};

const checkAccess = (roles, userRoles) => {
    if (!roles || roles.length === 0) return true;
    return roles.some(r => userRoles.includes(r));
};

export default function AppLayout({ children }) {
    const { url, props } = usePage();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const [expandedCategory, setExpandedCategory] = useState(null);

    const { auth, activeStore } = props;
    const userRoles = auth.user?.roles?.map(r => r.name) || [];

    // 🔥 THEME
    const { primaryColor, secondaryColor, applyTheme, resetTheme } = useStore();

    useEffect(() => {
        applyTheme();
    }, [primaryColor, secondaryColor]);

    // Auto-expand kategori yang memiliki item aktif
    useEffect(() => {
        for (const cat of menuCategories) {
            const visibleItems = cat.items.filter(item => checkAccess(item.roles, userRoles));
            if (visibleItems.some(item => checkIsActive(item.active, url))) {
                setExpandedCategory(cat.label);
                break;
            }
        }
    }, [url]);

    const toggleCategory = (label) => {
        setExpandedCategory(prev => prev === label ? null : label);
    };

    const handleLogout = () => {
        resetTheme(); // 🔥 Reset theme ke default sebelum logout
        router.post(route('logout'));
    };

    return (
        <div className="min-h-screen bg-base-200 flex">
            <FlashMessages />

            <aside className={`fixed lg:sticky lg:top-0 lg:h-screen inset-y-0 left-0 z-50 w-64 bg-base-100 border-r border-base-300 transform transition-transform duration-300 ease-in-out ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-20'} flex flex-col shadow-sm`}>
                <div className="h-16 flex items-center justify-center border-b border-base-300 px-4">
                    {sidebarOpen ? (
                        <Link href={route('store.dashboard')} className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
                                <Store className="w-5 h-5 text-primary-content" />
                            </div>
                            <div className="min-w-0">
                                <h1 className={`font-bold text-base-content truncate max-w-[160px] ${activeStore?.name && activeStore.name.length > 12 ? 'text-xs' : 'text-base'}`}>
                                    {activeStore?.name || 'Toko'}
                                </h1>
                                <div className="flex items-center gap-1">
                                    <span className="text-[10px] text-base-content/50 capitalize">
                                        {activeStore?.subscription_plan || 'basic'}
                                    </span>
                                    {activeStore?.status === 'active' && <span className="w-1.5 h-1.5 rounded-full bg-success"></span>}
                                </div>
                            </div>
                        </Link>
                    ) : (
                        <Link href={route('store.dashboard')} className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
                            <Store className="w-5 h-5 text-primary-content" />
                        </Link>
                    )}
                </div>

                <nav className="flex-1 overflow-y-auto py-4 px-3">
                    {sidebarOpen ? (
                        <>
                            <ul className="space-y-1 mb-4">
                                {topMenuItems.filter(item => checkAccess(item.roles, userRoles)).map((item) => {
                                    const active = checkIsActive(item.active, url);
                                    const Icon = item.icon;
                                    return (
                                        <li key={item.route}>
                                            <Link
                                                href={route(item.route)}
                                                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 group ${active
                                                    ? 'bg-primary text-primary-content shadow-lg shadow-primary/20 font-semibold'
                                                    : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
                                                    }`}
                                            >
                                                <Icon className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${active ? 'text-primary-content' : 'text-base-content/40 group-hover:text-base-content/60'}`} />
                                                <span>{item.label}</span>
                                                {active && <span className="ml-auto w-1 h-6 bg-primary-content rounded-full"></span>}
                                            </Link>
                                        </li>
                                    );
                                })}
                            </ul>

                            <div className="border-t border-base-300 my-2"></div>

                            {menuCategories.map((category) => {
                                const CategoryIcon = category.icon;
                                const visibleItems = category.items.filter(item => checkAccess(item.roles, userRoles));
                                if (visibleItems.length === 0) return null;

                                const isExpanded = expandedCategory === category.label;
                                const hasActiveChild = visibleItems.some(item => checkIsActive(item.active, url));

                                return (
                                    <div key={category.label} className="mb-1">
                                        <button
                                            onClick={() => toggleCategory(category.label)}
                                            className={`flex items-center gap-2 px-2 py-2 w-full text-left rounded-lg transition-colors ${hasActiveChild ? 'text-primary font-semibold' : 'text-base-content/50 hover:text-base-content/70'
                                                }`}
                                        >
                                            <CategoryIcon className="w-4 h-4" />
                                            <span className="text-xs font-semibold uppercase tracking-wider flex-1">{category.label}</span>
                                            <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isExpanded ? '' : '-rotate-90'}`} />
                                        </button>

                                        {isExpanded && (
                                            <ul className="mt-1 ml-2 space-y-0.5 border-l border-base-300 pl-2">
                                                {visibleItems.map((item) => {
                                                    const active = checkIsActive(item.active, url);
                                                    const Icon = item.icon;
                                                    return (
                                                        <li key={item.route}>
                                                            <Link
                                                                href={route(item.route)}
                                                                className={`flex items-center gap-2.5 px-2 py-1.5 rounded-lg text-sm transition-all duration-200 group ${active
                                                                    ? 'bg-primary/10 text-primary font-semibold'
                                                                    : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
                                                                    }`}
                                                            >
                                                                <Icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-primary' : 'text-base-content/40'}`} />
                                                                <span>{item.label}</span>
                                                                {active && <span className="ml-auto w-1 h-4 bg-primary rounded-full"></span>}
                                                            </Link>
                                                        </li>
                                                    );
                                                })}
                                            </ul>
                                        )}
                                    </div>
                                );
                            })}
                        </>
                    ) : (
                        <ul className="space-y-1.5">
                            {[...topMenuItems, ...menuCategories.flatMap(cat => cat.items)]
                                .filter(item => checkAccess(item.roles, userRoles))
                                .map((item) => {
                                    const active = checkIsActive(item.active, url);
                                    const Icon = item.icon;
                                    return (
                                        <li key={item.route}>
                                            <Link
                                                href={route(item.route)}
                                                className={`flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium justify-center transition-all duration-200 group relative ${active
                                                    ? 'bg-primary text-primary-content shadow-lg shadow-primary/20 font-semibold'
                                                    : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
                                                    }`}
                                                title={item.label}
                                            >
                                                <Icon className={`w-5 h-5 flex-shrink-0 ${active ? 'text-primary-content' : 'text-base-content/40'}`} />
                                                {active && (
                                                    <span className="absolute right-1.5 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary-content rounded-full shadow-sm"></span>
                                                )}
                                            </Link>
                                        </li>
                                    );
                                })}
                        </ul>
                    )}
                </nav>

                {sidebarOpen && (
                    <div className="p-4 border-t border-base-300">
                        <div className="bg-base-200 rounded-xl p-3">
                            <p className="text-xs text-base-content/50 text-center"><span className="font-semibold text-primary">OmniLedger</span></p>
                            <p className="text-[10px] text-base-content/30 text-center mt-1">v2.0 Multi-Tenant</p>
                        </div>
                    </div>
                )}
            </aside>

            {sidebarOpen && (
                <div className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm" onClick={() => setSidebarOpen(false)}></div>
            )}

            <div className="flex-1 flex flex-col min-w-0 lg:ml-0">
                <header className="h-16 bg-base-100 border-b border-base-300 flex items-center sticky top-0 z-30 shadow-sm">
                    <div className="flex items-center justify-between w-full px-4 lg:px-6">
                        <div className="flex items-center gap-3">
                            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="btn btn-ghost btn-sm btn-circle hover:bg-base-200">
                                <Menu className="w-5 h-5" />
                            </button>
                            <span className="text-sm text-base-content/50 hidden sm:block">
                                {new Date().toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                            </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <RoleGuard roles={['owner', 'store_manager', 'cashier', 'all_round_staff']}>
                                <Link href={route('store.pos.index')} className="btn btn-primary btn-sm gap-2 shadow-sm shadow-primary/20">
                                    <ShoppingCart className="w-4 h-4" />
                                    <span className="hidden sm:inline">POS</span>
                                </Link>
                            </RoleGuard>

                            <NotificationDropdown />

                            <div className="relative">
                                <button onClick={() => setUserMenuOpen(!userMenuOpen)} className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-base-200 transition-colors">
                                    <div className="w-8 h-8 rounded-xl bg-primary text-primary-content flex items-center justify-center font-semibold text-sm shadow-sm shadow-primary/20">
                                        {auth.user?.name?.charAt(0) || 'U'}
                                    </div>
                                    <div className="hidden sm:block text-left">
                                        <p className="text-sm font-medium text-base-content">{auth.user?.name}</p>
                                        <p className="text-xs text-base-content/50">{auth.user?.roles?.[0]?.display_name || 'User'}</p>
                                    </div>
                                    <ChevronDown className={`w-4 h-4 text-base-content/40 hidden sm:block transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {userMenuOpen && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setUserMenuOpen(false)}></div>
                                        <div className="absolute right-0 mt-2 w-56 bg-base-100 rounded-xl shadow-lg border border-base-300 z-50 py-2">
                                            <div className="px-4 py-3 border-b border-base-300">
                                                <p className="text-sm font-medium text-base-content">{auth.user?.name}</p>
                                                <p className="text-xs text-base-content/50">{auth.user?.email}</p>
                                            </div>
                                            <Link href={route('profile.edit')} className="flex items-center gap-3 px-4 py-2.5 text-sm text-base-content/70 hover:bg-base-200 transition-colors" onClick={() => setUserMenuOpen(false)}>
                                                <User className="w-4 h-4 text-base-content/40" /> Profile
                                            </Link>
                                            <div className="border-t border-base-300 my-1"></div>
                                            <button onClick={handleLogout} className="flex items-center gap-3 px-4 py-2.5 text-sm text-error hover:bg-error/10 transition-colors w-full">
                                                <LogOut className="w-4 h-4" /> Logout
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                <main className="flex-1 p-4 lg:p-6">{children}</main>
            </div>
        </div>
    );
}

import { useState } from 'react';
import { Link, usePage, router } from '@inertiajs/react';
import {
    LayoutDashboard,
    Store,
    CreditCard,
    Settings,
    Tag,
    Menu,
    LogOut,
    User,
    ChevronDown,
    Bell,
    Users,
    Shield,
    RefreshCw,
} from 'lucide-react';
import FlashMessages from '@/Components/Shared/FlashMessages';
import NotificationDropdown from '@/Components/NotificationDropdown';

/**
 * Menu items dengan pattern-based active detection.
 *
 * Pattern format: 'admin.dashboard' (exact) atau 'admin.stores.*' (wildcard)
 *
 * Cara kerja isActive:
 * 1. URL path '/admin/stores/1/edit' dikonversi jadi 'admin.stores.1.edit'
 * 2. Pattern 'admin.stores.*' → base = 'admin.stores'
 * 3. Cek: 'admin.stores.1.edit'.startsWith('admin.stores.') → TRUE ✅
 */
const menuItems = [
    {
        label: 'Dashboard',
        icon: LayoutDashboard,
        route: 'admin.dashboard',
        active: 'admin.dashboard',
    },
    {
        label: 'Manajemen Toko',
        icon: Store,
        route: 'admin.stores.index',
        active: 'admin.stores.*',
        permission: 'view_stores',
    },
    {
        label: 'Paket Langganan',
        icon: Tag,
        route: 'admin.plans.index',
        active: 'admin.plans.*',
        permission: 'view_plans',
    },
    {
        label: 'Langganan',
        icon: CreditCard,
        route: 'admin.subscriptions.index',
        active: 'admin.subscriptions.*',
        permission: 'manage_subscriptions',
    },
    {
        label: 'Pengguna Admin',
        icon: Users,
        route: 'admin.admin-users.index',
        active: 'admin.admin-users.*',
        permission: 'view_admin_users',
    },
    {
        label: 'Role Admin',
        icon: Shield,
        route: 'admin.admin-roles.index',
        active: 'admin.admin-roles.*',
        permission: 'view_admin_roles',
    },
    {
        label: 'Pengaturan',
        icon: Settings,
        route: 'admin.settings.index',
        active: 'admin.settings.*',
        permission: 'manage_global_settings',
    },
];

export default function AdminLayout({ children }) {
    const { url, props } = usePage();
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [userMenuOpen, setUserMenuOpen] = useState(false);
    const { auth } = props;

    // Dapatkan permissions user yang sedang login
    const userPermissions = auth.user?.permissions || [];

    /**
     * Pattern-based isActive.
     *
     * Konversi URL path ke format route name (dots instead of slashes),
     * lalu bandingkan dengan pattern.
     *
     * Contoh:
     * - URL: '/admin/stores/1/edit' → routeLike: 'admin.stores.1.edit'
     * - Pattern: 'admin.stores.*' → base: 'admin.stores'
     * - Cek: 'admin.stores.1.edit'.startsWith('admin.stores.') → TRUE ✅
     */
    const isActive = (pattern) => {
        if (!pattern) return false;

        // Konversi URL path ke format route name
        // '/admin/stores/1/edit' → 'admin.stores.1.edit'
        // Hapus query string jika ada
        const pathOnly = url.split('?')[0];
        const routeLike = pathOnly.replace(/^\//, '').replace(/\//g, '.');

        const patterns = pattern.split('|');
        return patterns.some(p => {
            // 'admin.stores.*' → base = 'admin.stores'
            const base = p.replace(/\.\*$/, '');
            // Exact match atau starts with
            return routeLike === base || routeLike.startsWith(base + '.');
        });
    };

    /**
     * Filter menu items berdasarkan permission user.
     * Menu tanpa field 'permission' selalu ditampilkan.
     */
    const visibleMenuItems = menuItems.filter(item => {
        if (!item.permission) return true;
        return userPermissions.includes(item.permission);
    });

    const handleLogout = () => {
        router.post(route('logout'));
    };

    return (
        <div className="min-h-screen bg-base-200 flex">
            <FlashMessages />

            {/* Sidebar */}
            <aside className={`
                fixed lg:static inset-y-0 left-0 z-50
                w-64 bg-base-100 border-r border-base-300
                transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-20'}
                flex flex-col shadow-sm
            `}>
                {/* Logo */}
                <div className="h-16 flex items-center justify-center border-b border-base-300 px-4">
                    {sidebarOpen ? (
                        <Link href={route('admin.dashboard')} className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
                                <span className="text-primary-content font-bold text-base">ST</span>
                            </div>
                            <div>
                                <h1 className="font-bold text-base text-base-content">Sistem Toko</h1>
                                <p className="text-[10px] text-base-content/50">Super Admin</p>
                            </div>
                        </Link>
                    ) : (
                        <Link href={route('admin.dashboard')} className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-md shadow-primary/20">
                            <span className="text-primary-content font-bold text-base">ST</span>
                        </Link>
                    )}
                </div>

                {/* Navigation */}
                <nav className="flex-1 overflow-y-auto py-6 px-3">
                    <p className={`text-[11px] font-semibold text-base-content/30 uppercase tracking-wider mb-3 ${!sidebarOpen ? 'text-center' : 'px-3'}`}>
                        {sidebarOpen ? 'Menu Utama' : '···'}
                    </p>
                    <ul className="space-y-1.5">
                        {visibleMenuItems.map((item) => {
                            const active = isActive(item.active);
                            const Icon = item.icon;

                            return (
                                <li key={item.route}>
                                    <Link
                                        href={route(item.route)}
                                        className={`
                                            flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium
                                            transition-all duration-200 group relative
                                            ${active
                                                ? 'bg-primary text-primary-content shadow-lg shadow-primary/20 font-semibold'
                                                : 'text-base-content/60 hover:bg-base-200 hover:text-base-content'
                                            }
                                            ${!sidebarOpen ? 'justify-center' : ''}
                                        `}
                                        title={!sidebarOpen ? item.label : ''}
                                    >
                                        <Icon
                                            className={`w-5 h-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${active
                                                    ? 'text-primary-content'
                                                    : 'text-base-content/40 group-hover:text-base-content/60'
                                                }`}
                                        />
                                        {sidebarOpen && <span>{item.label}</span>}

                                        {/* Active indicator - bar vertikal di kanan */}
                                        {active && sidebarOpen && (
                                            <span className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary-content rounded-l-full shadow-sm"></span>
                                        )}

                                        {/* Active indicator - dot untuk collapsed sidebar */}
                                        {active && !sidebarOpen && (
                                            <span className="absolute right-1.5 top-1/2 -translate-y-1/2 w-2 h-2 bg-primary-content rounded-full shadow-sm"></span>
                                        )}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* Sidebar Footer */}
                {sidebarOpen && (
                    <div className="p-4 border-t border-base-300">
                        <div className="bg-base-200 rounded-xl p-3">
                            <p className="text-xs text-base-content/50 text-center">
                                <span className="font-semibold text-primary">OmniLedger</span>
                            </p>
                            <p className="text-[10px] text-base-content/30 text-center mt-1">v2.0 Multi-Tenant</p>
                        </div>
                    </div>
                )}
            </aside>

            {/* Overlay mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden backdrop-blur-sm"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Navbar */}
                <header className="h-16 bg-base-100 border-b border-base-300 flex items-center sticky top-0 z-30 shadow-sm">
                    <div className="flex items-center justify-between w-full px-4 lg:px-6">
                        {/* Left */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => setSidebarOpen(!sidebarOpen)}
                                className="btn btn-ghost btn-sm btn-circle hover:bg-base-200"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                            <span className="text-sm text-base-content/50 hidden sm:block">
                                {new Date().toLocaleDateString('id-ID', {
                                    weekday: 'long',
                                    day: 'numeric',
                                    month: 'long',
                                    year: 'numeric',
                                })}
                            </span>
                        </div>

                        {/* Right */}
                        <div className="flex items-center gap-2">
                            {/* Notifications */}
                            <NotificationDropdown />

                            {/* User Menu */}
                            <div className="relative">
                                <button
                                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                                    className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-base-200 transition-colors"
                                >
                                    <div className="w-8 h-8 rounded-xl bg-primary text-primary-content flex items-center justify-center font-semibold text-sm shadow-sm shadow-primary/20">
                                        {auth.user?.name?.charAt(0) || 'SA'}
                                    </div>
                                    <div className="hidden sm:block text-left">
                                        <p className="text-sm font-medium text-base-content">
                                            {auth.user?.name}
                                        </p>
                                        <p className="text-xs text-base-content/50">Super Admin</p>
                                    </div>
                                    <ChevronDown
                                        className={`w-4 h-4 text-base-content/40 hidden sm:block transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''
                                            }`}
                                    />
                                </button>

                                {userMenuOpen && (
                                    <>
                                        <div
                                            className="fixed inset-0 z-40"
                                            onClick={() => setUserMenuOpen(false)}
                                        ></div>
                                        <div className="absolute right-0 mt-2 w-56 bg-base-100 rounded-xl shadow-lg border border-base-300 z-50 py-2">
                                            <div className="px-4 py-3 border-b border-base-300">
                                                <p className="text-sm font-medium text-base-content">
                                                    {auth.user?.name}
                                                </p>
                                                <p className="text-xs text-base-content/50">
                                                    {auth.user?.email}
                                                </p>
                                            </div>
                                            <Link
                                                href={route('profile.edit')}
                                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-base-content/70 hover:bg-base-200 transition-colors"
                                                onClick={() => setUserMenuOpen(false)}
                                            >
                                                <User className="w-4 h-4 text-base-content/40" /> Profile
                                            </Link>
                                            <div className="border-t border-base-300 my-1"></div>
                                            <button
                                                onClick={handleLogout}
                                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-error hover:bg-error/10 transition-colors w-full"
                                            >
                                                <LogOut className="w-4 h-4" /> Logout
                                            </button>
                                        </div>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 p-4 lg:p-6">{children}</main>
            </div>
        </div>
    );
}

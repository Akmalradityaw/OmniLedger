import { Link, usePage, router } from '@inertiajs/react';
import RoleGuard from '@/Components/Shared/RoleGuard';

export default function Navbar({ onToggleSidebar, brandName, brandRoute }) {
    const { auth, activeStore } = usePage().props;

    const handleLogout = () => {
        router.post(route('logout'));
    };

    return (
        <div className="navbar bg-base-100 shadow-sm border-b border-base-300 sticky top-0 z-50">
            {/* Hamburger untuk mobile */}
            <div className="flex-none">
                <button
                    onClick={onToggleSidebar}
                    className="btn btn-ghost btn-square lg:hidden"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                    </svg>
                </button>
            </div>

            {/* Brand */}
            <div className="flex-1">
                <Link href={brandRoute || route('store.dashboard')} className="text-xl font-bold text-primary">
                    🏪 {brandName || activeStore?.name || 'Sistem Toko'}
                </Link>
                {activeStore?.subscription_plan && (
                    <span className="badge badge-sm ml-2">{activeStore.subscription_plan}</span>
                )}
            </div>

            {/* Right side */}
            <div className="flex-none gap-2">
                {/* Quick POS Access */}
                <RoleGuard roles={['owner', 'store_manager', 'cashier', 'all_round_staff']}>
                    <Link href={route('store.pos.index')} className="btn btn-primary btn-sm">
                        🛒 POS
                    </Link>
                </RoleGuard>

                {/* Notifications */}
                <button className="btn btn-ghost btn-circle">
                    <div className="indicator">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                        </svg>
                        <span className="badge badge-xs badge-primary indicator-item">0</span>
                    </div>
                </button>

                {/* User Menu */}
                <div className="dropdown dropdown-end">
                    <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                        <div className="w-8 rounded-full bg-primary text-primary-content flex items-center justify-center font-bold">
                            {auth.user?.name?.charAt(0) || 'U'}
                        </div>
                    </label>
                    <ul tabIndex={0} className="dropdown-content z-[1] menu p-2 shadow bg-base-100 rounded-box w-52 mt-2">
                        <li className="menu-title">
                            <div>
                                <p className="font-medium">{auth.user?.name}</p>
                                <p className="text-xs text-base-content/50">{auth.user?.email}</p>
                            </div>
                        </li>
                        <div className="divider my-0"></div>
                        <li>
                            <Link href={route('profile.edit')}>
                                👤 Profile
                            </Link>
                        </li>
                        <li>
                            <button onClick={handleLogout} className="text-error">
                                🚪 Logout
                            </button>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    );
}   

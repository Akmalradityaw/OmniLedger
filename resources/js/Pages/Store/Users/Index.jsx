import { Link, useForm, router } from '@inertiajs/react';
import {
    Search, Edit, Power, PowerOff, Users, X, Shield,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import useFilter from '@/Hooks/useFilter';
import StatusBadge from '@/Components/Shared/StatusBadge';
import { formatDateTime } from '@/Lib/utils';

const defaultFilters = {
    search: '',
    status: '',
};

export default function Index({ users, filters }) {
    const { data, setData } = useForm({
        search: filters.search || '',
        status: filters.status || '',
    });

    const { handleFilter, resetFilters } = useFilter({
        routeName: 'store.users.index',
        defaultValues: defaultFilters,
    });

    const hasFilters = data.search || data.status;

    const toggleStatus = (user) => {
        if (confirm(`${user.is_active ? 'Nonaktifkan' : 'Aktifkan'} user "${user.name}"?`)) {
            router.delete(route('store.users.destroy', user.id), {
                preserveScroll: true,
            });
        }
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Manajemen User</h1>
                    <p className="text-sm text-base-content/60 mt-1">
                        {users.total} user
                    </p>
                </div>
                <Link href={route('store.users.create')} className="btn btn-primary gap-2">
                    <Users className="w-4 h-4" /> Tambah User
                </Link>
            </div>

            {/* Filters */}
            <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
                <div className="card-body p-4">
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
                            <input
                                type="text"
                                placeholder="Cari nama atau email..."
                                value={data.search}
                                onChange={(e) => setData('search', e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleFilter(data, setData, 'search', data.search)}
                                className="input input-bordered input-sm w-full pl-10 h-9"
                            />
                            {data.search && (
                                <button
                                    onClick={() => handleFilter(data, setData, 'search', '')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2"
                                >
                                    <X className="w-4 h-4 text-base-content/40 hover:text-error" />
                                </button>
                            )}
                        </div>

                        {/* Status Filter */}
                        <select
                            value={data.status}
                            onChange={(e) => handleFilter(data, setData, 'status', e.target.value)}
                            className="select select-bordered select-sm text-base-content sm:w-40 h-9 py-0 leading-none content-center"
                        >
                            <option value="">Semua Status</option>
                            <option value="active">Aktif</option>
                            <option value="inactive">Nonaktif</option>
                        </select>

                        {/* Reset Button */}
                        <button
                            onClick={() => resetFilters(data, setData)}
                            disabled={!hasFilters}
                            className={`btn btn-sm gap-1 sm:w-auto justify-center transition-all duration-150 h-9 ${hasFilters
                                ? 'btn-ghost text-error hover:bg-error/10 opacity-100 cursor-pointer'
                                : 'btn-ghost text-base-content/30 opacity-40 cursor-not-allowed bg-transparent'
                                }`}
                        >
                            <X className="w-4 h-4" /> Reset
                        </button>
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th>User</th>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Login Terakhir</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6}>
                                        <div className="text-center py-16">
                                            <Users className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada user</p>
                                            <Link href={route('store.users.create')} className="btn btn-primary btn-sm mt-4 gap-2">
                                                <Users className="w-4 h-4" /> Tambah User
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                users.data.map((user) => (
                                    <tr key={user.id} className={`hover:bg-base-200/50 transition-colors ${!user.is_active ? 'opacity-60' : ''}`}>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                                                    {user.name?.charAt(0) || '?'}
                                                </div>
                                                <span className="font-medium">{user.name}</span>
                                            </div>
                                        </td>
                                        <td className="text-sm">{user.email}</td>
                                        <td>
                                            <div className="flex flex-wrap gap-1">
                                                {user.roles?.map((role) => (
                                                    <span key={role.id} className="badge badge-sm badge-outline">
                                                        {role.display_name}
                                                    </span>
                                                ))}
                                            </div>
                                        </td>
                                        <td>
                                            <StatusBadge status={user.is_active ? 'active' : 'inactive'} size="xs" />
                                        </td>
                                        <td className="text-xs text-base-content/50">
                                            {user.last_login_at ? formatDateTime(user.last_login_at) : 'Belum login'}
                                        </td>
                                        <td>
                                            <div className="flex justify-center gap-1">
                                                <Link
                                                    href={route('store.users.edit', user.id)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Edit"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => toggleStatus(user)}
                                                    className={`btn btn-ghost btn-xs btn-square ${user.is_active ? 'text-error' : 'text-success'}`}
                                                    title={user.is_active ? 'Nonaktifkan' : 'Aktifkan'}
                                                >
                                                    {user.is_active ? (
                                                        <PowerOff className="w-4 h-4" />
                                                    ) : (
                                                        <Power className="w-4 h-4" />
                                                    )}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-4">
                <Pagination links={users.links} meta={users} />
            </div>
        </AppLayout>
    );
}

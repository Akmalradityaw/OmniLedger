import { Link, router, usePage } from '@inertiajs/react';
import { Plus, Edit, Power, PowerOff, Users } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import Pagination from '@/Components/UI/Pagination';
import PermissionGuard from '@/Components/Shared/PermissionGuard';
import { formatDateTime } from '@/Lib/utils';

export default function Index({ users, filters }) {
    const { auth } = usePage().props;

    const toggleStatus = (user) => {
        if (confirm(`${user.is_active ? 'Nonaktifkan' : 'Aktifkan'} admin "${user.name}"?`)) {
            router.delete(route('admin.admin-users.destroy', user.id), {
                preserveScroll: true,
            });
        }
    };

    return (
        <AdminLayout>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Admin Users</h1>
                    <p className="text-sm text-base-content/60 mt-1">Kelola user administrator</p>
                </div>
                <PermissionGuard permission="create_admin_users">
                    <Link href={route('admin.admin-users.create')} className="btn btn-primary gap-2">
                        <Plus className="w-4 h-4" /> Tambah Admin
                    </Link>
                </PermissionGuard>
            </div>

            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th>Admin</th>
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
                                        <div className="text-center py-12 text-base-content/50">
                                            <Users className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                            <p>Belum ada admin terdaftar</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                users.data.map((user) => (
                                    <tr key={user.id} className={`hover:bg-base-200/50 ${!user.is_active ? 'opacity-60' : ''}`}>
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
                                            {user.is_active ? (
                                                <span className="badge badge-success badge-sm gap-1">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-white"></span>Aktif
                                                </span>
                                            ) : (
                                                <span className="badge badge-ghost badge-sm">Nonaktif</span>
                                            )}
                                        </td>
                                        <td className="text-xs text-base-content/50">
                                            {user.last_login_at ? formatDateTime(user.last_login_at) : 'Belum login'}
                                        </td>
                                        <td>
                                            <div className="flex justify-center gap-1">
                                                <PermissionGuard permission="edit_admin_users">
                                                    <Link
                                                        href={route('admin.admin-users.edit', user.id)}
                                                        className="btn btn-ghost btn-xs btn-square"
                                                        title="Edit"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Link>
                                                </PermissionGuard>
                                                <PermissionGuard permission="delete_admin_users">
                                                    {user.id !== auth.user?.id && (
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
                                                    )}
                                                </PermissionGuard>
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
        </AdminLayout>
    );
}

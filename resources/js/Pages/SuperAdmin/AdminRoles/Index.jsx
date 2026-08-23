import { Link, router } from '@inertiajs/react';
import { Plus, Edit, Trash2, Shield, Users, Key } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import Pagination from '@/Components/UI/Pagination';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';
import PermissionGuard from '@/Components/Shared/PermissionGuard';
import { useState } from 'react';

export default function Index({ roles }) {
    const [showDelete, setShowDelete] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');

    const confirmDelete = (role) => {
        setDeleteId(role.id);
        setDeleteName(role.display_name);
        setShowDelete(true);
    };

    const handleDelete = () => {
        if (deleteId) {
            router.delete(route('admin.admin-roles.destroy', deleteId), {
                onSuccess: () => {
                    setShowDelete(false);
                    setDeleteId(null);
                    setDeleteName('');
                },
            });
        }
    };

    return (
        <AdminLayout>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Admin Roles</h1>
                    <p className="text-sm text-base-content/60 mt-1">Kelola role administrator</p>
                </div>
                <PermissionGuard permission="create_admin_roles">
                    <Link href={route('admin.admin-roles.create')} className="btn btn-primary gap-2">
                        <Plus className="w-4 h-4" /> Tambah Role
                    </Link>
                </PermissionGuard>
            </div>

            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th>Role</th>
                                <th>Slug</th>
                                <th>User</th>
                                <th>Permissions</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {roles.data.length === 0 ? (
                                <tr>
                                    <td colSpan={5}>
                                        <div className="text-center py-12 text-base-content/50">
                                            <Shield className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                            <p>Belum ada role admin</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                roles.data.map((role) => (
                                    <tr key={role.id} className="hover:bg-base-200/50">
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                                    <Shield className="w-4 h-4" />
                                                </div>
                                                <span className="font-medium">{role.display_name}</span>
                                            </div>
                                        </td>
                                        <td>
                                            <code className="text-xs bg-base-200 px-2 py-0.5 rounded">{role.name}</code>
                                        </td>
                                        <td>
                                            <span className="badge badge-sm gap-1">
                                                <Users className="w-3 h-3" /> {role.users_count || 0}
                                            </span>
                                        </td>
                                        <td>
                                            <span className="badge badge-sm gap-1">
                                                <Key className="w-3 h-3" /> {role.permissions_count || 0}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="flex justify-center gap-1">
                                                <PermissionGuard permission="edit_admin_roles">
                                                    <Link
                                                        href={route('admin.admin-roles.edit', role.id)}
                                                        className="btn btn-ghost btn-xs btn-square"
                                                        title="Edit"
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                    </Link>
                                                </PermissionGuard>
                                                <PermissionGuard permission="delete_admin_roles">
                                                    {role.name !== 'super_admin' && (
                                                        <button
                                                            onClick={() => confirmDelete(role)}
                                                            className="btn btn-ghost btn-xs btn-square text-error"
                                                            title="Hapus"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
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
                <Pagination links={roles.links} meta={roles} />
            </div>

            <ConfirmDialog
                open={showDelete}
                onClose={() => setShowDelete(false)}
                onConfirm={handleDelete}
                title="Hapus Role"
                message={`Yakin ingin menghapus role "${deleteName}"? Role yang memiliki user tidak bisa dihapus.`}
                confirmLabel="Hapus"
                variant="error"
            />
        </AdminLayout>
    );
}

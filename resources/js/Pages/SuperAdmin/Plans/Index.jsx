import { Link, router } from '@inertiajs/react';
import { Plus, Edit, Trash2, CheckCircle, XCircle } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import Pagination from '@/Components/UI/Pagination';
import { formatCurrency } from '@/Lib/utils';
import { useState } from 'react';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';

export default function Index({ plans, filters }) {
    const [showDelete, setShowDelete] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');

    const confirmDelete = (plan) => {
        setDeleteId(plan.id);
        setDeleteName(plan.name);
        setShowDelete(true);
    };

    const handleDelete = () => {
        if (deleteId) {
            router.delete(route('admin.plans.destroy', deleteId), {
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
                    <h1 className="text-2xl font-bold text-base-content">Paket Langganan</h1>
                    <p className="text-sm text-base-content/60 mt-1">Kelola paket dan harga langganan</p>
                </div>
                <Link href={route('admin.plans.create')} className="btn btn-primary gap-2">
                    <Plus className="w-4 h-4" /> Tambah Paket
                </Link>
            </div>

            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th>Urutan</th>
                                <th>Paket</th>
                                <th>Slug</th>
                                <th>Harga</th>
                                <th>Fitur</th>
                                <th>Status</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {plans.data.length === 0 ? (
                                <tr>
                                    <td colSpan={7}>
                                        <div className="text-center py-12 text-base-content/50">
                                            Belum ada paket terdaftar
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                plans.data.map((plan) => (
                                    <tr key={plan.id} className="hover:bg-base-200/50">
                                        <td className="text-sm font-mono">{plan.sort_order}</td>
                                        <td>
                                            <span className="font-bold">{plan.name}</span>
                                            {plan.description && (
                                                <p className="text-xs text-base-content/50">{plan.description}</p>
                                            )}
                                        </td>
                                        <td><code className="text-xs bg-base-200 px-2 py-0.5 rounded">{plan.slug}</code></td>
                                        <td className="font-semibold text-primary">{formatCurrency(plan.price)}/bln</td>
                                        <td>
                                            <span className="text-xs">{plan.features?.length || 0} fitur</span>
                                        </td>
                                        <td>
                                            {plan.is_active ? (
                                                <span className="badge badge-success badge-sm gap-1">
                                                    <CheckCircle className="w-3 h-3" /> Aktif
                                                </span>
                                            ) : (
                                                <span className="badge badge-ghost badge-sm gap-1">
                                                    <XCircle className="w-3 h-3" /> Nonaktif
                                                </span>
                                            )}
                                        </td>
                                        <td>
                                            <div className="flex justify-center gap-1">
                                                <Link href={route('admin.plans.edit', plan.id)} className="btn btn-ghost btn-xs btn-square" title="Edit">
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => confirmDelete(plan)}
                                                    className="btn btn-ghost btn-xs btn-square text-error hover:bg-error/10"
                                                    title="Hapus"
                                                >
                                                    <Trash2 className="w-4 h-4" />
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
                <Pagination links={plans.links} meta={plans} />
            </div>

            <ConfirmDialog
                open={showDelete}
                onClose={() => setShowDelete(false)}
                onConfirm={handleDelete}
                title="Hapus Paket"
                message={`Yakin ingin menghapus paket "${deleteName}"? Paket yang sudah digunakan tidak bisa dihapus.`}
                confirmLabel="Hapus"
                variant="error"
            />
        </AdminLayout>
    );
}

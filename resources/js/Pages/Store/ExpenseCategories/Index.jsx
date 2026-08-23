import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import {
    Plus, Edit, Trash2, FolderOpen, X, Save, Banknote,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import Modal from '@/Components/UI/Modal';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';
import { formatCurrency } from '@/Lib/utils';

export default function Index({ categories }) {
    const [showModal, setShowModal] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [showDelete, setShowDelete] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');

    const form = useForm({
        name: '',
    });

    const openCreate = () => {
        setEditItem(null);
        form.reset();
        setShowModal(true);
    };

    const openEdit = (cat) => {
        setEditItem(cat);
        form.setData('name', cat.name);
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (editItem) {
            form.put(route('store.expense-categories.update', editItem.id), {
                onSuccess: () => setShowModal(false),
            });
        } else {
            form.post(route('store.expense-categories.store'), {
                onSuccess: () => setShowModal(false),
            });
        }
    };

    const confirmDelete = (cat) => {
        setDeleteId(cat.id);
        setDeleteName(cat.name);
        setShowDelete(true);
    };

    const handleDelete = () => {
        if (deleteId) {
            router.delete(route('store.expense-categories.destroy', deleteId), {
                onSuccess: () => setShowDelete(false),
            });
        }
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Kategori Pengeluaran</h1>
                    <p className="text-sm text-base-content/60 mt-1">
                        {categories.total} kategori
                    </p>
                </div>
                <button onClick={openCreate} className="btn btn-primary gap-2">
                    <Plus className="w-4 h-4" /> Tambah Kategori
                </button>
            </div>

            {/* Table */}
            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th className="w-12">#</th>
                                <th>Nama Kategori</th>
                                <th className="text-right">Total Pengeluaran</th>
                                <th className="text-center">Transaksi</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.data.length === 0 ? (
                                <tr>
                                    <td colSpan={5}>
                                        <div className="text-center py-16">
                                            <FolderOpen className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada kategori pengeluaran</p>
                                            <button onClick={openCreate} className="btn btn-primary btn-sm mt-4 gap-2">
                                                <Plus className="w-4 h-4" /> Tambah Kategori
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                categories.data.map((cat, index) => (
                                    <tr key={cat.id} className="hover:bg-base-200/50 transition-colors">
                                        <td className="text-sm text-base-content/40 font-mono">
                                            {categories.from + index}
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                                    <FolderOpen className="w-4 h-4" />
                                                </div>
                                                <span className="font-medium">{cat.name}</span>
                                            </div>
                                        </td>
                                        <td className="text-sm font-semibold text-right text-error">
                                            {formatCurrency(cat.expenses_sum_amount || 0)}
                                        </td>
                                        <td className="text-center">
                                            <span className="badge badge-sm gap-1">
                                                <Banknote className="w-3 h-3" /> {cat.expenses_count || 0}
                                            </span>
                                        </td>
                                        <td>
                                            <div className="flex justify-center gap-1">
                                                <button
                                                    onClick={() => openEdit(cat)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Edit"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => confirmDelete(cat)}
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
                <Pagination links={categories.links} meta={categories} />
            </div>

            {/* Create/Edit Modal */}
            <Modal
                open={showModal}
                onClose={() => setShowModal(false)}
                title={editItem ? 'Edit Kategori' : 'Tambah Kategori'}
                size="sm"
            >
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-medium">Nama Kategori *</span>
                        </label>
                        <input
                            type="text"
                            value={form.data.name}
                            onChange={(e) => form.setData('name', e.target.value)}
                            className={`input input-bordered w-full ${form.errors.name ? 'input-error' : ''}`}
                            placeholder="Listrik, Air, Gaji, dll"
                            autoFocus
                        />
                        {form.errors.name && (
                            <span className="text-error text-xs mt-1">{form.errors.name}</span>
                        )}
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                        <button type="button" onClick={() => setShowModal(false)} className="btn btn-ghost">
                            Batal
                        </button>
                        <button type="submit" className="btn btn-primary gap-2" disabled={form.processing}>
                            <Save className="w-4 h-4" />
                            {form.processing ? '...' : 'Simpan'}
                        </button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                open={showDelete}
                onClose={() => setShowDelete(false)}
                onConfirm={handleDelete}
                title="Hapus Kategori"
                message={`Yakin ingin menghapus kategori "${deleteName}"?`}
                confirmLabel="Hapus"
                variant="error"
            />
        </AppLayout>
    );
}

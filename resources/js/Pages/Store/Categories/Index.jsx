import { useState, useCallback, useRef } from 'react';
import { useForm, router } from '@inertiajs/react';
import {
    Plus, Search, Edit, Trash2, FolderOpen,
    Package, X, Save, AlertCircle,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import Modal from '@/Components/UI/Modal';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';
import useFilter from '@/Hooks/useFilter';

const defaultFilters = {
    search: '',
};

export default function Index({ categories, filters }) {
    const [showModal, setShowModal] = useState(false);
    const [editItem, setEditItem] = useState(null);
    const [showDelete, setShowDelete] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const debounceTimeout = useRef(null);

    const { data, setData } = useForm({
        search: filters.search || defaultFilters.search,
    });

    const { updateFilters, resetFilters } = useFilter({
        routeName: 'store.categories.index',
        defaultValues: defaultFilters,
    });

    const form = useForm({
        name: '',
        description: '',
    });

    const hasFilters = data.search;

    // Live search dengan debounce 300ms
    const handleSearch = useCallback((value) => {
        setData('search', value);

        if (debounceTimeout.current) {
            clearTimeout(debounceTimeout.current);
        }

        debounceTimeout.current = setTimeout(() => {
            if (value) {
                updateFilters(data, setData, { search: value });
            } else {
                resetFilters(data, setData);
            }
        }, 300);
    }, [data, setData, updateFilters, resetFilters]);

    const openCreate = () => {
        setEditItem(null);
        form.reset();
        setShowModal(true);
    };

    const openEdit = (category) => {
        setEditItem(category);
        form.setData({
            name: category.name,
            description: category.description || '',
        });
        setShowModal(true);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editItem) {
            form.put(route('store.categories.update', editItem.id), {
                onSuccess: () => {
                    setShowModal(false);
                    form.reset();
                },
            });
        } else {
            form.post(route('store.categories.store'), {
                onSuccess: () => {
                    setShowModal(false);
                    form.reset();
                },
            });
        }
    };

    const confirmDelete = (category) => {
        setDeleteId(category.id);
        setDeleteName(category.name);
        setShowDelete(true);
    };

    const handleDelete = () => {
        if (deleteId) {
            router.delete(route('store.categories.destroy', deleteId), {
                onSuccess: () => {
                    setShowDelete(false);
                    setDeleteId(null);
                    setDeleteName('');
                },
                onError: (errors) => {
                    alert(errors.error || 'Gagal menghapus kategori.');
                    setShowDelete(false);
                },
            });
        }
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Kategori</h1>
                    <p className="text-sm text-base-content/60 mt-1">
                        {categories.total} kategori
                    </p>
                </div>
                <button onClick={openCreate} className="btn btn-primary gap-2">
                    <Plus className="w-4 h-4" /> Tambah Kategori
                </button>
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
                                placeholder="Cari kategori..."
                                value={data.search}
                                onChange={(e) => handleSearch(e.target.value)}
                                className="input input-bordered input-sm w-full pl-10 h-9"
                            />
                            {data.search && (
                                <button
                                    onClick={() => handleSearch('')}
                                    className="absolute right-3 top-1/2 -translate-y-1/2"
                                >
                                    <X className="w-4 h-4 text-base-content/40 hover:text-error" />
                                </button>
                            )}
                        </div>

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
                                <th className="w-12">#</th>
                                <th>Nama Kategori</th>
                                <th>Deskripsi</th>
                                <th className="text-center">Produk</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {categories.data.length === 0 ? (
                                <tr>
                                    <td colSpan={5}>
                                        <div className="text-center py-16">
                                            <FolderOpen className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada kategori</p>
                                            <p className="text-sm text-base-content/30 mt-1">
                                                Klik "Tambah Kategori" untuk menambahkan kategori pertama
                                            </p>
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
                                        <td className="text-sm text-base-content/60 max-w-xs truncate">
                                            {cat.description || '-'}
                                        </td>
                                        <td className="text-center">
                                            <span className="badge badge-sm gap-1">
                                                <Package className="w-3 h-3" /> {cat.products_count || 0}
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
                            placeholder="Masukkan nama kategori"
                            autoFocus
                        />
                        {form.errors.name && (
                            <span className="text-error text-xs mt-1">{form.errors.name}</span>
                        )}
                    </div>

                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-medium">Deskripsi</span>
                        </label>
                        <textarea
                            value={form.data.description}
                            onChange={(e) => form.setData('description', e.target.value)}
                            className="textarea textarea-bordered w-full"
                            rows={3}
                            placeholder="Deskripsi kategori (opsional)"
                        ></textarea>
                    </div>

                    {editItem && (editItem.products_count || 0) > 0 && (
                        <div className="alert bg-info/10 border border-info/20 text-sm">
                            <AlertCircle className="w-4 h-4" />
                            <span>
                                Kategori ini digunakan oleh <strong>{editItem.products_count} produk</strong>.
                                Perubahan nama akan mempengaruhi semua produk terkait.
                            </span>
                        </div>
                    )}

                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            type="button"
                            onClick={() => setShowModal(false)}
                            className="btn btn-ghost"
                        >
                            Batal
                        </button>
                        <button
                            type="submit"
                            className="btn btn-primary gap-2"
                            disabled={form.processing}
                        >
                            <Save className="w-4 h-4" />
                            {form.processing ? 'Menyimpan...' : editItem ? 'Update' : 'Simpan'}
                        </button>
                    </div>
                </form>
            </Modal>

            <ConfirmDialog
                open={showDelete}
                onClose={() => setShowDelete(false)}
                onConfirm={handleDelete}
                title="Hapus Kategori"
                message={`Yakin ingin menghapus kategori "${deleteName}"? Kategori yang memiliki produk tidak bisa dihapus.`}
                confirmLabel="Hapus"
                variant="error"
            />
        </AppLayout>
    );
}

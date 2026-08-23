import { Link, useForm, router } from '@inertiajs/react';
import {
    Plus, Search, Edit, Eye, Barcode, Trash2,
    Package, X, ChevronDown, ChevronUp,
    AlertTriangle, CheckCircle,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';
import BarcodeModal from '@/Components/UI/BarcodeModal';
import useFilter from '@/Hooks/useFilter';
import { formatCurrency } from '@/Lib/utils';
import { useState, useEffect } from 'react';

export default function Index({ products, categories, filters }) {
    const [selectedIds, setSelectedIds] = useState([]);
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [deleteName, setDeleteName] = useState('');
    const [barcodeProduct, setBarcodeProduct] = useState(null);

    const { data, setData, get } = useForm({
        search: filters.search || '',
        category_id: filters.category_id || '',
        status: filters.status || '',
        sort_by: filters.sort_by || 'name',
        sort_dir: filters.sort_dir || 'asc',
        per_page: filters.per_page || 20,
    });

    const { handleFilter, handleSort, handleSearch, resetFilters } = useFilter({
        routeName: 'store.products.index',
        defaultValues: {
            search: '',
            category_id: '',
            status: '',
            sort_by: 'name',
            sort_dir: 'asc',
            per_page: 20,
        },
    });

    const hasFilters = data.search || data.category_id || data.status;
    const perPageOptions = [10, 20, 50, 100];

    const handleDelete = (product) => {
        setDeleteId(product.id);
        setDeleteName(product.name);
        setShowDeleteConfirm(true);
    };

    const confirmDelete = () => {
        if (deleteId) {
            router.delete(route('store.products.destroy', deleteId), {
                onSuccess: () => {
                    setShowDeleteConfirm(false);
                    setDeleteId(null);
                    setDeleteName('');
                },
            });
        }
    };

    const handleBulkDelete = () => {
        if (selectedIds.length === 0) return;
        if (confirm(`Nonaktifkan ${selectedIds.length} produk terpilih?`)) {
            router.post(route('store.products.bulk-delete'), { ids: selectedIds }, {
                onSuccess: () => setSelectedIds([]),
            });
        }
    };

    const toggleSelectAll = () => {
        if (selectedIds.length === products.data.length) {
            setSelectedIds([]);
        } else {
            setSelectedIds(products.data.map((p) => p.id));
        }
    };

    const toggleSelect = (id) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter((i) => i !== id));
        } else {
            setSelectedIds([...selectedIds, id]);
        }
    };

    const SortIcon = ({ column }) => {
        if (data.sort_by !== column) return <ChevronDown className="w-3 h-3 opacity-30" />;
        return data.sort_dir === 'asc' ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />;
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Produk</h1>
                    <p className="text-sm text-base-content/60 mt-1">
                        {products.total} produk terdaftar
                    </p>
                </div>
                <Link href={route('store.products.create')} className="btn btn-primary gap-2">
                    <Plus className="w-4 h-4" /> Tambah Produk
                </Link>
            </div>

            {/* Filters */}
            <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
                <div className="card-body p-4">
                    <div className="flex flex-col sm:flex-row gap-3">
                        {/* Search */}
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
                            <input
                                type="text"
                                placeholder="Cari produk atau kode barang..."
                                value={data.search}
                                onChange={(e) => handleSearch(data, setData, e.target.value)}
                                className="input input-bordered input-sm w-full pl-10"
                            />
                        </div>

                        {/* Category Filter */}
                        <select
                            value={data.category_id}
                            onChange={(e) => handleFilter(data, setData, 'category_id', e.target.value)}
                            className="select select-bordered select-sm text-base-content leading-none py-0"
                        >
                            <option value="">Semua Kategori</option>
                            {categories?.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>

                        {/* Status Filter */}
                        <select
                            value={data.status}
                            onChange={(e) => handleFilter(data, setData, 'status', e.target.value)}
                            className="select select-bordered select-sm text-base-content leading-none py-0"
                        >
                            <option value="">Semua Status</option>
                            <option value="active">Aktif</option>
                            <option value="low_stock">Stok Menipis</option>
                            <option value="inactive">Nonaktif</option>
                        </select>

                        {/* Per Page Dropdown */}
                        <select
                            value={data.per_page}
                            onChange={(e) => handleFilter(data, setData, 'per_page', e.target.value)}
                            className="select select-bordered select-sm text-base-content leading-none py-0 w-20"
                        >
                            {perPageOptions.map(opt => (
                                <option key={opt} value={opt}>{opt}</option>
                            ))}
                        </select>

                        {/* Reset Button */}
                        <button
                            onClick={() => resetFilters(data, setData)}
                            disabled={!hasFilters}
                            className={`btn btn-sm gap-1 transition-all duration-200 ${hasFilters
                                ? 'btn-ghost text-error'
                                : 'btn-ghost opacity-40 cursor-not-allowed text-base-content/50 bg-transparent'
                                }`}
                        >
                            <X className="w-4 h-4" /> Reset
                        </button>
                    </div>
                </div>
            </div>

            {/* Bulk Actions */}
            {selectedIds.length > 0 && (
                <div className="flex items-center gap-3 mb-4 p-3 bg-primary/5 border border-primary/20 rounded-xl">
                    <CheckCircle className="w-5 h-5 text-primary" />
                    <span className="text-sm font-medium">{selectedIds.length} produk dipilih</span>
                    <button onClick={handleBulkDelete} className="btn btn-error btn-sm btn-outline ml-auto">
                        <Trash2 className="w-4 h-4" /> Nonaktifkan
                    </button>
                    <button onClick={() => setSelectedIds([])} className="btn btn-ghost btn-sm">
                        Batal
                    </button>
                </div>
            )}

            {/* Table */}
            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th className="w-10">
                                    <input
                                        type="checkbox"
                                        checked={selectedIds.length === products.data.length && products.data.length > 0}
                                        onChange={toggleSelectAll}
                                        className="checkbox checkbox-sm"
                                    />
                                </th>
                                <th className="cursor-pointer" onClick={() => handleSort(data, setData, 'product_code')}>
                                    <div className="flex items-center gap-1">
                                        Kode <SortIcon column="product_code" />
                                    </div>
                                </th>
                                <th className="cursor-pointer" onClick={() => handleSort(data, setData, 'name')}>
                                    <div className="flex items-center gap-1">
                                        Nama Produk <SortIcon column="name" />
                                    </div>
                                </th>
                                <th>Kategori</th>
                                <th className="cursor-pointer text-right" onClick={() => handleSort(data, setData, 'purchase_price')}>
                                    <div className="flex items-center justify-end gap-1">
                                        Harga Beli <SortIcon column="purchase_price" />
                                    </div>
                                </th>
                                <th className="cursor-pointer text-right" onClick={() => handleSort(data, setData, 'selling_price')}>
                                    <div className="flex items-center justify-end gap-1">
                                        Harga Jual <SortIcon column="selling_price" />
                                    </div>
                                </th>
                                <th className="cursor-pointer text-center" onClick={() => handleSort(data, setData, 'stock')}>
                                    <div className="flex items-center justify-center gap-1">
                                        Stok <SortIcon column="stock" />
                                    </div>
                                </th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.data.length === 0 ? (
                                <tr>
                                    <td colSpan={8}>
                                        <div className="text-center py-16">
                                            <Package className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada produk</p>
                                            <p className="text-sm text-base-content/30 mt-1">
                                                Klik "Tambah Produk" untuk menambahkan produk pertama
                                            </p>
                                            <Link href={route('store.products.create')} className="btn btn-primary btn-sm mt-4 gap-2">
                                                <Plus className="w-4 h-4" /> Tambah Produk
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                products.data.map((product) => (
                                    <tr
                                        key={product.id}
                                        className={`hover:bg-base-200/50 transition-colors ${product.stock <= product.min_stock ? 'bg-warning/5' : ''
                                            } ${!product.is_active ? 'opacity-60' : ''}`}
                                    >
                                        <td>
                                            <input
                                                type="checkbox"
                                                checked={selectedIds.includes(product.id)}
                                                onChange={() => toggleSelect(product.id)}
                                                className="checkbox checkbox-sm"
                                            />
                                        </td>
                                        <td className="text-xs font-mono">{product.product_code}</td>
                                        <td>
                                            <div className="flex items-center gap-2">
                                                <Link
                                                    href={route('store.products.show', product.id)}
                                                    className="font-medium hover:text-primary transition-colors"
                                                >
                                                    {product.name}
                                                </Link>
                                                {product.stock <= product.min_stock && (
                                                    <span className="badge badge-warning badge-xs gap-1">
                                                        <AlertTriangle className="w-3 h-3" /> Stok Menipis
                                                    </span>
                                                )}
                                                {!product.is_active && (
                                                    <span className="badge badge-ghost badge-xs">Nonaktif</span>
                                                )}
                                            </div>
                                        </td>
                                        <td className="text-sm text-base-content/60">
                                            {product.category?.name || '-'}
                                        </td>
                                        <td className="text-sm text-right">
                                            {formatCurrency(product.purchase_price)}
                                        </td>
                                        <td className="text-sm font-semibold text-right">
                                            {formatCurrency(product.selling_price)}
                                        </td>
                                        <td className="text-center">
                                            <span className={`font-bold ${product.stock <= product.min_stock ? 'text-warning' : ''}`}>
                                                {product.stock}
                                            </span>
                                            {product.unit && (
                                                <span className="text-xs text-base-content/50 ml-1">
                                                    {product.unit.abbreviation}
                                                </span>
                                            )}
                                        </td>
                                        <td>
                                            <div className="flex justify-center gap-1">
                                                <Link
                                                    href={route('store.products.show', product.id)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Detail"
                                                >
                                                    <Eye className="w-4 h-4" />
                                                </Link>
                                                <Link
                                                    href={route('store.products.edit', product.id)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Edit"
                                                >
                                                    <Edit className="w-4 h-4" />
                                                </Link>
                                                <button
                                                    onClick={() => setBarcodeProduct(product)}
                                                    className="btn btn-ghost btn-xs btn-square"
                                                    title="Barcode"
                                                >
                                                    <Barcode className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(product)}
                                                    className="btn btn-ghost btn-xs btn-square text-error hover:bg-error/10"
                                                    title="Nonaktifkan"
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
                <Pagination links={products.links} meta={products} />
            </div>

            <ConfirmDialog
                open={showDeleteConfirm}
                onClose={() => setShowDeleteConfirm(false)}
                onConfirm={confirmDelete}
                title="Nonaktifkan Produk"
                message={`Nonaktifkan produk "${deleteName}"? Produk tidak akan muncul di POS tapi data tetap tersimpan.`}
                confirmLabel="Nonaktifkan"
                variant="warning"
            />

            <BarcodeModal
                open={!!barcodeProduct}
                onClose={() => setBarcodeProduct(null)}
                product={barcodeProduct}
            />
        </AppLayout>
    );
}

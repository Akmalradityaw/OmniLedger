import { Link, useForm, router } from '@inertiajs/react';
import {
    Package, AlertTriangle, ShoppingBag, Search, X, Calendar,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import PieChart from '@/Components/Chart/PieChart';
import { formatCurrency } from '@/Lib/utils';

export default function Stock({ low_stock_products, total_products, filters }) {
    const { data, setData } = useForm({
        date_from: filters?.date_from || '',
        date_to: filters?.date_to || '',
    });

    const handleFilter = () => {
        router.get(route('store.reports.stock'), {
            date_from: data.date_from,
            date_to: data.date_to,
        }, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const clearFilters = () => {
        setData('date_from', '');
        setData('date_to', '');
        router.get(route('store.reports.stock'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const hasFilters = data.date_from || data.date_to;
    const totalLowStock = low_stock_products?.length || 0;
    const totalAllProducts = total_products || (totalLowStock + 50); // fallback

    // Data PieChart
    const pieSeries = [totalAllProducts - totalLowStock, totalLowStock];
    const pieLabels = ['Stok Aman', 'Stok Menipis'];
    const pieColors = ['#36D399', '#FBBD23'];

    return (
        <AppLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-base-content">Laporan Stok</h1>
                <p className="text-sm text-base-content/60 mt-1">Monitoring stok menipis & nilai inventori</p>
            </div>

            {/* Filter */}
            <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
                <div className="card-body p-4">
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                        <div className="flex items-center gap-2 h-9">
                            <Calendar className="w-4 h-4 text-base-content/40 shrink-0" />
                            <input
                                type="date"
                                value={data.date_from}
                                onChange={(e) => setData('date_from', e.target.value)}
                                className="input input-bordered input-sm sm:w-40 h-9"
                            />
                            <span className="text-base-content/40 font-medium">-</span>
                            <input
                                type="date"
                                value={data.date_to}
                                onChange={(e) => setData('date_to', e.target.value)}
                                className="input input-bordered input-sm sm:w-40 h-9"
                            />
                        </div>
                        <button onClick={handleFilter} className="btn btn-primary btn-sm gap-2 h-9">
                            <Search className="w-4 h-4" /> Tampilkan
                        </button>
                        {hasFilters && (
                            <button onClick={clearFilters} className="btn btn-ghost btn-sm gap-1 h-9 text-error">
                                <X className="w-4 h-4" /> Reset
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {totalLowStock > 0 && (
                <div className="alert alert-warning mb-6">
                    <AlertTriangle className="w-5 h-5" />
                    <span>Ada <strong>{totalLowStock} produk</strong> dengan stok di bawah minimum! Segera lakukan pembelian.</span>
                </div>
            )}

            {/* Summary + Chart */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="card bg-warning/5 border border-warning/20 shadow-sm text-center p-5">
                    <AlertTriangle className="w-8 h-8 text-warning mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Stok Menipis</p>
                    <p className="text-3xl font-bold text-warning">{totalLowStock}</p>
                </div>
                <div className="card bg-info/5 border border-info/20 shadow-sm text-center p-5">
                    <Package className="w-8 h-8 text-info mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Nilai Stok (Harga Beli)</p>
                    <p className="text-xl font-bold text-info">
                        {formatCurrency(low_stock_products?.reduce((sum, p) => sum + ((p.stock || 0) * (p.purchase_price || 0)), 0) || 0)}
                    </p>
                </div>
                <div className="card bg-success/5 border border-success/20 shadow-sm text-center p-5">
                    <Package className="w-8 h-8 text-success mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Status</p>
                    <p className="text-xl font-bold text-success">
                        {totalLowStock === 0 ? 'Aman' : 'Perlu Restock'}
                    </p>
                </div>
            </div>

            {/* Chart + Table */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div>
                    <PieChart
                        title="Status Stok"
                        series={pieSeries}
                        labels={pieLabels}
                        type="donut"
                        colors={pieColors}
                        height={300}
                        formatType="number"
                    />
                </div>
                <div className="lg:col-span-2">
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <AlertTriangle className="w-5 h-5 text-warning" />
                                Produk Stok Menipis
                            </h3>
                            <div className="overflow-x-auto mt-4">
                                <table className="table table-sm">
                                    <thead>
                                        <tr className="bg-base-200/50">
                                            <th>Produk</th>
                                            <th>Kategori</th>
                                            <th className="text-center">Stok</th>
                                            <th className="text-center">Min Stok</th>
                                            <th className="text-right">Harga Beli</th>
                                            <th className="text-center">Aksi</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {low_stock_products?.length > 0 ? (
                                            low_stock_products.map((product) => (
                                                <tr key={product.id} className="hover:bg-base-200/50 bg-warning/5">
                                                    <td>
                                                        <Link href={route('store.products.show', product.id)} className="font-medium hover:text-primary">
                                                            {product.name}
                                                        </Link>
                                                    </td>
                                                    <td className="text-sm">{product.category?.name || '-'}</td>
                                                    <td className="text-center font-bold text-warning">{product.stock}</td>
                                                    <td className="text-center text-sm">{product.min_stock}</td>
                                                    <td className="text-right text-sm">{formatCurrency(product.purchase_price)}</td>
                                                    <td className="text-center">
                                                        <Link href={route('store.purchases.create')} className="btn btn-primary btn-xs gap-1">
                                                            <ShoppingBag className="w-3 h-3" /> Beli
                                                        </Link>
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={6}>
                                                    <div className="text-center py-12 text-base-content/50">
                                                        <Package className="w-12 h-12 mx-auto mb-3 opacity-30" />
                                                        <p>Semua stok aman</p>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

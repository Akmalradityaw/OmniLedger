import { Link, useForm, router } from '@inertiajs/react';
import { Truck, TrendingUp, Search, X, Calendar } from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import BarChart from '@/Components/Chart/BarChart';
import { formatCurrency } from '@/Lib/utils';

export default function Suppliers({ supplier_purchases, filters }) {
    const { data, setData } = useForm({
        date_from: filters?.date_from || '',
        date_to: filters?.date_to || '',
    });

    const handleFilter = () => {
        router.get(route('store.reports.suppliers'), {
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
        router.get(route('store.reports.suppliers'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const hasFilters = data.date_from || data.date_to;
    const totalPurchases = supplier_purchases?.reduce((sum, s) => sum + (parseFloat(s.purchases_sum_total_price) || 0), 0) || 0;

    const chartSeries = [{
        name: 'Total Pembelian',
        data: supplier_purchases?.map(s => parseFloat(s.purchases_sum_total_price) || 0) || [],
    }];
    const chartCategories = supplier_purchases?.map(s => s.name) || [];

    return (
        <AppLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-base-content">Laporan Supplier</h1>
                <p className="text-sm text-base-content/60 mt-1">Analisis pembelian per supplier</p>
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

            {/* Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="card bg-info/5 border border-info/20 shadow-sm text-center p-5">
                    <Truck className="w-8 h-8 text-info mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Total Supplier</p>
                    <p className="text-2xl font-bold text-info">{supplier_purchases?.length || 0}</p>
                </div>
                <div className="card bg-error/5 border border-error/20 shadow-sm text-center p-5">
                    <TrendingUp className="w-8 h-8 text-error mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Total Pembelian</p>
                    <p className="text-2xl font-bold text-error">{formatCurrency(totalPurchases)}</p>
                </div>
            </div>

            {/* Chart + List */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2">
                    <BarChart
                        title="Pembelian per Supplier"
                        series={chartSeries}
                        categories={chartCategories}
                        horizontal={true}
                        colors={['#3B82F6']}
                        height={350}
                        formatType="currency"
                    />
                </div>
                <div>
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <Truck className="w-5 h-5 text-primary" />
                                Detail
                            </h3>
                            <div className="space-y-3 mt-4">
                                {supplier_purchases?.length > 0 ? (
                                    supplier_purchases.map((supplier, i) => {
                                        const percentage = totalPurchases > 0
                                            ? Math.round((parseFloat(supplier.purchases_sum_total_price || 0) / totalPurchases) * 100)
                                            : 0;
                                        return (
                                            <div key={supplier.id} className="p-3 bg-base-200 rounded-lg">
                                                <div className="flex items-center justify-between mb-2">
                                                    <Link href={route('store.suppliers.show', supplier.id)} className="font-medium text-sm hover:text-primary">
                                                        {supplier.name}
                                                    </Link>
                                                    <span className="font-bold text-error text-sm">
                                                        {formatCurrency(supplier.purchases_sum_total_price || 0)}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <progress className="progress progress-info w-full" value={percentage} max="100"></progress>
                                                    <span className="text-xs font-medium">{percentage}%</span>
                                                </div>
                                                <p className="text-xs text-base-content/50 mt-1">{supplier.purchases_count || 0} transaksi</p>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="text-center py-8 text-base-content/50">
                                        <Truck className="w-10 h-10 mx-auto mb-2 opacity-30" />
                                        <p className="text-sm">Belum ada data</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

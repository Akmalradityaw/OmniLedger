import { Link, useForm, router } from '@inertiajs/react';
import { Package, TrendingUp, Search, X, Calendar } from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import BarChart from '@/Components/Chart/BarChart';
import { formatCurrency } from '@/Lib/utils';

export default function Products({ top_selling, filters }) {
    const { data, setData } = useForm({
        date_from: filters?.date_from || '',
        date_to: filters?.date_to || '',
    });

    const handleFilter = () => {
        router.get(route('store.reports.products'), {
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
        router.get(route('store.reports.products'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const hasFilters = data.date_from || data.date_to;
    const totalRevenue = top_selling?.reduce((sum, p) => sum + (parseFloat(p.total_revenue) || 0), 0) || 0;
    const totalQty = top_selling?.reduce((sum, p) => sum + (parseInt(p.total_qty) || 0), 0) || 0;

    const chartSeries = [{
        name: 'Revenue',
        data: top_selling?.slice(0, 10).map(p => parseFloat(p.total_revenue) || 0) || [],
    }];
    const chartCategories = top_selling?.slice(0, 10).map(p => p.product?.name || 'N/A') || [];

    return (
        <AppLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-base-content">Laporan Produk</h1>
                <p className="text-sm text-base-content/60 mt-1">Analisis performa produk</p>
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
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="card bg-primary/5 border border-primary/20 shadow-sm text-center p-5">
                    <Package className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Total Produk Terjual</p>
                    <p className="text-2xl font-bold text-primary">{totalQty}</p>
                </div>
                <div className="card bg-success/5 border border-success/20 shadow-sm text-center p-5">
                    <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Total Revenue</p>
                    <p className="text-2xl font-bold text-success">{formatCurrency(totalRevenue)}</p>
                </div>
                <div className="card bg-info/5 border border-info/20 shadow-sm text-center p-5">
                    <Package className="w-8 h-8 text-info mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Produk Aktif</p>
                    <p className="text-2xl font-bold text-info">{top_selling?.length || 0}</p>
                </div>
            </div>

            {/* Chart + List */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2">
                    <BarChart
                        title="Top 10 Produk Terlaris"
                        series={chartSeries}
                        categories={chartCategories}
                        horizontal={true}
                        colors={['#F59E0B']}
                        height={400}
                        formatType="currency"
                    />
                </div>
                <div>
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-primary" />
                                Ranking
                            </h3>
                            <div className="space-y-3 mt-4">
                                {top_selling?.length > 0 ? (
                                    top_selling.slice(0, 10).map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-2 bg-base-200 rounded-lg">
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${i === 0 ? 'bg-yellow-400 text-white' :
                                                i === 1 ? 'bg-gray-300 text-white' :
                                                    i === 2 ? 'bg-amber-600 text-white' :
                                                        'bg-base-300 text-base-content'
                                                }`}>
                                                {i + 1}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <Link href={route('store.products.show', item.product?.id)} className="text-sm font-medium hover:text-primary truncate block">
                                                    {item.product?.name || 'N/A'}
                                                </Link>
                                                <p className="text-xs text-base-content/50">{item.total_qty} terjual</p>
                                            </div>
                                            <p className="text-sm font-semibold text-success">{formatCurrency(item.total_revenue)}</p>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-8 text-base-content/50">
                                        <Package className="w-10 h-10 mx-auto mb-2 opacity-30" />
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

import { useForm, router } from '@inertiajs/react';
import { Users as UsersIcon, TrendingUp, Receipt, Search, X, Calendar } from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import BarChart from '@/Components/Chart/BarChart';
import { formatCurrency } from '@/Lib/utils';

export default function Users({ user_performance, filters }) {
    const { data, setData } = useForm({
        date_from: filters?.date_from || '',
        date_to: filters?.date_to || '',
    });

    const handleFilter = () => {
        router.get(route('store.reports.users'), {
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
        router.get(route('store.reports.users'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const hasFilters = data.date_from || data.date_to;
    const totalSales = user_performance?.reduce((sum, u) => sum + (parseFloat(u.sales_sum_grand_total) || 0), 0) || 0;
    const totalTransactions = user_performance?.reduce((sum, u) => sum + (u.sales_count || 0), 0) || 0;

    const chartSeries = [{
        name: 'Total Penjualan',
        data: user_performance?.map(u => parseFloat(u.sales_sum_grand_total) || 0) || [],
    }];
    const chartCategories = user_performance?.map(u => u.name) || [];

    return (
        <AppLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-base-content">Laporan Karyawan</h1>
                <p className="text-sm text-base-content/60 mt-1">Performa penjualan per karyawan</p>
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
                    <UsersIcon className="w-8 h-8 text-primary mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Total Karyawan</p>
                    <p className="text-2xl font-bold text-primary">{user_performance?.length || 0}</p>
                </div>
                <div className="card bg-success/5 border border-success/20 shadow-sm text-center p-5">
                    <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Total Penjualan</p>
                    <p className="text-2xl font-bold text-success">{formatCurrency(totalSales)}</p>
                </div>
                <div className="card bg-info/5 border border-info/20 shadow-sm text-center p-5">
                    <Receipt className="w-8 h-8 text-info mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Total Transaksi</p>
                    <p className="text-2xl font-bold text-info">{totalTransactions}</p>
                </div>
            </div>

            {/* Chart + List */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                <div className="lg:col-span-2">
                    <BarChart
                        title="Penjualan per Karyawan"
                        series={chartSeries}
                        categories={chartCategories}
                        horizontal={true}
                        colors={['#F59E0B']}
                        height={350}
                        formatType="currency"
                    />
                </div>
                <div>
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <UsersIcon className="w-5 h-5 text-primary" />
                                Detail
                            </h3>
                            <div className="space-y-4 mt-4">
                                {user_performance?.length > 0 ? (
                                    user_performance.map((user, i) => {
                                        const avgTransaction = user.sales_count > 0
                                            ? parseFloat(user.sales_sum_grand_total || 0) / user.sales_count
                                            : 0;
                                        const percentage = totalSales > 0
                                            ? Math.round((parseFloat(user.sales_sum_grand_total || 0) / totalSales) * 100)
                                            : 0;
                                        return (
                                            <div key={user.id} className="p-3 bg-base-200 rounded-lg">
                                                <div className="flex items-center gap-3 mb-2">
                                                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                                                        {user.name?.charAt(0) || '?'}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-medium text-sm">{user.name}</p>
                                                        <p className="text-xs text-base-content/50">
                                                            {user.sales_count || 0} transaksi | Avg: {formatCurrency(avgTransaction)}
                                                        </p>
                                                    </div>
                                                    <span className="text-sm font-bold text-success">{percentage}%</span>
                                                </div>
                                                <progress className="progress progress-success w-full" value={percentage} max="100"></progress>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="text-center py-8 text-base-content/50">
                                        <UsersIcon className="w-10 h-10 mx-auto mb-2 opacity-30" />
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

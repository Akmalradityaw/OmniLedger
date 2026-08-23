import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import {
    Search, X, Calendar, TrendingUp, Receipt, Package,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import BarChart from '@/Components/Chart/BarChart';
import { formatCurrency } from '@/Lib/utils';

export default function Sales({ sales_per_day, top_products, filters }) {
    const { data, setData } = useForm({
        date_from: filters.startDate || '',
        date_to: filters.endDate || '',
    });

    const handleFilter = () => {
        router.get(route('store.reports.sales'), {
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
        router.get(route('store.reports.sales'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const hasFilters = data.date_from || data.date_to;
    const totalSales = sales_per_day?.reduce((sum, d) => sum + (parseFloat(d.total_sales) || 0), 0) || 0;
    const totalTransactions = sales_per_day?.reduce((sum, d) => sum + d.total_transactions, 0) || 0;

    // Data chart
    const chartSeries = [{
        name: 'Penjualan',
        data: sales_per_day?.map(d => parseFloat(d.total_sales) || 0) || [],
    }];
    const chartCategories = sales_per_day?.map(d => d.date) || [];

    return (
        <AppLayout>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-base-content">Laporan Penjualan</h1>
                <p className="text-sm text-base-content/60 mt-1">Analisis penjualan per periode</p>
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
                <div className="card bg-success/5 border border-success/20 shadow-sm">
                    <div className="card-body text-center p-5">
                        <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
                        <p className="text-sm text-base-content/60">Total Penjualan</p>
                        <p className="text-2xl font-bold text-success">{formatCurrency(totalSales)}</p>
                    </div>
                </div>
                <div className="card bg-info/5 border border-info/20 shadow-sm">
                    <div className="card-body text-center p-5">
                        <Receipt className="w-8 h-8 text-info mx-auto mb-2" />
                        <p className="text-sm text-base-content/60">Total Transaksi</p>
                        <p className="text-2xl font-bold text-info">{totalTransactions}</p>
                    </div>
                </div>
                <div className="card bg-primary/5 border border-primary/20 shadow-sm">
                    <div className="card-body text-center p-5">
                        <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
                        <p className="text-sm text-base-content/60">Rata-rata / Transaksi</p>
                        <p className="text-2xl font-bold text-primary">
                            {totalTransactions > 0 ? formatCurrency(totalSales / totalTransactions) : formatCurrency(0)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Chart + Table */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <BarChart
                        title="Penjualan Per Hari"
                        series={chartSeries}
                        categories={chartCategories}
                        colors={['#F59E0B']}
                        height={350}
                        formatType="currency"
                    />
                </div>

                <div>
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <Package className="w-5 h-5 text-primary" />
                                Produk Terlaris
                            </h3>
                            <div className="space-y-3 mt-4">
                                {top_products?.length > 0 ? (
                                    top_products.map((item, i) => (
                                        <div key={i} className="flex items-center gap-3 p-2 bg-base-200 rounded-lg">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                                                {i + 1}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium truncate">{item.product?.name || 'N/A'}</p>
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

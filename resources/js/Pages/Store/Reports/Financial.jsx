import { useState } from 'react';
import { useForm, router } from '@inertiajs/react';
import {
    Search, X, Calendar, TrendingUp, DollarSign, Receipt,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import BarChart from '@/Components/Chart/BarChart';
import { formatCurrency } from '@/Lib/utils';

export default function Financial({ profit_loss, filters }) {
    const { data, setData } = useForm({
        date_from: filters.startDate || '',
        date_to: filters.endDate || '',
    });

    const handleFilter = () => {
        router.get(route('store.reports.financial'), {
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
        router.get(route('store.reports.financial'), {}, {
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    };

    const hasFilters = data.date_from || data.date_to;
    const marginColor = (profit_loss?.net_profit || 0) >= 0 ? 'text-success' : 'text-error';

    // Chart data
    const chartSeries = [{
        name: 'Jumlah',
        data: [
            parseFloat(profit_loss?.total_sales) || 0,
            parseFloat(profit_loss?.hpp) || 0,
            parseFloat(profit_loss?.gross_profit) || 0,
            parseFloat(profit_loss?.total_expenses) || 0,
            parseFloat(profit_loss?.net_profit) || 0,
        ],
    }];
    const chartCategories = ['Pendapatan', 'HPP', 'Laba Kotor', 'Beban', 'Laba Bersih'];
    const chartColors = ['#3ABFF8', '#FBBD23', '#36D399', '#F87272', '#F59E0B'];

    return (
        <AppLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-base-content">Laporan Keuangan</h1>
                <p className="text-sm text-base-content/60 mt-1">Laba Rugi & Analisis Keuangan</p>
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

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                <div className="card bg-info/5 border border-info/20 shadow-sm text-center p-5">
                    <DollarSign className="w-8 h-8 text-info mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Pendapatan</p>
                    <p className="text-2xl font-bold text-info">{formatCurrency(profit_loss?.total_sales || 0)}</p>
                </div>
                <div className="card bg-warning/5 border border-warning/20 shadow-sm text-center p-5">
                    <Receipt className="w-8 h-8 text-warning mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">HPP</p>
                    <p className="text-2xl font-bold text-warning">{formatCurrency(profit_loss?.hpp || 0)}</p>
                </div>
                <div className="card bg-success/5 border border-success/20 shadow-sm text-center p-5">
                    <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
                    <p className="text-sm text-base-content/60">Laba Kotor</p>
                    <p className="text-2xl font-bold text-success">{formatCurrency(profit_loss?.gross_profit || 0)}</p>
                </div>
                <div className={`card shadow-sm border text-center p-5 ${(profit_loss?.net_profit || 0) >= 0 ? 'bg-success/5 border-success/20' : 'bg-error/5 border-error/20'}`}>
                    <TrendingUp className={`w-8 h-8 mx-auto mb-2 ${marginColor}`} />
                    <p className="text-sm text-base-content/60">Laba Bersih</p>
                    <p className={`text-2xl font-bold ${marginColor}`}>{formatCurrency(profit_loss?.net_profit || 0)}</p>
                </div>
            </div>

            {/* Chart */}
            <div className="mb-6">
                <BarChart
                    title="Ringkasan Laba Rugi"
                    series={chartSeries}
                    categories={chartCategories}
                    colors={chartColors}
                    height={350}
                    formatType="currency"
                />
            </div>

            {/* Detail */}
            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="card-body">
                    <h3 className="card-title text-base flex items-center gap-2">
                        <Receipt className="w-5 h-5 text-primary" />
                        Detail Laba Rugi
                    </h3>
                    <div className="space-y-3 max-w-md mt-4">
                        <div className="flex justify-between py-2">
                            <span className="text-base-content/60">Pendapatan Kotor</span>
                            <span className="font-semibold">{formatCurrency(profit_loss?.total_sales || 0)}</span>
                        </div>
                        <div className="flex justify-between py-2 border-t border-dashed">
                            <span className="text-base-content/60">Harga Pokok Penjualan (HPP)</span>
                            <span className="font-semibold text-warning">-{formatCurrency(profit_loss?.hpp || 0)}</span>
                        </div>
                        <div className="flex justify-between py-2 border-t font-bold">
                            <span>Laba Kotor</span>
                            <span className="text-success">{formatCurrency(profit_loss?.gross_profit || 0)}</span>
                        </div>
                        <div className="flex justify-between py-2 border-t border-dashed">
                            <span className="text-base-content/60">Beban Operasional</span>
                            <span className="font-semibold text-error">-{formatCurrency(profit_loss?.total_expenses || 0)}</span>
                        </div>
                        <div className="flex justify-between py-3 border-t-2 text-lg font-bold">
                            <span>Laba Bersih</span>
                            <span className={marginColor}>{formatCurrency(profit_loss?.net_profit || 0)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}

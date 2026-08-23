import { useForm } from '@inertiajs/react';
import {
    X, Calendar, TrendingUp, TrendingDown, Wallet,
    ShoppingBag, Receipt, Banknote, ArrowDownRight,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import AreaChart from '@/Components/Chart/AreaChart';
import Badge from '@/Components/UI/Badge';
import useFilter from '@/Hooks/useFilter';
import { formatCurrency, formatDateTime } from '@/Lib/utils';

const defaultFilters = {
    type: '',
    date_from: '',
    date_to: '',
};

export default function Index({ cash_flows, summary, current_balance, chart_data, filters }) {
    const { data, setData } = useForm({
        type: filters.type || '',
        date_from: filters.date_from || '',
        date_to: filters.date_to || '',
    });

    const { resetFilters, handleFilter } = useFilter({
        routeName: 'store.cash-flow.index',
        defaultValues: defaultFilters,
    });

    const hasFilters = data.type || data.date_from || data.date_to;

    const referenceLabels = {
        purchase: { label: 'Pembelian', icon: ShoppingBag },
        sale: { label: 'Penjualan', icon: Receipt },
        expense: { label: 'Pengeluaran', icon: Banknote },
        income: { label: 'Pemasukan', icon: ArrowDownRight },
    };

    // Data untuk AreaChart
    const chartSeries = [
        {
            name: 'Pemasukan',
            data: chart_data?.map(d => d.in) || [],
        },
        {
            name: 'Pengeluaran',
            data: chart_data?.map(d => d.out) || [],
        },
    ];
    const chartCategories = chart_data?.map(d => d.label) || [];

    return (
        <AppLayout>
            {/* Header */}
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-base-content">Arus Kas</h1>
                <p className="text-sm text-base-content/60 mt-1">Pantau uang masuk dan keluar</p>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
                <div className="card bg-success/5 border border-success/20 shadow-sm">
                    <div className="card-body text-center p-5">
                        <TrendingUp className="w-8 h-8 text-success mx-auto mb-2" />
                        <p className="text-sm text-base-content/60">Total Masuk</p>
                        <p className="text-2xl font-bold text-success">{formatCurrency(summary.total_in)}</p>
                    </div>
                </div>
                <div className="card bg-error/5 border border-error/20 shadow-sm">
                    <div className="card-body text-center p-5">
                        <TrendingDown className="w-8 h-8 text-error mx-auto mb-2" />
                        <p className="text-sm text-base-content/60">Total Keluar</p>
                        <p className="text-2xl font-bold text-error">{formatCurrency(summary.total_out)}</p>
                    </div>
                </div>
                <div className={`card shadow-sm border ${current_balance >= 0 ? 'bg-info/5 border-info/20' : 'bg-error/5 border-error/20'}`}>
                    <div className="card-body text-center p-5">
                        <Wallet className={`w-8 h-8 mx-auto mb-2 ${current_balance >= 0 ? 'text-info' : 'text-error'}`} />
                        <p className="text-sm text-base-content/60">Saldo Saat Ini</p>
                        <p className={`text-2xl font-bold ${current_balance >= 0 ? 'text-info' : 'text-error'}`}>
                            {formatCurrency(current_balance)}
                        </p>
                    </div>
                </div>
            </div>

            {/* Chart */}
            <div className="mb-6">
                // Di bagian AreaChart:
                <AreaChart
                    title="Tren Arus Kas"
                    series={chartSeries}
                    categories={chartCategories}
                    colors={['#36D399', '#F87272']}  // Hijau untuk pemasukan, Merah untuk pengeluaran
                    height={350}
                    formatType="currency"
                    yaxisLabel="Jumlah (Rp)"
                />
            </div>

            {/* Filters */}
            <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
                <div className="card-body p-4">
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                        <select
                            value={data.type}
                            onChange={(e) => handleFilter(data, setData, 'type', e.target.value)}
                            className="select select-bordered select-sm text-base-content sm:w-40 h-9 py-0 leading-none content-center"
                        >
                            <option value="">Semua Tipe</option>
                            <option value="in">💰 Masuk</option>
                            <option value="out">💸 Keluar</option>
                        </select>

                        <div className="flex items-center gap-2 h-9">
                            <Calendar className="w-4 h-4 text-base-content/40 shrink-0" />
                            <input
                                type="date"
                                value={data.date_from}
                                onChange={(e) => handleFilter(data, setData, 'date_from', e.target.value)}
                                className="input input-bordered input-sm sm:w-36 h-9"
                            />
                            <span className="text-base-content/40 font-medium">-</span>
                            <input
                                type="date"
                                value={data.date_to}
                                onChange={(e) => handleFilter(data, setData, 'date_to', e.target.value)}
                                className="input input-bordered input-sm sm:w-36 h-9"
                            />
                        </div>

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
                    <table className="table table-sm">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th>Tanggal</th>
                                <th>Tipe</th>
                                <th className="text-right">Jumlah</th>
                                <th>Deskripsi</th>
                                <th>Ref</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cash_flows.data.length === 0 ? (
                                <tr>
                                    <td colSpan={5}>
                                        <div className="text-center py-16">
                                            <Wallet className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada data arus kas</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                cash_flows.data.map((cf) => {
                                    const RefIcon = cf.reference_type ? referenceLabels[cf.reference_type]?.icon : null;
                                    return (
                                        <tr key={cf.id} className="hover:bg-base-200/50 transition-colors">
                                            <td className="text-xs whitespace-nowrap">
                                                {formatDateTime(cf.created_at)}
                                            </td>
                                            <td>
                                                <Badge variant={cf.type === 'in' ? 'success' : 'error'} size="sm">
                                                    {cf.type === 'in' ? 'Masuk' : 'Keluar'}
                                                </Badge>
                                            </td>
                                            <td className={`text-sm font-semibold text-right ${cf.type === 'in' ? 'text-success' : 'text-error'}`}>
                                                {cf.type === 'in' ? '+' : '-'}{formatCurrency(cf.amount)}
                                            </td>
                                            <td className="text-sm max-w-xs truncate">
                                                {cf.description || '-'}
                                            </td>
                                            <td className="text-xs">
                                                {cf.reference_type && (
                                                    <span className="flex items-center gap-1 text-base-content/50">
                                                        {RefIcon && <RefIcon className="w-3 h-3" />}
                                                        {referenceLabels[cf.reference_type]?.label}
                                                    </span>
                                                )}
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-4">
                <Pagination links={cash_flows.links} meta={cash_flows} />
            </div>
        </AppLayout>
    );
}

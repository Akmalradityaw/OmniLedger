import { Link } from '@inertiajs/react';
import {
    ShoppingCart, Package, TrendingUp, AlertTriangle,
    Banknote, Receipt, ArrowUpRight, Plus,
    Truck, Settings,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import BarChart from '@/Components/Chart/BarChart';
import PieChart from '@/Components/Chart/PieChart';
import { formatCurrency } from '@/Lib/utils';

export default function Dashboard({ summary }) {
    const statCards = [
        {
            label: 'Penjualan Hari Ini',
            value: formatCurrency(summary.today_sales),
            icon: Receipt,
            color: 'bg-success/10 text-success',
            link: route('store.sales.index'),
        },
        {
            label: 'Transaksi Hari Ini',
            value: summary.today_transactions,
            icon: ShoppingCart,
            color: 'bg-primary/10 text-primary',
            link: route('store.pos.index'),
        },
        {
            label: 'Penjualan Bulan Ini',
            value: formatCurrency(summary.month_sales),
            icon: TrendingUp,
            color: 'bg-info/10 text-info',
            link: route('store.reports.sales'),
        },
        {
            label: 'Total Produk',
            value: summary.total_products,
            icon: Package,
            color: 'bg-secondary/10 text-secondary',
            link: route('store.products.index'),
        },
        {
            label: 'Stok Menipis',
            value: summary.low_stock_count,
            icon: AlertTriangle,
            color: summary.low_stock_count > 0 ? 'bg-warning/10 text-warning' : 'bg-success/10 text-success',
            link: route('store.reports.stock'),
        },
        {
            label: 'Saldo Kas',
            value: formatCurrency(summary.cash_balance),
            icon: Banknote,
            color: summary.cash_balance >= 0 ? 'bg-success/10 text-success' : 'bg-error/10 text-error',
            link: route('store.cash-flow.index'),
        },
    ];

    // Data dummy untuk chart (nanti diganti data real)
    const salesSeries = [{
        name: 'Penjualan',
        data: [120000, 190000, 150000, 250000, 220000, 300000, 180000],
    }];
    const salesCategories = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

    const stockSeries = [summary.total_products - summary.low_stock_count, summary.low_stock_count];
    const stockLabels = ['Stok Aman', 'Stok Menipis'];

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Dashboard</h1>
                    <p className="text-sm text-base-content/60 mt-1">Ringkasan bisnis Anda hari ini</p>
                </div>
                <div className="flex gap-2">
                    <Link href={route('store.pos.index')} className="btn btn-primary gap-2">
                        <ShoppingCart className="w-4 h-4" /> POS / Kasir
                    </Link>
                    <Link href={route('store.purchases.create')} className="btn btn-outline gap-2">
                        <Plus className="w-4 h-4" /> Pembelian
                    </Link>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {statCards.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <Link key={i} href={stat.link}>
                            <div className="card bg-base-100 shadow-sm border border-base-300 hover:shadow-md transition-shadow cursor-pointer h-full">
                                <div className="card-body p-5">
                                    <div className="flex items-start justify-between">
                                        <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <ArrowUpRight className="w-4 h-4 text-base-content/30" />
                                    </div>
                                    <div className="mt-4">
                                        <p className="text-sm text-base-content/60">{stat.label}</p>
                                        <p className="text-2xl font-bold text-base-content mt-1">{stat.value}</p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    );
                })}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <BarChart
                    title="Penjualan 7 Hari Terakhir"
                    series={salesSeries}
                    categories={salesCategories}
                    colors={['#36D399']}
                    height={300}
                    formatType="currency"
                />

                <PieChart
                    title="Status Stok Produk"
                    series={stockSeries}
                    labels={stockLabels}
                    type="donut"
                    colors={['#36D399', '#FBBD23']}
                    height={300}
                    formatType="number"
                />
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Produk', icon: Package, route: 'store.products.index', color: 'bg-primary/10 text-primary' },
                    { label: 'Supplier', icon: Truck, route: 'store.suppliers.index', color: 'bg-info/10 text-info' },
                    { label: 'Laporan', icon: TrendingUp, route: 'store.reports.sales', color: 'bg-success/10 text-success' },
                    { label: 'Pengaturan', icon: Settings, route: 'store.settings.index', color: 'bg-secondary/10 text-secondary' },
                ].map((link, i) => {
                    const Icon = link.icon;
                    return (
                        <Link key={i} href={route(link.route)} className="card bg-base-100 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
                            <div className="card-body p-4 text-center">
                                <div className={`w-10 h-10 rounded-lg ${link.color} flex items-center justify-center mx-auto mb-2`}>
                                    <Icon className="w-5 h-5" />
                                </div>
                                <p className="text-sm font-medium">{link.label}</p>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </AppLayout>
    );
}

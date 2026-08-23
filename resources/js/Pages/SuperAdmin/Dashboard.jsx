import { Link } from '@inertiajs/react';
import {
    Store, Users, TrendingUp, AlertTriangle,
    CheckCircle, XCircle, ArrowUpRight, Building2, Clock, CalendarClock,
} from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import { formatCurrency, formatDate } from '@/Lib/utils';
import BarChart from '@/Components/Chart/BarChart';
import PieChart from '@/Components/Chart/PieChart';

export default function Dashboard({ stats, expiring_subscriptions, recent_stores }) {
    const statCards = [
        { label: 'Total Toko', value: stats.total_stores, icon: Store, color: 'bg-primary/10 text-primary' },
        { label: 'Toko Aktif', value: stats.active_stores, icon: CheckCircle, color: 'bg-success/10 text-success' },
        { label: 'Ditangguhkan', value: stats.suspended_stores, icon: AlertTriangle, color: 'bg-warning/10 text-warning' },
        { label: 'Kadaluarsa', value: stats.expired_stores, icon: XCircle, color: 'bg-error/10 text-error' },
        { label: 'Total User', value: stats.total_users, icon: Users, color: 'bg-info/10 text-info' },
        { label: 'Pendapatan Bulan Ini', value: formatCurrency(stats.monthly_revenue), icon: TrendingUp, color: 'bg-secondary/10 text-secondary' },
    ];

    // Data untuk Pie Chart (distribusi toko)
    const pieSeries = [stats.active_stores, stats.suspended_stores, stats.expired_stores];
    const pieLabels = ['Aktif', 'Ditangguhkan', 'Kadaluarsa'];
    const pieColors = ['#36D399', '#FBBD23', '#F87272'];

    // Data untuk Bar Chart (paket toko)
    const barSeries = [{
        name: 'Jumlah Toko',
        data: [
            stats.basic_stores || 0,
            stats.premium_stores || 0,
            stats.enterprise_stores || 0,
        ],
    }];
    const barCategories = ['Basic', 'Premium', 'Enterprise'];

    return (
        <AdminLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-base-content">Dashboard</h1>
                <p className="text-sm text-base-content/60 mt-1">Ringkasan semua toko penyewa</p>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                {statCards.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                        <div key={i} className="card bg-base-100 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
                            <div className="card-body p-5">
                                <div className="flex items-start justify-between">
                                    <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center`}>
                                        <Icon className="w-5 h-5" />
                                    </div>
                                </div>
                                <div className="mt-4">
                                    <p className="text-sm text-base-content/60">{stat.label}</p>
                                    <p className="text-2xl font-bold text-base-content mt-1">{stat.value}</p>
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <PieChart
                    title="Distribusi Status Toko"
                    series={pieSeries}
                    labels={pieLabels}
                    type="donut"
                    colors={pieColors}
                    height={300}
                    formatType="number"
                />

                <BarChart
                    title="Jumlah Toko per Paket"
                    series={barSeries}
                    categories={barCategories}
                    colors={['#F59E0B', '#3B82F6', '#10B981']}
                    height={300}
                    formatType="number"
                />
            </div>

            {/* Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Expiring Subscriptions */}
                <div className="card bg-base-100 shadow-sm border border-base-300">
                    <div className="card-body">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <CalendarClock className="w-5 h-5 text-warning" />
                                Langganan Hampir Berakhir
                            </h3>
                            <Link href={route('admin.subscriptions.index')} className="text-sm text-primary hover:underline flex items-center gap-1">
                                Lihat Semua <ArrowUpRight className="w-3 h-3" />
                            </Link>
                        </div>
                        {expiring_subscriptions?.length > 0 ? (
                            <div className="space-y-3">
                                {expiring_subscriptions.map((sub) => (
                                    <div key={sub.id} className="flex items-center justify-between p-3 bg-warning/5 rounded-lg border border-warning/20">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-warning/10 flex items-center justify-center">
                                                <Store className="w-4 h-4 text-warning" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-sm">{sub.store?.name || 'N/A'}</p>
                                                <p className="text-xs text-base-content/50 capitalize">{sub.plan}</p>
                                            </div>
                                        </div>
                                        <span className="text-xs font-medium text-error bg-error/10 px-2 py-1 rounded-full">
                                            Exp: {formatDate(sub.end_date)}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <CheckCircle className="w-12 h-12 text-base-content/20 mx-auto mb-3" />
                                <p className="text-base-content/50">Semua langganan aman</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Recent Stores */}
                <div className="card bg-base-100 shadow-sm border border-base-300">
                    <div className="card-body">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <Clock className="w-5 h-5 text-info" />
                                Toko Terbaru
                            </h3>
                            <Link href={route('admin.stores.index')} className="text-sm text-primary hover:underline flex items-center gap-1">
                                Lihat Semua <ArrowUpRight className="w-3 h-3" />
                            </Link>
                        </div>
                        {recent_stores?.length > 0 ? (
                            <div className="space-y-2">
                                {recent_stores.map((store) => (
                                    <Link
                                        key={store.id}
                                        href={route('admin.stores.show', store.id)}
                                        className="flex items-center justify-between p-3 hover:bg-base-200 rounded-lg transition-colors"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-lg bg-base-200 flex items-center justify-center">
                                                <Building2 className="w-4 h-4 text-base-content/50" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-sm">{store.name}</p>
                                                <p className="text-xs text-base-content/40">{formatDate(store.created_at)}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="badge badge-sm badge-ghost capitalize">{store.subscription_plan}</span>
                                            {store.status === 'active' && <span className="badge badge-success badge-xs"></span>}
                                            {store.status === 'suspended' && <span className="badge badge-warning badge-xs"></span>}
                                            {store.status === 'expired' && <span className="badge badge-error badge-xs"></span>}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <Store className="w-12 h-12 text-base-content/20 mx-auto mb-3" />
                                <p className="text-base-content/50">Belum ada toko terdaftar</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}

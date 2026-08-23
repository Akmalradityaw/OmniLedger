import { useForm, router } from '@inertiajs/react';
import {
    X, Calendar, Filter, Eye, Clock, Monitor,
    LogIn, LogOut, Plus, Edit, Trash2, Download, Printer,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import Badge from '@/Components/UI/Badge';
import { formatDateTime } from '@/Lib/utils';

const actionConfig = {
    create: { icon: Plus, variant: 'success', label: 'Create' },
    update: { icon: Edit, variant: 'info', label: 'Update' },
    delete: { icon: Trash2, variant: 'error', label: 'Delete' },
    export: { icon: Download, variant: 'secondary', label: 'Export' },
    print: { icon: Printer, variant: 'neutral', label: 'Print' },
    login: { icon: LogIn, variant: 'success', label: 'Login' },
    logout: { icon: LogOut, variant: 'ghost', label: 'Logout' },
    view: { icon: Eye, variant: 'primary', label: 'View' },
};

const moduleConfig = {
    products: { variant: 'primary', label: 'Produk' },
    sales: { variant: 'success', label: 'Penjualan' },
    purchases: { variant: 'info', label: 'Pembelian' },
    users: { variant: 'secondary', label: 'User' },
    roles: { variant: 'accent', label: 'Role' },
    expenses: { variant: 'error', label: 'Pengeluaran' },
    settings: { variant: 'warning', label: 'Pengaturan' },
    backups: { variant: 'neutral', label: 'Backup' },
    auth: { variant: 'ghost', label: 'Auth' },
    categories: { variant: 'primary', label: 'Kategori' },
    units: { variant: 'info', label: 'Satuan' },
    suppliers: { variant: 'secondary', label: 'Supplier' },
    reports: { variant: 'accent', label: 'Laporan' },
    activity_logs: { variant: 'neutral', label: 'Log' },
};

export default function Index({ logs, filters }) {
    const { data, setData } = useForm({
        action: filters.action || '',
        module: filters.module || '',
        date_from: filters.date_from || '',
        date_to: filters.date_to || '',
    });

    const handleFilter = (key, value) => {
        setData(key, value);
        router.get(route('store.activity-logs.index'), { ...data, [key]: value }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const clearFilters = () => {
        setData({ action: '', module: '', date_from: '', date_to: '' });
        router.get(route('store.activity-logs.index'), {}, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    const hasFilters = data.action || data.module || data.date_from || data.date_to;

    return (
        <AppLayout>
            <div className="mb-6">
                <h1 className="text-2xl font-bold text-base-content">Log Aktivitas</h1>
                <p className="text-sm text-base-content/60 mt-1">Riwayat semua aktivitas di toko Anda</p>
            </div>

            {/* Filters */}
            <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
                <div className="card-body p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <Filter className="w-4 h-4 text-base-content/50" />
                        <span className="text-sm font-medium text-base-content/70">Filter</span>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                        <select
                            value={data.action}
                            onChange={(e) => handleFilter('action', e.target.value)}
                            className="select select-bordered select-sm text-base-content sm:w-40 h-9 py-0 leading-none content-center"
                        >
                            <option value="">Semua Aksi</option>
                            {Object.keys(actionConfig).map((key) => (
                                <option key={key} value={key}>{actionConfig[key].label}</option>
                            ))}
                        </select>

                        <select
                            value={data.module}
                            onChange={(e) => handleFilter('module', e.target.value)}
                            className="select select-bordered select-sm text-base-content sm:w-44 h-9 py-0 leading-none content-center"
                        >
                            <option value="">Semua Modul</option>
                            {Object.keys(moduleConfig).map((key) => (
                                <option key={key} value={key}>{moduleConfig[key].label}</option>
                            ))}
                        </select>

                        <div className="flex items-center gap-2 h-9">
                            <Calendar className="w-4 h-4 text-base-content/40 shrink-0" />
                            <input
                                type="date"
                                value={data.date_from}
                                onChange={(e) => handleFilter('date_from', e.target.value)}
                                className="input input-bordered input-sm sm:w-36 h-9"
                            />
                            <span className="text-base-content/40 font-medium">-</span>
                            <input
                                type="date"
                                value={data.date_to}
                                onChange={(e) => handleFilter('date_to', e.target.value)}
                                className="input input-bordered input-sm sm:w-36 h-9"
                            />
                        </div>

                        <button
                            onClick={clearFilters}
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
                                <th>Waktu</th>
                                <th>User</th>
                                <th>Aksi</th>
                                <th>Modul</th>
                                <th>Deskripsi</th>
                                <th>IP Address</th>
                            </tr>
                        </thead>
                        <tbody>
                            {logs.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6}>
                                        <div className="text-center py-16">
                                            <Eye className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada aktivitas tercatat</p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                logs.data.map((log) => {
                                    const action = actionConfig[log.action] || { icon: Eye, variant: 'ghost', label: log.action };
                                    const ActionIcon = action.icon;
                                    const module = moduleConfig[log.module] || { variant: 'ghost', label: log.module };
                                    return (
                                        <tr key={log.id} className="hover:bg-base-200/50 transition-colors">
                                            <td className="text-xs whitespace-nowrap">
                                                <span className="flex items-center gap-1">
                                                    <Clock className="w-3 h-3 text-base-content/40" />
                                                    {formatDateTime(log.created_at)}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                                                        {log.user?.name?.charAt(0) || '?'}
                                                    </div>
                                                    <span className="text-sm">{log.user?.name || 'System'}</span>
                                                </div>
                                            </td>
                                            <td>
                                                <Badge variant={action.variant} size="xs">
                                                    <span className="flex items-center gap-1">
                                                        <ActionIcon className="w-3 h-3" /> {action.label}
                                                    </span>
                                                </Badge>
                                            </td>
                                            <td>
                                                <Badge variant={module.variant} size="xs">
                                                    {module.label}
                                                </Badge>
                                            </td>
                                            <td className="text-sm max-w-xs truncate">
                                                {log.description || '-'}
                                            </td>
                                            <td className="text-xs font-mono text-base-content/50">
                                                <span className="flex items-center gap-1">
                                                    <Monitor className="w-3 h-3" />
                                                    {log.ip_address || '-'}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {logs.total > 0 && (
                <div className="text-xs text-base-content/40 text-center mt-2">
                    Total {logs.total} aktivitas tercatat
                </div>
            )}

            <div className="mt-4">
                <Pagination links={logs.links} meta={logs} />
            </div>
        </AppLayout>
    );
}

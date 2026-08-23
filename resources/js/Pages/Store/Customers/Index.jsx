import { Link, useForm } from '@inertiajs/react';
import {
    Plus, Search, Edit, Eye, X, Users, Phone, CreditCard, AlertCircle,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import Badge from '@/Components/UI/Badge';

export default function Index({ customers, filters }) {
    const { data, setData } = useForm({
        search: filters.search || '',
    });

    const handleSearch = () => {
        router.get(route('store.customers.index'), { search: data.search }, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Customer</h1>
                    <p className="text-sm text-base-content/60 mt-1">
                        {customers.total} customer terdaftar
                    </p>
                </div>
                <Link href={route('store.customers.create')} className="btn btn-primary gap-2">
                    <Plus className="w-4 h-4" /> Tambah Customer
                </Link>
            </div>

            {/* Search */}
            <div className="card bg-base-100 shadow-sm border border-base-300 mb-6">
                <div className="card-body p-4">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-base-content/40" />
                        <input
                            type="text"
                            placeholder="Cari customer..."
                            value={data.search}
                            onChange={(e) => setData('search', e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            className="input input-bordered input-sm w-full pl-10"
                        />
                        {data.search && (
                            <button onClick={() => { setData('search', ''); handleSearch(); }} className="absolute right-3 top-1/2 -translate-y-1/2">
                                <X className="w-4 h-4 text-base-content/40" />
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="card bg-base-100 shadow-sm border border-base-300">
                <div className="overflow-x-auto">
                    <table className="table">
                        <thead>
                            <tr className="border-b border-base-300 bg-base-200/50">
                                <th>Customer</th>
                                <th>Telepon</th>
                                <th className="text-right">Total Pembelian</th>
                                <th className="text-right">Piutang</th>
                                <th>Status</th>
                                <th className="text-center">Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {customers.data.length === 0 ? (
                                <tr>
                                    <td colSpan={6}>
                                        <div className="text-center py-16">
                                            <Users className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                                            <p className="text-base-content/50 font-medium">Belum ada customer</p>
                                            <Link href={route('store.customers.create')} className="btn btn-primary btn-sm mt-4 gap-2">
                                                <Plus className="w-4 h-4" /> Tambah Customer
                                            </Link>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                customers.data.map((customer) => (
                                    <tr key={customer.id} className="hover:bg-base-200/50 transition-colors">
                                        <td>
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                                                    {customer.name?.charAt(0) || '?'}
                                                </div>
                                                <span className="font-medium">{customer.name}</span>
                                            </div>
                                        </td>
                                        <td className="text-sm">
                                            {customer.phone ? (
                                                <span className="flex items-center gap-1">
                                                    <Phone className="w-3 h-3 text-base-content/40" />
                                                    {customer.phone}
                                                </span>
                                            ) : '-'}
                                        </td>
                                        <td className="text-sm text-right">
                                            {formatCurrency(customer.total_sales || 0)}
                                        </td>
                                        <td className="text-sm text-right">
                                            <span className={customer.total_credit > 0 ? 'text-error font-semibold' : 'text-success'}>
                                                {formatCurrency(customer.total_credit || 0)}
                                            </span>
                                        </td>
                                        <td>
                                            {customer.total_credit > 0 ? (
                                                <Badge variant="error" size="xs">
                                                    <AlertCircle className="w-3 h-3" /> Ada Piutang
                                                </Badge>
                                            ) : (
                                                <Badge variant="success" size="xs">Lunas</Badge>
                                            )}
                                        </td>
                                        <td className="text-center">
                                            <Link href={route('store.customers.show', customer.id)} className="btn btn-ghost btn-xs btn-square" title="Detail">
                                                <Eye className="w-4 h-4" />
                                            </Link>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="mt-4">
                <Pagination links={customers.links} meta={customers} />
            </div>
        </AppLayout>
    );
}

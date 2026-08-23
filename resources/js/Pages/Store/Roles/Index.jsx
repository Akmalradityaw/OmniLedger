import { Link } from '@inertiajs/react';
import {
    Shield, Edit, Info, Crown, UserCheck, Package, ShoppingCart,
    Wrench, Eye, Search,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';

const roleConfig = {
    owner: { icon: Crown, color: 'text-amber-500', label: 'Pemilik' },
    store_manager: { icon: UserCheck, color: 'text-blue-500', label: 'Manajer' },
    warehouse_staff: { icon: Package, color: 'text-cyan-500', label: 'Gudang' },
    cashier: { icon: ShoppingCart, color: 'text-emerald-500', label: 'Kasir' },
    all_round_staff: { icon: Wrench, color: 'text-purple-500', label: 'Serbaguna' },
    investor: { icon: Eye, color: 'text-orange-500', label: 'Investor' },
    auditor: { icon: Search, color: 'text-gray-500', label: 'Auditor' },
};

export default function Index({ roles }) {
    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Role & Permission</h1>
                    <p className="text-sm text-base-content/60 mt-1">Kelola hak akses setiap role</p>
                </div>
            </div>

            {/* Info Alert */}
            <div className="alert bg-info/10 border border-info/20 text-sm mb-6">
                <Info className="w-5 h-5 flex-shrink-0" />
                <span>
                    Role menentukan apa yang bisa dilakukan user. Setiap role memiliki permission berbeda.
                    Klik <strong>Edit Permission</strong> untuk mengatur.
                </span>
            </div>

            {/* Role Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                {roles.data.length === 0 ? (
                    <div className="col-span-full text-center py-16">
                        <Shield className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                        <p className="text-base-content/50 font-medium">Belum ada role</p>
                    </div>
                ) : (
                    roles.data.map((role) => {
                        const config = roleConfig[role.name] || { icon: Shield, color: 'text-base-content/40', label: role.display_name };
                        const Icon = config.icon;
                        return (
                            <div key={role.id} className="card bg-base-100 shadow-sm border border-base-300 hover:shadow-md transition-shadow">
                                <div className="card-body">
                                    <div className="flex items-center gap-3 mb-3">
                                        <div className={`w-10 h-10 rounded-lg bg-base-200 flex items-center justify-center ${config.color}`}>
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="font-medium">{config.label}</p>
                                            <p className="text-xs text-base-content/50">{role.name}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs text-base-content/50 mb-4">
                                        <span className="flex items-center gap-1">
                                            <UserCheck className="w-3 h-3" /> {role.users_count || 0} user
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Shield className="w-3 h-3" /> {role.permissions_count || 0} permission
                                        </span>
                                    </div>
                                    <Link
                                        href={route('store.roles.edit', role.id)}
                                        className="btn btn-outline btn-sm w-full gap-2"
                                    >
                                        <Edit className="w-4 h-4" /> Edit Permission
                                    </Link>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {roles.total > roles.per_page && (
                <div className="mt-4">
                    <Pagination links={roles.links} meta={roles} />
                </div>
            )}
        </AppLayout>
    );
}

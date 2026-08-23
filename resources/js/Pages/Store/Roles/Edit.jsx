import { useForm, Link } from '@inertiajs/react';
import { ArrowLeft, Save, Shield, Info } from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';

export default function Edit({ role, allPermissions, rolePermissions }) {
    const { data, setData, put, processing, errors } = useForm({
        display_name: role.display_name || '',
        description: role.description || '',
        permissions: rolePermissions || [],
    });

    const groupedPermissions = allPermissions?.reduce((groups, perm) => {
        const group = getGroupLabel(perm.name);
        if (!groups[group]) groups[group] = [];
        groups[group].push(perm);
        return groups;
    }, {});

    function getGroupLabel(name) {
        if (name.includes('stores')) return 'Toko';
        if (name.includes('admin_users') || name.includes('admin_roles')) return 'Admin';
        if (name.includes('products') || name.includes('categories') || name.includes('units')) return 'Produk';
        if (name.includes('suppliers')) return 'Supplier';
        if (name.includes('purchases')) return 'Pembelian';
        if (name.includes('sales')) return 'Penjualan';
        if (name.includes('stock')) return 'Stok';
        if (name.includes('expenses')) return 'Pengeluaran';
        if (name.includes('reports')) return 'Laporan';
        if (name.includes('settings')) return 'Pengaturan';
        if (name.includes('backups')) return 'Backup';
        if (name.includes('subscriptions') || name.includes('plans')) return 'Langganan';
        if (name.includes('activity')) return 'Log';
        if (name.includes('users') || name.includes('roles')) return 'User Store';
        return 'Lainnya';
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('store.roles.update', role.id));
    };

    const togglePermission = (permId) => {
        const current = [...data.permissions];
        if (current.includes(permId)) {
            setData('permissions', current.filter(id => id !== permId));
        } else {
            setData('permissions', [...current, permId]);
        }
    };

    const toggleAll = (permIds) => {
        const current = [...data.permissions];
        const allSelected = permIds.every(id => current.includes(id));
        if (allSelected) {
            setData('permissions', current.filter(id => !permIds.includes(id)));
        } else {
            const newPerms = [...new Set([...current, ...permIds])];
            setData('permissions', newPerms);
        }
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('store.roles.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Edit Role Permission</h1>
                    <p className="text-sm text-base-content/60 mt-1">{role.display_name || role.name}</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Role Info */}
                <div className="card bg-base-100 shadow-sm border border-base-300">
                    <div className="card-body">
                        <h3 className="card-title text-base flex items-center gap-2">
                            <Info className="w-5 h-5 text-primary" />
                            Informasi Role
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium">Nama Tampilan *</span>
                                </label>
                                <input
                                    type="text"
                                    value={data.display_name}
                                    onChange={(e) => setData('display_name', e.target.value)}
                                    className={`input input-bordered w-full ${errors.display_name ? 'input-error' : ''}`}
                                />
                                {errors.display_name && <span className="text-error text-xs mt-1">{errors.display_name}</span>}
                            </div>
                            <div className="form-control">
                                <label className="label">
                                    <span className="label-text font-medium">Role Code</span>
                                </label>
                                <input
                                    type="text"
                                    value={role.name}
                                    className="input input-bordered w-full bg-base-200"
                                    disabled
                                />
                            </div>
                            <div className="form-control sm:col-span-2">
                                <label className="label">
                                    <span className="label-text font-medium">Deskripsi</span>
                                </label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    className="textarea textarea-bordered w-full"
                                    rows={2}
                                ></textarea>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Permissions */}
                <div className="card bg-base-100 shadow-sm border border-base-300">
                    <div className="card-body">
                        <h3 className="card-title text-base flex items-center gap-2">
                            <Shield className="w-5 h-5 text-primary" />
                            Permissions ({data.permissions.length} dipilih)
                        </h3>
                        <div className="space-y-4 mt-4">
                            {Object.entries(groupedPermissions || {}).map(([group, perms]) => {
                                const allSelected = perms.every(p => data.permissions.includes(p.id));
                                const someSelected = perms.some(p => data.permissions.includes(p.id));
                                return (
                                    <div key={group} className="p-4 bg-base-200 rounded-xl">
                                        <div className="flex items-center justify-between mb-3">
                                            <h4 className="font-semibold text-sm">{group}</h4>
                                            <button
                                                type="button"
                                                onClick={() => toggleAll(perms.map(p => p.id))}
                                                className={`btn btn-xs ${allSelected ? 'btn-primary' : 'btn-outline'}`}
                                            >
                                                {allSelected ? '✓ Semua' : someSelected ? 'Pilih Semua' : 'Pilih Semua'}
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                                            {perms.map((perm) => (
                                                <label
                                                    key={perm.id}
                                                    className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${data.permissions.includes(perm.id)
                                                        ? 'bg-primary/10 border border-primary/30'
                                                        : 'bg-base-100 border border-transparent hover:bg-base-300'
                                                        }`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={data.permissions.includes(perm.id)}
                                                        onChange={() => togglePermission(perm.id)}
                                                        className="checkbox checkbox-xs checkbox-primary"
                                                    />
                                                    <span className="text-xs">{perm.display_name}</span>
                                                </label>
                                            ))}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        {errors.permissions && <span className="text-error text-xs mt-2">{errors.permissions}</span>}
                    </div>
                </div>

                {/* Actions */}
                <div className="flex justify-end gap-2">
                    <Link href={route('store.roles.index')} className="btn btn-ghost">
                        Batal
                    </Link>
                    <button type="submit" className="btn btn-primary gap-2" disabled={processing}>
                        <Save className="w-4 h-4" />
                        {processing ? 'Menyimpan...' : 'Simpan Permission'}
                    </button>
                </div>
            </form>
        </AppLayout>
    );
}

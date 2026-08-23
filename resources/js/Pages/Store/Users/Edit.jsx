import { useForm, Link, router } from '@inertiajs/react';
import {
    ArrowLeft, Save, User, Mail, Lock, Shield, AlertTriangle, Power, PowerOff, Info,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';

export default function Edit({ user, roles, userRoles }) {
    const { data, setData, put, processing, errors } = useForm({
        name: user.name || '',
        email: user.email || '',
        password: '',
        password_confirmation: '',
        roles: userRoles || [],
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('store.users.update', user.id));
    };

    const toggleRole = (roleId) => {
        const current = [...data.roles];
        if (current.includes(roleId)) {
            setData('roles', current.filter(id => id !== roleId));
        } else {
            setData('roles', [...current, roleId]);
        }
    };

    const handleToggleStatus = () => {
        router.delete(route('store.users.destroy', user.id), {
            preserveScroll: true,
        });
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('store.users.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Edit User</h1>
                    <p className="text-sm text-base-content/60 mt-1">{user.name}</p>
                </div>
            </div>

            {/* Status Alert */}
            {!user.is_active && (
                <div className="alert alert-warning mb-6">
                    <AlertTriangle className="w-5 h-5" />
                    <span>User ini sedang nonaktif.</span>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form - 2 kolom */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Informasi User */}
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <User className="w-5 h-5 text-primary" />
                                    Informasi User
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-4">
                                    {/* Nama - full width */}
                                    <div className="form-control sm:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-medium">Nama Lengkap *</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                        />
                                        {errors.name && <span className="text-error text-xs mt-1">{errors.name}</span>}
                                    </div>

                                    {/* Email */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Mail className="w-3 h-3" /> Email *
                                            </span>
                                        </label>
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className={`input input-bordered w-full ${errors.email ? 'input-error' : ''}`}
                                        />
                                        {errors.email && <span className="text-error text-xs mt-1">{errors.email}</span>}
                                    </div>

                                    {/* Kosong balance */}
                                    <div></div>

                                    {/* Password */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Lock className="w-3 h-3" /> Password Baru
                                            </span>
                                        </label>
                                        <input
                                            type="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            className="input input-bordered w-full"
                                            placeholder="Kosongkan jika tidak diubah"
                                        />
                                        {errors.password && <span className="text-error text-xs mt-1">{errors.password}</span>}
                                    </div>

                                    {/* Konfirmasi Password */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Konfirmasi Password</span>
                                        </label>
                                        <input
                                            type="password"
                                            value={data.password_confirmation}
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            className="input input-bordered w-full"
                                            placeholder="Ulangi password"
                                        />
                                        {errors.password_confirmation && (
                                            <span className="text-error text-xs mt-1">{errors.password_confirmation}</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Role Selection */}
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Shield className="w-5 h-5 text-primary" />
                                    Role User
                                </h3>
                                <p className="text-sm text-base-content/60">
                                    User bisa memiliki lebih dari satu role. Centang role yang sesuai.
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
                                    {roles?.map((role) => (
                                        <label
                                            key={role.id}
                                            className={`flex items-center gap-3 p-4 rounded-xl cursor-pointer border-2 transition-all ${data.roles.includes(role.id)
                                                ? 'border-primary bg-primary/5 shadow-sm'
                                                : 'border-base-300 hover:border-primary/50 hover:bg-base-50'
                                                }`}
                                        >
                                            <input
                                                type="checkbox"
                                                checked={data.roles.includes(role.id)}
                                                onChange={() => toggleRole(role.id)}
                                                className="checkbox checkbox-sm checkbox-primary"
                                            />
                                            <div>
                                                <p className="text-sm font-medium">{role.display_name}</p>
                                                <p className="text-xs text-base-content/50">{role.name}</p>
                                            </div>
                                        </label>
                                    ))}
                                </div>
                                {errors.roles && (
                                    <span className="text-error text-xs mt-2">{errors.roles}</span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Actions */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Info className="w-5 h-5 text-info" />
                                    Ringkasan
                                </h3>
                                <div className="space-y-3 mt-4 text-sm">
                                    <div className="flex items-center justify-between">
                                        <span className="text-base-content/60">Status</span>
                                        {user.is_active ? (
                                            <span className="badge badge-success badge-sm">Aktif</span>
                                        ) : (
                                            <span className="badge badge-ghost badge-sm">Nonaktif</span>
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-base-content/60">Role</span>
                                        <span className="badge badge-sm">{data.roles.length} dipilih</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-base-content/60">Login Terakhir</span>
                                        <span className="text-xs">
                                            {user.last_login_at
                                                ? new Date(user.last_login_at).toLocaleDateString('id-ID')
                                                : 'Belum login'}
                                        </span>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-2">
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-full gap-2"
                                        disabled={processing}
                                    >
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleToggleStatus}
                                        className={`btn w-full gap-2 ${user.is_active ? 'btn-error btn-outline' : 'btn-success'}`}
                                    >
                                        {user.is_active ? (
                                            <><PowerOff className="w-4 h-4" /> Nonaktifkan User</>
                                        ) : (
                                            <><Power className="w-4 h-4" /> Aktifkan User</>
                                        )}
                                    </button>

                                    <Link href={route('store.users.index')} className="btn btn-ghost w-full">
                                        Batal
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </AppLayout>
    );
}

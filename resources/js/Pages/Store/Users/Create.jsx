import { useForm, Link } from '@inertiajs/react';
import {
    ArrowLeft, Save, User, Mail, Lock, Shield, Info,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';

export default function Create({ roles }) {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        roles: [],
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('store.users.store'));
    };

    const toggleRole = (roleId) => {
        const current = [...data.roles];
        if (current.includes(roleId)) {
            setData('roles', current.filter(id => id !== roleId));
        } else {
            setData('roles', [...current, roleId]);
        }
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('store.users.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Tambah User</h1>
                    <p className="text-sm text-base-content/60 mt-1">Daftarkan karyawan baru</p>
                </div>
            </div>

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
                                            placeholder="Nama karyawan"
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
                                            placeholder="email@toko.com"
                                        />
                                        {errors.email && <span className="text-error text-xs mt-1">{errors.email}</span>}
                                    </div>

                                    {/* Kosong balance grid */}
                                    <div></div>

                                    {/* Password */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Lock className="w-3 h-3" /> Password *
                                            </span>
                                        </label>
                                        <input
                                            type="password"
                                            value={data.password}
                                            onChange={(e) => setData('password', e.target.value)}
                                            className={`input input-bordered w-full ${errors.password ? 'input-error' : ''}`}
                                            placeholder="Minimal 8 karakter"
                                        />
                                        {errors.password && <span className="text-error text-xs mt-1">{errors.password}</span>}
                                    </div>

                                    {/* Konfirmasi Password */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Konfirmasi Password *</span>
                                        </label>
                                        <input
                                            type="password"
                                            value={data.password_confirmation}
                                            onChange={(e) => setData('password_confirmation', e.target.value)}
                                            className={`input input-bordered w-full ${errors.password_confirmation ? 'input-error' : ''}`}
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
                                    Pilih Role
                                </h3>
                                <p className="text-sm text-base-content/60">User bisa memiliki lebih dari satu role</p>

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

                    {/* Sidebar - Panduan + Actions */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Info className="w-5 h-5 text-info" />
                                    Panduan
                                </h3>
                                <div className="space-y-3 mt-4 text-sm">
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">1.</span>
                                        <span>
                                            <strong>Role</strong> menentukan hak akses user. User bisa memiliki multiple role.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">2.</span>
                                        <span>
                                            <strong>Kasir</strong> hanya bisa melakukan transaksi POS.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">3.</span>
                                        <span>
                                            <strong>Gudang</strong> bisa mengelola produk, stok, dan pembelian.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">4.</span>
                                        <span>
                                            <strong>Password</strong> minimal 8 karakter. User bisa mengganti sendiri nanti.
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
                                        {processing ? 'Menyimpan...' : 'Simpan User'}
                                    </button>
                                    <Link
                                        href={route('store.users.index')}
                                        className="btn btn-ghost w-full"
                                    >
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

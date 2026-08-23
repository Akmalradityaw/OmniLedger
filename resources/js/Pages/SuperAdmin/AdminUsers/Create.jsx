import { useForm, Link } from '@inertiajs/react';
import { ArrowLeft, Save, User, Mail, Lock, Shield } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';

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
        post(route('admin.admin-users.store'));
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
        <AdminLayout>
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('admin.admin-users.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Tambah Admin</h1>
                    <p className="text-sm text-base-content/60 mt-1">Buat akun administrator baru</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <User className="w-5 h-5 text-primary" />
                                    Informasi Admin
                                </h3>
                                <div className="space-y-4 mt-4">
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Nama Lengkap *</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                            placeholder="Nama admin"
                                        />
                                        {errors.name && <span className="text-error text-xs mt-1">{errors.name}</span>}
                                    </div>

                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Email *</span>
                                        </label>
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className={`input input-bordered w-full ${errors.email ? 'input-error' : ''}`}
                                            placeholder="admin@sistemtoko.com"
                                        />
                                        {errors.email && <span className="text-error text-xs mt-1">{errors.email}</span>}
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Password *</span>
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
                                            {errors.password_confirmation && <span className="text-error text-xs mt-1">{errors.password_confirmation}</span>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Role Selection */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Shield className="w-5 h-5 text-primary" />
                                    Pilih Role
                                </h3>
                                <div className="space-y-2 mt-4">
                                    {roles?.map((role) => (
                                        <label
                                            key={role.id}
                                            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer border-2 transition-all ${data.roles.includes(role.id)
                                                ? 'border-primary bg-primary/5'
                                                : 'border-base-300 hover:border-primary/50'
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
                                {errors.roles && <span className="text-error text-xs mt-2">{errors.roles}</span>}

                                <div className="mt-6 space-y-2">
                                    <button type="submit" className="btn btn-primary w-full gap-2" disabled={processing}>
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Admin'}
                                    </button>
                                    <Link href={route('admin.admin-users.index')} className="btn btn-ghost w-full">Batal</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}

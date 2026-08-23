import { Link, useForm, usePage, router } from '@inertiajs/react';
import { ArrowLeft, Save, User, Mail, Lock, Shield, Trash2, AlertTriangle, Camera, Info } from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import AdminLayout from '@/Components/Layout/AdminLayout';
import PageHeader from '@/Components/UI/PageHeader';
import FormSection from '@/Components/Form/FormSection';
import InputGroup from '@/Components/Form/InputGroup';
import ImageUpload from '@/Components/Form/ImageUpload';
import Alert from '@/Components/UI/Alert';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';
import { useState } from 'react';

export default function Edit() {
    const { auth } = usePage().props;
    const user = auth.user;
    const isSuperAdmin = user?.is_super_admin;

    // Pilih layout berdasarkan role
    const Layout = isSuperAdmin ? AdminLayout : AppLayout;
    const backRoute = isSuperAdmin ? 'admin.dashboard' : 'store.dashboard';

    // State untuk konfirmasi hapus akun
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    // Form: Profile Info + Password (gabung 1 form)
    const { data, setData, put, processing, errors, reset } = useForm({
        name: user?.name || '',
        email: user?.email || '',
        avatar: null,
        current_password: '',
        new_password: '',
        new_password_confirmation: '',
    });

    // Cek apakah ada perubahan
    const hasChanges =
        data.name !== user?.name ||
        data.email !== user?.email ||
        data.avatar !== null ||
        data.current_password !== '' ||
        data.new_password !== '';

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('profile.update'), {
            preserveScroll: true,
            onSuccess: () => {
                reset('current_password', 'new_password', 'new_password_confirmation');
            },
        });
    };

    const handleDelete = () => {
        router.delete(route('profile.destroy'));
    };

    return (
        <Layout>
            <PageHeader
                title="Profile"
                subtitle="Kelola informasi akun Anda"
                action={
                    <Link href={route(backRoute)} className="btn btn-ghost btn-sm gap-2">
                        <ArrowLeft className="w-4 h-4" /> Kembali
                    </Link>
                }
            />

            {/* Grid: Form 2 kolom + Sidebar Info */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Form - 2 kolom */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Profile Form */}
                    <div className="card bg-base-100 shadow-sm border border-base-300">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <User className="w-5 h-5 text-primary" />
                                Informasi Profile
                            </h3>
                            <p className="text-sm text-base-content/60">
                                Perbarui nama, email, foto profil, dan password Anda.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                                {/* Avatar + Info */}
                                <div className="flex flex-col sm:flex-row items-start gap-6 p-4 bg-base-200 rounded-xl">
                                    <div className="flex-shrink-0">
                                        {data.avatar ? (
                                            <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-primary/30">
                                                <img
                                                    src={URL.createObjectURL(data.avatar)}
                                                    alt="Preview"
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ) : user?.avatar ? (
                                            <div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-base-300">
                                                <img
                                                    src={user.avatar}
                                                    alt={user.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                        ) : (
                                            <div className="w-24 h-24 rounded-xl bg-primary/10 border-2 border-dashed border-primary/30 flex items-center justify-center">
                                                <Camera className="w-8 h-8 text-primary/40" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-sm">Foto Profil</p>
                                        <p className="text-xs text-base-content/50 mt-1">
                                            Ukuran max: 2MB. Format: JPG, PNG.
                                        </p>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) => setData('avatar', e.target.files[0])}
                                            className="file-input file-input-bordered file-input-sm w-full mt-3"
                                        />
                                        {errors.avatar && (
                                            <p className="text-error text-xs mt-1">{errors.avatar}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Nama & Email */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Nama Lengkap *</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                            placeholder="Nama Anda"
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
                                            placeholder="email@toko.com"
                                        />
                                        {errors.email && <span className="text-error text-xs mt-1">{errors.email}</span>}
                                    </div>
                                </div>

                                {/* Divider Password */}
                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-base-300"></div>
                                    </div>
                                    <div className="relative flex justify-center">
                                        <span className="bg-base-100 px-4 text-xs text-base-content/50 flex items-center gap-1">
                                            <Lock className="w-3 h-3" /> Ganti Password (Opsional)
                                        </span>
                                    </div>
                                </div>

                                {/* Password Fields */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Password Saat Ini</span>
                                        </label>
                                        <input
                                            type="password"
                                            value={data.current_password}
                                            onChange={(e) => setData('current_password', e.target.value)}
                                            className={`input input-bordered w-full ${errors.current_password ? 'input-error' : ''}`}
                                            placeholder="••••••••"
                                        />
                                        {errors.current_password && <span className="text-error text-xs mt-1">{errors.current_password}</span>}
                                    </div>
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Password Baru</span>
                                        </label>
                                        <input
                                            type="password"
                                            value={data.new_password}
                                            onChange={(e) => setData('new_password', e.target.value)}
                                            className={`input input-bordered w-full ${errors.new_password ? 'input-error' : ''}`}
                                            placeholder="Minimal 8 karakter"
                                        />
                                        {errors.new_password && <span className="text-error text-xs mt-1">{errors.new_password}</span>}
                                    </div>
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Konfirmasi</span>
                                        </label>
                                        <input
                                            type="password"
                                            value={data.new_password_confirmation}
                                            onChange={(e) => setData('new_password_confirmation', e.target.value)}
                                            className={`input input-bordered w-full ${errors.new_password_confirmation ? 'input-error' : ''}`}
                                            placeholder="Ulangi password"
                                        />
                                        {errors.new_password_confirmation && <span className="text-error text-xs mt-1">{errors.new_password_confirmation}</span>}
                                    </div>
                                </div>

                                {/* Save Button */}
                                <div className="flex justify-end pt-2 border-t">
                                    <button
                                        type="submit"
                                        className="btn btn-primary gap-2"
                                        disabled={processing || !hasChanges}
                                    >
                                        {processing ? (
                                            <>
                                                <span className="loading loading-spinner loading-xs"></span>
                                                Menyimpan...
                                            </>
                                        ) : (
                                            <>
                                                <Save className="w-4 h-4" />
                                                Simpan Perubahan
                                            </>
                                        )}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Delete Account */}
                    <div className="card bg-base-100 shadow-sm border border-error/20">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2 text-error">
                                <Trash2 className="w-5 h-5" />
                                Zona Berbahaya
                            </h3>
                            <p className="text-sm text-base-content/60">
                                Setelah akun dihapus, semua data akan hilang permanen dan tidak dapat dikembalikan.
                            </p>

                            <div className="mt-4 p-4 bg-error/5 border border-error/20 rounded-xl">
                                <div className="flex items-start gap-3">
                                    <AlertTriangle className="w-5 h-5 text-error flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-medium text-sm text-error">Peringatan!</p>
                                        <p className="text-xs text-base-content/60 mt-1">
                                            Menghapus akun akan menghapus semua data Anda termasuk riwayat transaksi,
                                            data produk, dan pengaturan toko. Pastikan Anda sudah mem-backup data penting.
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowDeleteConfirm(true)}
                                className="btn btn-error btn-outline gap-2 mt-4"
                            >
                                <Trash2 className="w-4 h-4" />
                                Hapus Akun Saya
                            </button>
                        </div>
                    </div>
                </div>

                {/* Sidebar Info - 1 kolom */}
                <div className="space-y-6">
                    {/* Info Akun */}
                    <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                        <div className="card-body">
                            <h3 className="card-title text-base flex items-center gap-2">
                                <Info className="w-5 h-5 text-info" />
                                Info Akun
                            </h3>
                            <div className="space-y-3 mt-4">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-base-content/60">Role</span>
                                    <span className="badge badge-primary">
                                        {isSuperAdmin ? 'Super Admin' : user?.roles?.[0]?.display_name || 'User'}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-base-content/60">Status</span>
                                    {user?.is_active ? (
                                        <span className="badge badge-success badge-sm">Aktif</span>
                                    ) : (
                                        <span className="badge badge-error badge-sm">Nonaktif</span>
                                    )}
                                </div>
                                {user?.store_id && (
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-base-content/60">Toko</span>
                                        <span className="font-medium text-xs">ID: {user.store_id}</span>
                                    </div>
                                )}
                                {user?.last_login_at && (
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-base-content/60">Login Terakhir</span>
                                        <span className="text-xs">
                                            {new Date(user.last_login_at).toLocaleDateString('id-ID', {
                                                day: 'numeric',
                                                month: 'short',
                                                year: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit',
                                            })}
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="divider my-2"></div>

                            <div className="text-xs text-base-content/50 space-y-2">
                                <p className="flex items-center gap-1">
                                    <Lock className="w-3 h-3" />
                                    Password minimal 8 karakter
                                </p>
                                <p className="flex items-center gap-1">
                                    <Camera className="w-3 h-3" />
                                    Foto profil max 2MB (JPG/PNG)
                                </p>
                                <p className="flex items-center gap-1">
                                    <Mail className="w-3 h-3" />
                                    Email digunakan untuk notifikasi
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Konfirmasi Hapus Akun */}
            <ConfirmDialog
                open={showDeleteConfirm}
                onClose={() => setShowDeleteConfirm(false)}
                onConfirm={handleDelete}
                title="Hapus Akun"
                message="Apakah Anda yakin ingin menghapus akun? Semua data Anda akan hilang permanen. Tindakan ini TIDAK DAPAT dibatalkan."
                confirmLabel="Ya, Hapus Akun Saya"
                variant="error"
            />
        </Layout>
    );
}

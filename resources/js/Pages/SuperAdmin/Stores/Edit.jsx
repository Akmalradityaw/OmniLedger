import { useForm, Link } from '@inertiajs/react';
import { ArrowLeft, Save, Store, Globe, Phone, Mail, MapPin, Calendar, Info } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import { formatDate } from '@/Lib/utils';

export default function Edit({ store }) {
    const { data, setData, put, processing, errors } = useForm({
        name: store.name || '',
        domain: store.domain || '',
        email: store.email || '',
        phone: store.phone || '',
        address: store.address || '',
        subscription_expired_at: store.subscription_expired_at ? store.subscription_expired_at.substring(0, 10) : '',
        status: store.status || 'active',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('admin.stores.update', store.id));
    };

    return (
        <AdminLayout>
            <div className="flex items-center gap-4 mb-6">
                {/* FIX: Kembali ke index, bukan show */}
                <Link href={route('admin.stores.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Edit Toko</h1>
                    <p className="text-sm text-base-content/60 mt-1">{store.name}</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form - 2 kolom */}
                    <div className="lg:col-span-2">
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Store className="w-5 h-5 text-primary" />
                                    Edit Informasi Toko
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-4">
                                    {/* Nama Toko */}
                                    <div className="form-control sm:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-medium">Nama Toko *</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                        />
                                        {errors.name && <span className="text-error text-xs mt-1">{errors.name}</span>}
                                    </div>

                                    {/* Domain */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Globe className="w-3 h-3" /> Domain
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.domain}
                                            onChange={(e) => setData('domain', e.target.value)}
                                            className="input input-bordered w-full"
                                        />
                                    </div>

                                    {/* Telepon */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Phone className="w-3 h-3" /> Telepon
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.phone}
                                            onChange={(e) => setData('phone', e.target.value)}
                                            className="input input-bordered w-full"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Mail className="w-3 h-3" /> Email
                                            </span>
                                        </label>
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className="input input-bordered w-full"
                                        />
                                    </div>

                                    {/* Status */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium">Status</span>
                                        </label>
                                        <select
                                            value={data.status}
                                            onChange={(e) => setData('status', e.target.value)}
                                            className="select select-bordered w-full"
                                        >
                                            <option value="active">Aktif</option>
                                            <option value="suspended">Ditangguhkan</option>
                                            <option value="expired">Kadaluarsa</option>
                                        </select>
                                    </div>

                                    {/* Expired */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Calendar className="w-3 h-3" /> Expired
                                            </span>
                                        </label>
                                        <input
                                            type="date"
                                            value={data.subscription_expired_at}
                                            onChange={(e) => setData('subscription_expired_at', e.target.value)}
                                            className="input input-bordered w-full"
                                        />
                                    </div>

                                    {/* Alamat */}
                                    <div className="form-control sm:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <MapPin className="w-3 h-3" /> Alamat
                                            </span>
                                        </label>
                                        <textarea
                                            value={data.address}
                                            onChange={(e) => setData('address', e.target.value)}
                                            className="textarea textarea-bordered w-full"
                                            rows={3}
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2 mt-6">
                                    {/* FIX: Tombol Batal juga ke index */}
                                    <Link href={route('admin.stores.index')} className="btn btn-ghost">Batal</Link>
                                    <button type="submit" className="btn btn-primary gap-2" disabled={processing}>
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Info */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Info className="w-5 h-5 text-info" />
                                    Informasi Paket
                                </h3>
                                <div className="space-y-3 mt-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-base-content/60">Paket Saat Ini</span>
                                        <span className="badge badge-primary capitalize">{store.subscription_plan}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-base-content/60">Expired</span>
                                        <span className="text-sm font-medium">{formatDate(store.subscription_expired_at)}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-base-content/60">Status</span>
                                        {store.status === 'active' && <span className="badge badge-success badge-sm">Aktif</span>}
                                        {store.status === 'suspended' && <span className="badge badge-warning badge-sm">Suspended</span>}
                                        {store.status === 'expired' && <span className="badge badge-error badge-sm">Expired</span>}
                                    </div>

                                    <div className="divider my-2"></div>

                                    <div className="alert bg-info/10 border border-info/20 text-sm">
                                        <span>Untuk mengubah paket, gunakan menu <strong>Langganan</strong>.</span>
                                    </div>

                                    <Link
                                        href={route('admin.subscriptions.create', { store_id: store.id })}
                                        className="btn btn-primary btn-sm w-full"
                                    >
                                        + Tambah Langganan
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}

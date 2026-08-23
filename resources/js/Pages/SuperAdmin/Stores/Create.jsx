import { useForm, Link } from '@inertiajs/react';
import { ArrowLeft, Save, Store, Globe, Phone, Mail, MapPin, Info } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        domain: '',
        email: '',
        phone: '',
        address: '',
        status: 'active', // <-- TAMBAH INI: hidden field biar nggak error validasi
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.stores.store'));
    };

    return (
        <AdminLayout>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('admin.stores.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Tambah Toko Baru</h1>
                    <p className="text-sm text-base-content/60 mt-1">Daftarkan toko penyewa baru</p>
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
                                    Informasi Toko
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-4">
                                    {/* Nama Toko - full width */}
                                    <div className="form-control sm:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-medium">Nama Toko *</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                            placeholder="Toko Berkah Jaya"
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
                                            placeholder="toko.sistoko.com"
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
                                            placeholder="0812-3456-7890"
                                        />
                                    </div>

                                    {/* Email */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Mail className="w-3 h-3" /> Email Toko
                                            </span>
                                        </label>
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className="input input-bordered w-full"
                                            placeholder="owner@tokoberkah.com"
                                        />
                                    </div>

                                    {/* Kosong untuk balance grid */}
                                    <div></div>

                                    {/* Alamat - full width */}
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
                                            placeholder="Alamat lengkap toko"
                                        ></textarea>
                                    </div>
                                </div>

                                <div className="flex justify-end gap-2 mt-6">
                                    <Link href={route('admin.stores.index')} className="btn btn-ghost">
                                        Batal
                                    </Link>
                                    <button type="submit" className="btn btn-primary gap-2" disabled={processing}>
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Toko'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Info - 1 kolom */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Info className="w-5 h-5 text-info" />
                                    Informasi
                                </h3>
                                <div className="space-y-4 mt-4">
                                    <div className="alert bg-info/10 border border-info/20 text-sm">
                                        <span>ℹ️ Toko baru akan otomatis mendapatkan:</span>
                                    </div>
                                    <ul className="space-y-2 text-sm">
                                        <li className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-primary"></span>
                                            <span><strong>Paket Basic</strong></span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-success"></span>
                                            <span><strong>Masa trial 14 hari</strong></span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-info"></span>
                                            <span>Max 1000 produk</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-info"></span>
                                            <span>Max 3 user</span>
                                        </li>
                                        <li className="flex items-center gap-2">
                                            <span className="w-2 h-2 rounded-full bg-info"></span>
                                            <span>1GB backup</span>
                                        </li>
                                    </ul>
                                    <div className="text-xs text-base-content/50 pt-2 border-t">
                                        Untuk mengubah paket, gunakan menu <strong>Langganan</strong> setelah toko dibuat.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}

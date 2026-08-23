import { useForm, Link } from '@inertiajs/react';
import {
    ArrowLeft, Save, Truck, User, Phone, Mail, MapPin, FileText, Info,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        contact_person: '',
        phone: '',
        email: '',
        address: '',
        description: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('store.suppliers.store'));
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('store.suppliers.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Tambah Supplier</h1>
                    <p className="text-sm text-base-content/60 mt-1">Input data supplier baru</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form - 2 kolom */}
                    <div className="lg:col-span-2">
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Truck className="w-5 h-5 text-primary" />
                                    Informasi Supplier
                                </h3>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 mt-4">
                                    {/* Nama Supplier - full width */}
                                    <div className="form-control sm:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-medium">Nama Supplier *</span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.name}
                                            onChange={(e) => setData('name', e.target.value)}
                                            className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                            placeholder="PT. Supplier Jaya"
                                        />
                                        {errors.name && <span className="text-error text-xs mt-1">{errors.name}</span>}
                                    </div>

                                    {/* Kontak Person */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <User className="w-3 h-3" /> Kontak Person
                                            </span>
                                        </label>
                                        <input
                                            type="text"
                                            value={data.contact_person}
                                            onChange={(e) => setData('contact_person', e.target.value)}
                                            className="input input-bordered w-full"
                                            placeholder="Bapak/Ibu ..."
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
                                                <Mail className="w-3 h-3" /> Email
                                            </span>
                                        </label>
                                        <input
                                            type="email"
                                            value={data.email}
                                            onChange={(e) => setData('email', e.target.value)}
                                            className="input input-bordered w-full"
                                            placeholder="supplier@email.com"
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
                                            placeholder="Alamat lengkap supplier"
                                        ></textarea>
                                    </div>

                                    {/* Deskripsi - full width */}
                                    <div className="form-control sm:col-span-2">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <FileText className="w-3 h-3" /> Deskripsi / Catatan
                                            </span>
                                        </label>
                                        <textarea
                                            value={data.description}
                                            onChange={(e) => setData('description', e.target.value)}
                                            className="textarea textarea-bordered w-full"
                                            rows={2}
                                            placeholder="Catatan tentang supplier (opsional)"
                                        ></textarea>
                                    </div>
                                </div>

                                {/* Buttons */}
                                <div className="flex justify-end gap-2 mt-6">
                                    <Link href={route('store.suppliers.index')} className="btn btn-ghost">
                                        Batal
                                    </Link>
                                    <button type="submit" className="btn btn-primary gap-2" disabled={processing}>
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Supplier'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Panduan */}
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
                                            <strong>Nama Supplier</strong> adalah nama perusahaan atau perorangan pemasok barang.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">2.</span>
                                        <span>
                                            <strong>Kontak Person</strong> adalah nama orang yang bisa dihubungi dari supplier tersebut.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">3.</span>
                                        <span>
                                            <strong>Telepon & Email</strong> digunakan untuk komunikasi terkait pembelian.
                                        </span>
                                    </div>
                                    <div className="flex items-start gap-2">
                                        <span className="text-primary font-bold mt-0.5">4.</span>
                                        <span>
                                            Supplier bisa dinonaktifkan tanpa menghapus data pembelian yang sudah ada.
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </AppLayout>
    );
}

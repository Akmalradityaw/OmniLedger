import { useForm, Link, router } from '@inertiajs/react';
import {
    ArrowLeft, Save, Truck, User, Phone, Mail, MapPin, FileText,
    Power, PowerOff, Info, ShoppingBag,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import { useState } from 'react';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';
import { formatCurrency } from '@/Lib/utils';

export default function Edit({ supplier }) {
    const [showDeactivate, setShowDeactivate] = useState(false);

    const { data, setData, put, processing, errors } = useForm({
        name: supplier.name || '',
        contact_person: supplier.contact_person || '',
        phone: supplier.phone || '',
        email: supplier.email || '',
        address: supplier.address || '',
        description: supplier.description || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('store.suppliers.update', supplier.id));
    };

    const handleDeactivate = () => {
        router.delete(route('store.suppliers.destroy', supplier.id), {
            onSuccess: () => setShowDeactivate(false),
        });
    };

    const handleReactivate = () => {
        put(route('store.suppliers.update', supplier.id), {
            ...data,
            is_active: true,
        });
    };

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('store.suppliers.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Edit Supplier</h1>
                    <p className="text-sm text-base-content/60 mt-1">{supplier.name}</p>
                </div>
            </div>

            {/* Status Alert */}
            {!supplier.is_active && (
                <div className="alert alert-warning mb-6">
                    <span>⚠️ Supplier ini sedang nonaktif.</span>
                    <button onClick={handleReactivate} className="btn btn-sm btn-success ml-auto">
                        <Power className="w-4 h-4" /> Aktifkan
                    </button>
                </div>
            )}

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
                                        ></textarea>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Info + Actions */}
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
                                        {supplier.is_active ? (
                                            <span className="badge badge-success badge-sm">Aktif</span>
                                        ) : (
                                            <span className="badge badge-ghost badge-sm">Nonaktif</span>
                                        )}
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-base-content/60">Total Pembelian</span>
                                        <span className="font-semibold text-error">
                                            {formatCurrency(supplier.purchases_sum_total_price || 0)}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-base-content/60">Transaksi</span>
                                        <span className="badge badge-sm">{supplier.purchases_count || 0}</span>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-2">
                                    {/* HANYA SATU TOMBOL SIMPAN */}
                                    <button
                                        type="submit"
                                        className="btn btn-primary w-full gap-2"
                                        disabled={processing}
                                    >
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                    </button>

                                    {/* Tombol Aktif/Nonaktif */}
                                    {supplier.is_active ? (
                                        <button
                                            type="button"
                                            onClick={() => setShowDeactivate(true)}
                                            className="btn btn-error btn-outline w-full gap-2"
                                        >
                                            <PowerOff className="w-4 h-4" /> Nonaktifkan Supplier
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            onClick={handleReactivate}
                                            className="btn btn-success w-full gap-2"
                                        >
                                            <Power className="w-4 h-4" /> Aktifkan Supplier
                                        </button>
                                    )}

                                    <Link
                                        href={route('store.suppliers.show', supplier.id)}
                                        className="btn btn-outline w-full"
                                    >
                                        Lihat Detail
                                    </Link>
                                    <Link
                                        href={route('store.suppliers.index')}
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

            <ConfirmDialog
                open={showDeactivate}
                onClose={() => setShowDeactivate(false)}
                onConfirm={handleDeactivate}
                title="Nonaktifkan Supplier"
                message={`Nonaktifkan supplier "${supplier.name}"?`}
                confirmLabel="Nonaktifkan"
                variant="warning"
            />
        </AppLayout>
    );
}

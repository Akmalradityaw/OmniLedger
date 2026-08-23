import { useForm, Link, router } from '@inertiajs/react';
import { ArrowLeft, Save, Tag, Plus, X, Trash2, Info } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import { useState } from 'react';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';
import { formatCurrency } from '@/Lib/utils';

export default function Edit({ plan }) {
    const [showDelete, setShowDelete] = useState(false);

    const { data, setData, put, processing, errors } = useForm({
        slug: plan.slug || '',
        name: plan.name || '',
        price: plan.price || '',
        description: plan.description || '',
        features: plan.features && plan.features.length > 0 ? plan.features : [''],
        is_active: plan.is_active,
        sort_order: plan.sort_order || 0,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('admin.plans.update', plan.id));
    };

    const handleDelete = () => {
        router.delete(route('admin.plans.destroy', plan.id));
    };

    const addFeature = () => setData('features', [...data.features, '']);
    const removeFeature = (index) => setData('features', data.features.filter((_, i) => i !== index));
    const updateFeature = (index, value) => {
        const newFeatures = [...data.features];
        newFeatures[index] = value;
        setData('features', newFeatures);
    };

    return (
        <AdminLayout>
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('admin.plans.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Edit Paket</h1>
                    <p className="text-sm text-base-content/60 mt-1">{plan.name}</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form - 2 kolom */}
                    <div className="lg:col-span-2">
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Tag className="w-5 h-5 text-primary" />
                                    Detail Paket
                                </h3>
                                <div className="space-y-4 mt-4">
                                    {/* Nama & Slug */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Nama Paket *</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={data.name}
                                                onChange={(e) => setData('name', e.target.value)}
                                                className={`input input-bordered w-full ${errors.name ? 'input-error' : ''}`}
                                            />
                                            {errors.name && <span className="text-error text-xs mt-1">{errors.name}</span>}
                                        </div>
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Slug *</span>
                                            </label>
                                            <input
                                                type="text"
                                                value={data.slug}
                                                onChange={(e) => setData('slug', e.target.value)}
                                                className={`input input-bordered w-full font-mono text-sm ${errors.slug ? 'input-error' : ''}`}
                                            />
                                            {errors.slug && <span className="text-error text-xs mt-1">{errors.slug}</span>}
                                        </div>
                                    </div>

                                    {/* Harga & Urutan */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Harga (Rp) *</span>
                                            </label>
                                            <label className="input-group">
                                                <span className="bg-base-200 px-3 flex items-center text-sm font-medium">Rp</span>
                                                <input
                                                    type="number"
                                                    value={data.price}
                                                    onChange={(e) => setData('price', e.target.value)}
                                                    className={`input input-bordered w-full ${errors.price ? 'input-error' : ''}`}
                                                />
                                            </label>
                                            {errors.price && <span className="text-error text-xs mt-1">{errors.price}</span>}
                                        </div>
                                        <div className="form-control">
                                            <label className="label">
                                                <span className="label-text font-medium">Urutan Tampilan</span>
                                            </label>
                                            <input
                                                type="number"
                                                min="0"
                                                value={data.sort_order}
                                                onChange={(e) => setData('sort_order', e.target.value)}
                                                className="input input-bordered w-full"
                                            />
                                            <label className="label">
                                                <span className="label-text-alt text-base-content/50">Urutan kecil = tampil duluan</span>
                                            </label>
                                        </div>
                                    </div>

                                    {/* Deskripsi */}
                                    <div className="form-control">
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

                                    {/* Fitur */}
                                    <div>
                                        <div className="flex items-center justify-between mb-2">
                                            <label className="label-text font-medium">Fitur Paket</label>
                                            <button
                                                type="button"
                                                onClick={addFeature}
                                                className="btn btn-ghost btn-xs gap-1 text-primary"
                                            >
                                                <Plus className="w-3 h-3" /> Tambah
                                            </button>
                                        </div>
                                        <div className="space-y-2">
                                            {data.features.map((feature, i) => (
                                                <div key={i} className="flex gap-2">
                                                    <div className="flex-1 relative">
                                                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/30 text-xs">
                                                            {i + 1}.
                                                        </span>
                                                        <input
                                                            type="text"
                                                            value={feature}
                                                            onChange={(e) => updateFeature(i, e.target.value)}
                                                            className="input input-bordered w-full pl-8"
                                                            placeholder={`Fitur ${i + 1}`}
                                                        />
                                                    </div>
                                                    {data.features.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => removeFeature(i)}
                                                            className="btn btn-ghost btn-square btn-sm text-error"
                                                        >
                                                            <X className="w-4 h-4" />
                                                        </button>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Status */}
                                    <div className="flex items-center justify-between p-4 bg-base-200 rounded-xl">
                                        <div>
                                            <p className="font-medium text-sm">Status Aktif</p>
                                            <p className="text-xs text-base-content/50">Paket akan tersedia untuk dipilih</p>
                                        </div>
                                        <input
                                            type="checkbox"
                                            checked={data.is_active}
                                            onChange={(e) => setData('is_active', e.target.checked)}
                                            className="toggle toggle-primary"
                                        />
                                    </div>

                                    {/* Buttons */}
                                    <div className="flex justify-between pt-4 border-t">
                                        <button
                                            type="button"
                                            onClick={() => setShowDelete(true)}
                                            className="btn btn-error btn-outline gap-2"
                                        >
                                            <Trash2 className="w-4 h-4" /> Hapus Paket
                                        </button>
                                        <div className="flex gap-2">
                                            <Link href={route('admin.plans.index')} className="btn btn-ghost">
                                                Batal
                                            </Link>
                                            <button
                                                type="submit"
                                                className="btn btn-primary gap-2"
                                                disabled={processing}
                                            >
                                                <Save className="w-4 h-4" />
                                                {processing ? 'Menyimpan...' : 'Simpan Perubahan'}
                                            </button>
                                        </div>
                                    </div>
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
                                    Ringkasan Paket
                                </h3>
                                <div className="space-y-4 mt-4">
                                    {/* Preview mini */}
                                    <div className={`p-4 rounded-xl border-2 ${plan.is_active ? 'border-primary/30 bg-primary/5' : 'border-base-300 bg-base-200'}`}>
                                        <p className="font-bold text-lg">{data.name || plan.name}</p>
                                        <p className="text-2xl font-bold text-primary mt-1">
                                            {formatCurrency(data.price || plan.price)}
                                            <span className="text-sm font-normal text-base-content/50">/bln</span>
                                        </p>
                                        {data.description && (
                                            <p className="text-xs text-base-content/50 mt-1">{data.description}</p>
                                        )}
                                        {(data.features && data.features.length > 0 && data.features[0] !== '') && (
                                            <ul className="mt-3 space-y-1">
                                                {data.features.filter(f => f !== '').slice(0, 5).map((feature, i) => (
                                                    <li key={i} className="text-xs flex items-center gap-1">
                                                        <span className="w-1 h-1 bg-success rounded-full"></span>
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>

                                    <div className="text-xs text-base-content/50 space-y-1">
                                        <p>• Slug: <code className="bg-base-200 px-1 rounded">{plan.slug}</code></p>
                                        <p>• Dibuat: {new Date(plan.created_at).toLocaleDateString('id-ID')}</p>
                                        <p>• Status: {plan.is_active ? 'Aktif' : 'Nonaktif'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>

            <ConfirmDialog
                open={showDelete}
                onClose={() => setShowDelete(false)}
                onConfirm={handleDelete}
                title="Hapus Paket"
                message={`Yakin ingin menghapus paket "${plan.name}"? Paket yang sudah digunakan dalam langganan mungkin akan terpengaruh.`}
                confirmLabel="Hapus"
                variant="error"
            />
        </AdminLayout>
    );
}

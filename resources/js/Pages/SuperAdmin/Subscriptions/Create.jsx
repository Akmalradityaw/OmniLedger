import { useForm, Link } from '@inertiajs/react';
import { ArrowLeft, Save, CreditCard, Store, Calendar, CheckCircle, Upload, Clock, Calculator } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';
import { useRef, useEffect, useMemo } from 'react';
import { formatCurrency } from '@/Lib/utils';

export default function Create({ stores, selectedStore, plans }) {
    const fileInputRef = useRef(null);

    const { data, setData, post, processing, errors } = useForm({
        store_id: selectedStore?.id || '',
        plan: plans?.[0]?.slug || 'basic',
        price: plans?.[0]?.price || 0,
        start_date: new Date().toISOString().substring(0, 10),
        duration_months: 1,
        end_date: '',
        status: 'active',
        payment_proof: null,
    });

    // Auto-calculate end_date & price saat plan, start_date, atau duration berubah
    useEffect(() => {
        if (data.start_date && data.duration_months) {
            const start = new Date(data.start_date);
            const end = new Date(start);
            end.setMonth(end.getMonth() + parseInt(data.duration_months));
            setData('end_date', end.toISOString().substring(0, 10));
        }
    }, [data.start_date, data.duration_months]);

    useEffect(() => {
        const selectedPlan = plans?.find(p => p.slug === data.plan);
        if (selectedPlan) {
            const totalPrice = selectedPlan.price * parseInt(data.duration_months || 1);
            setData('price', totalPrice);
        }
    }, [data.plan, data.duration_months]);

    const selectedPlan = plans?.find(p => p.slug === data.plan);

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('admin.subscriptions.store'));
    };

    return (
        <AdminLayout>
            <div className="flex items-center gap-4 mb-6">
                <Link href={route('admin.subscriptions.index')} className="btn btn-ghost btn-sm btn-circle">
                    <ArrowLeft className="w-5 h-5" />
                </Link>
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Tambah Langganan</h1>
                    <p className="text-sm text-base-content/60 mt-1">Buat langganan baru untuk toko</p>
                </div>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Form - 2 kolom */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Pilih Toko */}
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Store className="w-5 h-5 text-primary" />
                                    Pilih Toko
                                </h3>
                                <div className="form-control mt-4">
                                    <select
                                        value={data.store_id}
                                        onChange={(e) => setData('store_id', e.target.value)}
                                        className={`select select-bordered w-full ${errors.store_id ? 'select-error' : ''}`}
                                    >
                                        <option value="">Pilih toko...</option>
                                        {stores?.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}
                                    </select>
                                    {errors.store_id && <span className="text-error text-xs mt-1">{errors.store_id}</span>}
                                </div>
                            </div>
                        </div>

                        {/* Detail Langganan */}
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-primary" />
                                    Detail Langganan
                                </h3>
                                <div className="space-y-4 mt-4">
                                    {/* Start Date */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Calendar className="w-3 h-3" /> Tanggal Mulai
                                            </span>
                                        </label>
                                        <input
                                            type="date"
                                            value={data.start_date}
                                            onChange={(e) => setData('start_date', e.target.value)}
                                            className="input input-bordered w-full"
                                        />
                                        {errors.start_date && <span className="text-error text-xs mt-1">{errors.start_date}</span>}
                                    </div>

                                    {/* Duration */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Clock className="w-3 h-3" /> Durasi (Bulan)
                                            </span>
                                        </label>
                                        <div className="flex gap-2">
                                            <input
                                                type="number"
                                                min="1"
                                                max="120"
                                                value={data.duration_months}
                                                onChange={(e) => setData('duration_months', parseInt(e.target.value) || 1)}
                                                className="input input-bordered w-32"
                                            />
                                            <div className="flex gap-1">
                                                {[1, 3, 6, 12].map((m) => (
                                                    <button
                                                        key={m}
                                                        type="button"
                                                        onClick={() => setData('duration_months', m)}
                                                        className={`btn btn-sm ${data.duration_months === m ? 'btn-primary' : 'btn-outline'}`}
                                                    >
                                                        {m}
                                                    </button>
                                                ))}
                                            </div>
                                        </div>
                                        {errors.duration_months && <span className="text-error text-xs mt-1">{errors.duration_months}</span>}
                                    </div>

                                    {/* End Date (auto-calculated) */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Calendar className="w-3 h-3" /> Tanggal Berakhir
                                            </span>
                                        </label>
                                        <input
                                            type="date"
                                            value={data.end_date}
                                            onChange={(e) => setData('end_date', e.target.value)}
                                            className="input input-bordered w-full bg-base-200"
                                        />
                                        <label className="label">
                                            <span className="label-text-alt text-base-content/50">Otomatis dihitung dari tanggal mulai + durasi</span>
                                        </label>
                                        {errors.end_date && <span className="text-error text-xs mt-1">{errors.end_date}</span>}
                                    </div>

                                    {/* Price */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Calculator className="w-3 h-3" /> Total Harga (Rp)
                                            </span>
                                        </label>
                                        <input
                                            type="number"
                                            value={data.price}
                                            onChange={(e) => setData('price', e.target.value)}
                                            className={`input input-bordered w-full text-lg font-bold ${errors.price ? 'input-error' : ''}`}
                                        />
                                        {errors.price && <span className="text-error text-xs mt-1">{errors.price}</span>}
                                    </div>

                                    {/* Status */}
                                    <div className="form-control">
                                        <label className="label"><span className="label-text font-medium">Status</span></label>
                                        <select value={data.status} onChange={(e) => setData('status', e.target.value)} className="select select-bordered w-full">
                                            <option value="active">Aktif</option>
                                            <option value="expired">Expired</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </div>

                                    {/* Upload */}
                                    <div className="form-control">
                                        <label className="label">
                                            <span className="label-text font-medium flex items-center gap-1">
                                                <Upload className="w-3 h-3" /> Bukti Pembayaran
                                            </span>
                                        </label>
                                        <input
                                            ref={fileInputRef}
                                            type="file"
                                            accept="image/*,application/pdf"
                                            onChange={(e) => setData('payment_proof', e.target.files[0])}
                                            className="file-input file-input-bordered w-full"
                                        />
                                        {data.payment_proof && (
                                            <p className="text-xs text-success mt-1">✓ {data.payment_proof.name}</p>
                                        )}
                                        {errors.payment_proof && <span className="text-error text-xs mt-1">{errors.payment_proof}</span>}
                                    </div>

                                    {/* Ringkasan */}
                                    {selectedPlan && data.duration_months > 0 && (
                                        <div className="alert bg-primary/5 border border-primary/20">
                                            <div className="text-sm">
                                                <p className="font-medium">Ringkasan:</p>
                                                <p>
                                                    <strong>{selectedPlan.name}</strong> @{formatCurrency(selectedPlan.price)} × {data.duration_months} bulan = <strong className="text-primary">{formatCurrency(data.price)}</strong>
                                                </p>
                                                {data.start_date && data.end_date && (
                                                    <p className="text-xs text-base-content/50 mt-1">
                                                        Periode: {new Date(data.start_date).toLocaleDateString('id-ID')} - {new Date(data.end_date).toLocaleDateString('id-ID')}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar - Pilih Paket */}
                    <div>
                        <div className="card bg-base-100 shadow-sm border border-base-300 sticky top-20">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <CreditCard className="w-5 h-5 text-primary" />
                                    Pilih Paket
                                </h3>
                                <div className="space-y-3 mt-4">
                                    {plans?.map((plan) => (
                                        <button
                                            key={plan.slug}
                                            type="button"
                                            onClick={() => setData('plan', plan.slug)}
                                            className={`w-full text-left p-4 rounded-xl border-2 transition-all ${data.plan === plan.slug
                                                ? 'border-primary bg-primary/5 shadow-md shadow-primary/10'
                                                : 'border-base-300 hover:border-primary/50 hover:bg-base-50'
                                                }`}
                                        >
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <p className="font-bold text-base-content">{plan.name}</p>
                                                    <p className="text-xs text-base-content/50 mt-0.5">{plan.description}</p>
                                                </div>
                                                {data.plan === plan.slug && (
                                                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                                                )}
                                            </div>
                                            <p className="text-lg font-bold text-primary mt-2">
                                                {formatCurrency(plan.price)}<span className="text-sm font-normal text-base-content/50">/bln</span>
                                            </p>
                                            {plan.features && plan.features.length > 0 && (
                                                <ul className="mt-2 space-y-1">
                                                    {plan.features.slice(0, 5).map((feature, i) => (
                                                        <li key={i} className="text-xs text-base-content/60 flex items-center gap-1">
                                                            <span className="w-1 h-1 bg-success rounded-full"></span>
                                                            {feature}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </button>
                                    ))}
                                </div>
                                <div className="mt-6 space-y-2">
                                    <button type="submit" className="btn btn-primary w-full gap-2" disabled={processing}>
                                        <Save className="w-4 h-4" />
                                        {processing ? 'Menyimpan...' : 'Simpan Langganan'}
                                    </button>
                                    <Link href={route('admin.subscriptions.index')} className="btn btn-ghost w-full">Batal</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}

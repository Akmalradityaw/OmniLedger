import { useForm } from '@inertiajs/react';
import { Save, Globe, Shield, Mail, Store } from 'lucide-react';
import AdminLayout from '@/Components/Layout/AdminLayout';

export default function Index({ settings, timezones }) {
    const { data, setData, put, processing } = useForm({
        app_name: settings.app_name || '',
        app_url: settings.app_url || '',
        timezone: settings.timezone || 'Asia/Jakarta',
        date_format: settings.date_format || 'd/m/Y',
        currency: settings.currency || 'Rp',
        trial_days: settings.trial_days || 14,
        max_login_attempts: settings.max_login_attempts || 5,
        lockout_minutes: settings.lockout_minutes || 30,
        smtp_host: settings.smtp_host || '',
        smtp_port: settings.smtp_port || '',
        smtp_username: settings.smtp_username || '',
        smtp_encryption: settings.smtp_encryption || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('admin.settings.update'));
    };

    return (
        <AdminLayout>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Pengaturan Global</h1>
                    <p className="text-sm text-base-content/60 mt-1">Konfigurasi aplikasi</p>
                </div>
                <button onClick={handleSubmit} className="btn btn-primary gap-2" disabled={processing}>
                    <Save className="w-4 h-4" />
                    {processing ? 'Menyimpan...' : 'Simpan Semua Pengaturan'}
                </button>
            </div>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Kiri */}
                    <div className="space-y-6">
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Store className="w-5 h-5 text-primary" /> Umum
                                </h3>
                                <div className="space-y-4 mt-4">
                                    <div className="form-control">
                                        <label className="label"><span className="label-text font-medium">Nama Aplikasi</span></label>
                                        <input type="text" value={data.app_name} onChange={(e) => setData('app_name', e.target.value)} className="input input-bordered w-full" placeholder="OmniLedger" />
                                    </div>
                                    <div className="form-control">
                                        <label className="label"><span className="label-text font-medium">URL Aplikasi</span></label>
                                        <input type="text" value={data.app_url} onChange={(e) => setData('app_url', e.target.value)} className="input input-bordered w-full" placeholder="https://sistemtoko.test" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="form-control">
                                            <label className="label"><span className="label-text font-medium">Timezone</span></label>
                                            <select value={data.timezone} onChange={(e) => setData('timezone', e.target.value)} className="select select-bordered w-full">
                                                {['Asia/Jakarta', 'Asia/Makassar', 'Asia/Jayapura'].map(tz => <option key={tz} value={tz}>{tz}</option>)}
                                            </select>
                                        </div>
                                        <div className="form-control">
                                            <label className="label"><span className="label-text font-medium">Format Tanggal</span></label>
                                            <select value={data.date_format} onChange={(e) => setData('date_format', e.target.value)} className="select select-bordered w-full">
                                                <option value="d/m/Y">DD/MM/YYYY</option>
                                                <option value="Y-m-d">YYYY-MM-DD</option>
                                                <option value="m/d/Y">MM/DD/YYYY</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="form-control">
                                            <label className="label"><span className="label-text font-medium">Mata Uang</span></label>
                                            <input type="text" value={data.currency} onChange={(e) => setData('currency', e.target.value)} className="input input-bordered w-full" placeholder="Rp" />
                                        </div>
                                        <div className="form-control">
                                            <label className="label"><span className="label-text font-medium">Masa Trial (Hari)</span></label>
                                            <input type="number" value={data.trial_days} onChange={(e) => setData('trial_days', e.target.value)} className="input input-bordered w-full" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Shield className="w-5 h-5 text-primary" /> Keamanan
                                </h3>
                                <div className="grid grid-cols-2 gap-4 mt-4">
                                    <div className="form-control">
                                        <label className="label"><span className="label-text font-medium">Max Percobaan Login</span></label>
                                        <input type="number" value={data.max_login_attempts} onChange={(e) => setData('max_login_attempts', e.target.value)} className="input input-bordered w-full" />
                                    </div>
                                    <div className="form-control">
                                        <label className="label"><span className="label-text font-medium">Waktu Lockout (Menit)</span></label>
                                        <input type="number" value={data.lockout_minutes} onChange={(e) => setData('lockout_minutes', e.target.value)} className="input input-bordered w-full" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Kanan */}
                    <div className="space-y-6">
                        <div className="card bg-base-100 shadow-sm border border-base-300">
                            <div className="card-body">
                                <h3 className="card-title text-base flex items-center gap-2">
                                    <Mail className="w-5 h-5 text-primary" /> Email (SMTP)
                                </h3>
                                <div className="grid grid-cols-2 gap-4 mt-4">
                                    <div className="form-control">
                                        <label className="label"><span className="label-text font-medium">SMTP Host</span></label>
                                        <input type="text" value={data.smtp_host} onChange={(e) => setData('smtp_host', e.target.value)} className="input input-bordered w-full" placeholder="smtp.gmail.com" />
                                    </div>
                                    <div className="form-control">
                                        <label className="label"><span className="label-text font-medium">SMTP Port</span></label>
                                        <input type="number" value={data.smtp_port} onChange={(e) => setData('smtp_port', e.target.value)} className="input input-bordered w-full" placeholder="587" />
                                    </div>
                                    <div className="form-control">
                                        <label className="label"><span className="label-text font-medium">SMTP Username</span></label>
                                        <input type="text" value={data.smtp_username} onChange={(e) => setData('smtp_username', e.target.value)} className="input input-bordered w-full" />
                                    </div>
                                    <div className="form-control">
                                        <label className="label"><span className="label-text font-medium">Encryption</span></label>
                                        <select value={data.smtp_encryption} onChange={(e) => setData('smtp_encryption', e.target.value)} className="select select-bordered w-full">
                                            <option value="">Pilih...</option>
                                            <option value="tls">TLS</option>
                                            <option value="ssl">SSL</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="alert bg-info/10 border border-info/20 text-sm mt-4">
                                    <span>ℹ️ Harga paket diatur melalui menu <strong>Paket Langganan</strong>. Password SMTP diatur melalui file .env (MAIL_PASSWORD).</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </form>
        </AdminLayout>
    );
}

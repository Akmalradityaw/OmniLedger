import { useForm } from '@inertiajs/react';
import { Save } from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import PageHeader from '@/Components/UI/PageHeader';
import FormSection from '@/Components/Form/FormSection';
import InputGroup from '@/Components/Form/InputGroup';
import SelectGroup from '@/Components/Form/SelectGroup';
import ImageUpload from '@/Components/Form/ImageUpload';
import ColorPicker from '@/Components/Form/ColorPicker';

export default function Index({ settings }) {
    const { data, setData, put, processing } = useForm({
        // General
        store_name: settings.store_name || '',
        store_address: settings.store_address || '',
        store_phone: settings.store_phone || '',
        store_email: settings.store_email || '',
        store_logo: null,
        remove_logo: false,
        primary_color: settings.primary_color || '#F59E0B',
        secondary_color: settings.secondary_color || '#3B82F6',
        footer_text: settings.footer_text || 'Terima Kasih',

        // POS
        receipt_header: settings.receipt_header || '',
        receipt_footer: settings.receipt_footer || 'Terima Kasih Telah Berbelanja',
        auto_print: settings.auto_print || 'true',
        paper_size: settings.paper_size || '58mm',

        // Tax & Discount
        tax_percentage: settings.tax_percentage || '11',
        max_discount_cashier: settings.max_discount_cashier || '10',

        // Notification
        notify_low_stock: settings.notify_low_stock || 'true',
        notify_subscription: settings.notify_subscription || 'true',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('store.settings.update'));
    };

    return (
        <AppLayout>
            <PageHeader
                title="Pengaturan Toko"
                subtitle="Konfigurasi toko, POS, dan notifikasi"
            />

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Kolom Kiri */}
                    <div className="space-y-6">
                        {/* General */}
                        <FormSection title="Umum" description="Informasi dasar toko Anda">
                            <div className="space-y-4">
                                <ImageUpload
                                    label="Logo Toko"
                                    previewUrl={settings.store_logo && !data.remove_logo ? `/storage/${settings.store_logo}` : null}
                                    onChange={(file) => {
                                        setData('store_logo', file);
                                        setData('remove_logo', false);
                                    }}
                                    onRemove={() => {
                                        setData('store_logo', null);
                                        setData('remove_logo', true);
                                    }}
                                />

                                <InputGroup
                                    label="Nama Toko"
                                    value={data.store_name}
                                    onChange={(e) => setData('store_name', e.target.value)}
                                    placeholder="Nama toko Anda"
                                />

                                <div className="form-control w-full">
                                    <label className="label py-1">
                                        <span className="label-text font-medium">Alamat</span>
                                    </label>
                                    <textarea
                                        value={data.store_address}
                                        onChange={(e) => setData('store_address', e.target.value)}
                                        className="textarea textarea-bordered w-full text-base-content"
                                        rows={3}
                                        placeholder="Alamat lengkap toko"
                                    ></textarea>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <InputGroup
                                        label="Telepon"
                                        value={data.store_phone}
                                        onChange={(e) => setData('store_phone', e.target.value)}
                                        placeholder="0812-3456-7890"
                                    />
                                    <InputGroup
                                        label="Email"
                                        type="email"
                                        value={data.store_email}
                                        onChange={(e) => setData('store_email', e.target.value)}
                                        placeholder="toko@email.com"
                                    />
                                </div>

                                <InputGroup
                                    label="Teks Footer"
                                    value={data.footer_text}
                                    onChange={(e) => setData('footer_text', e.target.value)}
                                    placeholder="Terima Kasih"
                                />
                            </div>
                        </FormSection>

                        {/* POS Settings */}
                        <FormSection title="Pengaturan POS" description="Konfigurasi Point of Sale">
                            <div className="space-y-4">
                                <div className="form-control w-full">
                                    <label className="label py-1">
                                        <span className="label-text font-medium">Header Struk</span>
                                    </label>
                                    <textarea
                                        value={data.receipt_header}
                                        onChange={(e) => setData('receipt_header', e.target.value)}
                                        className="textarea textarea-bordered w-full text-base-content"
                                        rows={2}
                                        placeholder="Teks di atas struk"
                                    ></textarea>
                                </div>

                                <div className="form-control w-full">
                                    <label className="label py-1">
                                        <span className="label-text font-medium">Footer Struk</span>
                                    </label>
                                    <textarea
                                        value={data.receipt_footer}
                                        onChange={(e) => setData('receipt_footer', e.target.value)}
                                        className="textarea textarea-bordered w-full text-base-content"
                                        rows={2}
                                        placeholder="Terima Kasih Telah Berbelanja"
                                    ></textarea>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <SelectGroup
                                        label="Cetak Otomatis"
                                        value={data.auto_print}
                                        onChange={(e) => setData('auto_print', e.target.value)}
                                        options={[
                                            { value: 'true', label: 'Ya, langsung cetak' },
                                            { value: 'false', label: 'Tidak, manual' },
                                        ]}
                                    />
                                    <SelectGroup
                                        label="Ukuran Kertas Struk"
                                        value={data.paper_size}
                                        onChange={(e) => setData('paper_size', e.target.value)}
                                        options={[
                                            { value: '58mm', label: '58mm (Standar)' },
                                            { value: '80mm', label: '80mm (Lebar)' },
                                        ]}
                                    />
                                </div>
                            </div>
                        </FormSection>
                    </div>

                    {/* Kolom Kanan */}
                    <div className="space-y-6">
                        {/* Theme Colors */}
                        <FormSection title="Tema Warna" description="Sesuaikan warna tampilan toko">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <ColorPicker
                                    label="Warna Utama (Primary)"
                                    value={data.primary_color}
                                    onChange={(color) => setData('primary_color', color)}
                                />
                                <ColorPicker
                                    label="Warna Sekunder"
                                    value={data.secondary_color}
                                    onChange={(color) => setData('secondary_color', color)}
                                />
                            </div>
                        </FormSection>

                        {/* Tax & Discount */}
                        <FormSection title="Pajak & Diskon" description="Atur pajak dan batasan diskon">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <InputGroup
                                    label="Pajak Default (%)"
                                    type="number"
                                    value={data.tax_percentage}
                                    onChange={(e) => setData('tax_percentage', e.target.value)}
                                    placeholder="11"
                                />
                                <InputGroup
                                    label="Maksimal Diskon Kasir (%)"
                                    type="number"
                                    value={data.max_discount_cashier}
                                    onChange={(e) => setData('max_discount_cashier', e.target.value)}
                                    placeholder="10"
                                />
                            </div>
                        </FormSection>

                        {/* Notification */}
                        <FormSection title="Notifikasi" description="Atur notifikasi dan alert">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <SelectGroup
                                    label="Notifikasi Stok Menipis"
                                    value={data.notify_low_stock}
                                    onChange={(e) => setData('notify_low_stock', e.target.value)}
                                    options={[
                                        { value: 'true', label: 'Aktif' },
                                        { value: 'false', label: 'Nonaktif' },
                                    ]}
                                />
                                <SelectGroup
                                    label="Notifikasi Langganan"
                                    value={data.notify_subscription}
                                    onChange={(e) => setData('notify_subscription', e.target.value)}
                                    options={[
                                        { value: 'true', label: 'Aktif' },
                                        { value: 'false', label: 'Nonaktif' },
                                    ]}
                                />
                            </div>
                        </FormSection>
                    </div>
                </div>

                {/* Save Button - HANYA DI SINI */}
                <div className="flex justify-end mt-6">
                    <button
                        type="submit"
                        className="btn btn-primary gap-2"
                        disabled={processing}
                    >
                        {processing ? (
                            <><span className="loading loading-spinner loading-xs"></span> Menyimpan...</>
                        ) : (
                            <><Save className="w-4 h-4" /> Simpan Semua Pengaturan</>
                        )}
                    </button>
                </div>
            </form>
        </AppLayout>
    );
}

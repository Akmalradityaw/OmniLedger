import { Link, useForm } from '@inertiajs/react';
import AuthLayout from '@/Components/Layout/AuthLayout';
import InputGroup from '@/Components/Form/InputGroup';

export default function Register() {
    const { data, setData, post, processing, errors } = useForm({
        store_name: '',
        name: '',
        email: '',
        phone: '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('register'));
    };

    return (
        <AuthLayout title="Daftar Toko Baru">
            <form onSubmit={handleSubmit} className="space-y-4">
                <InputGroup
                    label="Nama Toko"
                    value={data.store_name}
                    onChange={(e) => setData('store_name', e.target.value)}
                    error={errors.store_name}
                    placeholder="Toko Berkah Jaya"
                />

                <InputGroup
                    label="Nama Pemilik"
                    value={data.name}
                    onChange={(e) => setData('name', e.target.value)}
                    error={errors.name}
                    placeholder="Budi Santoso"
                />

                <InputGroup
                    label="Email"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    placeholder="owner@tokoberkah.com"
                />

                <InputGroup
                    label="Telepon (Opsional)"
                    value={data.phone}
                    onChange={(e) => setData('phone', e.target.value)}
                    error={errors.phone}
                    placeholder="0812-3456-7890"
                />

                <InputGroup
                    label="Password"
                    type="password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    placeholder="Minimal 8 karakter"
                />

                <InputGroup
                    label="Konfirmasi Password"
                    type="password"
                    value={data.password_confirmation}
                    onChange={(e) => setData('password_confirmation', e.target.value)}
                    error={errors.password_confirmation}
                    placeholder="Ulangi password"
                />

                <button type="submit" className="btn btn-primary w-full" disabled={processing}>
                    {processing ? (
                        <>
                            <span className="loading loading-spinner loading-sm"></span>
                            Mendaftarkan...
                        </>
                    ) : (
                        'Daftar Sekarang'
                    )}
                </button>
            </form>

            <p className="text-center text-sm mt-6">
                Sudah punya akun?{' '}
                <Link href={route('login')} className="text-primary font-semibold hover:underline">
                    Login
                </Link>
            </p>
        </AuthLayout>
    );
}

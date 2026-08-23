import { Link, useForm } from '@inertiajs/react';
import AuthLayout from '@/Components/Layout/AuthLayout';
import InputGroup from '@/Components/Form/InputGroup';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <AuthLayout title="Lupa Password">
            <p className="text-sm text-base-content/70 mb-6">
                Masukkan email Anda dan kami akan mengirimkan link untuk mereset password.
            </p>

            {status && (
                <div className="alert alert-success mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{status}</span>
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <InputGroup
                    label="Email"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    placeholder="email@toko.com"
                />

                <button type="submit" className="btn btn-primary w-full" disabled={processing}>
                    {processing ? (
                        <>
                            <span className="loading loading-spinner loading-sm"></span>
                            Mengirim...
                        </>
                    ) : (
                        'Kirim Link Reset'
                    )}
                </button>
            </form>

            <p className="text-center text-sm mt-6">
                <Link href={route('login')} className="text-primary hover:underline">
                    ← Kembali ke Login
                </Link>
            </p>
        </AuthLayout>
    );
}

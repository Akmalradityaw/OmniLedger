import { useForm } from '@inertiajs/react';
import AuthLayout from '@/Components/Layout/AuthLayout';
import InputGroup from '@/Components/Form/InputGroup';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors } = useForm({
        password: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('password.confirm'));
    };

    return (
        <AuthLayout title="Konfirmasi Password">
            <div className="text-center mb-6">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-warning/10 rounded-full mb-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-warning" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                </div>
                <p className="text-sm text-base-content/60">
                    Ini adalah area aman. Konfirmasi password Anda untuk melanjutkan.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <InputGroup
                    label="Password"
                    type="password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    placeholder="Masukkan password Anda"
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                    }
                    autoFocus
                />

                <button type="submit" className="btn btn-primary w-full" disabled={processing}>
                    {processing ? (
                        <>
                            <span className="loading loading-spinner loading-sm"></span>
                            Mengkonfirmasi...
                        </>
                    ) : (
                        'Konfirmasi'
                    )}
                </button>
            </form>
        </AuthLayout>
    );
}

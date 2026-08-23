import { useForm } from '@inertiajs/react';
import AuthLayout from '@/Components/Layout/AuthLayout';
import InputGroup from '@/Components/Form/InputGroup';

export default function ResetPassword({ token, email }) {
    const { data, setData, post, processing, errors } = useForm({
        token: token,
        email: email,
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('password.update'));
    };

    return (
        <AuthLayout title="Reset Password">
            <form onSubmit={handleSubmit} className="space-y-4">
                <InputGroup
                    label="Email"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    readOnly
                />

                <InputGroup
                    label="Password Baru"
                    type="password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    placeholder="Minimal 8 karakter"
                />

                <InputGroup
                    label="Konfirmasi Password Baru"
                    type="password"
                    value={data.password_confirmation}
                    onChange={(e) => setData('password_confirmation', e.target.value)}
                    error={errors.password_confirmation}
                    placeholder="Ulangi password"
                />

                <button type="submit" className="btn btn-primary w-full" disabled={processing}>
                    {processing ? 'Menyimpan...' : 'Reset Password'}
                </button>
            </form>
        </AuthLayout>
    );
}

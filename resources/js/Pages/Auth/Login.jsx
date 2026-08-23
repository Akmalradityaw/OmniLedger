import { Link, useForm } from '@inertiajs/react';
import AuthLayout from '@/Components/Layout/AuthLayout';
import InputGroup from '@/Components/Form/InputGroup';

export default function Login({ can_reset_password }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('login'));
    };

    return (
        <AuthLayout title="Login">
            <form onSubmit={handleSubmit} className="space-y-4">
                <InputGroup
                    label="Email"
                    type="email"
                    value={data.email}
                    onChange={(e) => setData('email', e.target.value)}
                    error={errors.email}
                    placeholder="email@toko.com"
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                        </svg>
                    }
                />

                <InputGroup
                    label="Password"
                    type="password"
                    value={data.password}
                    onChange={(e) => setData('password', e.target.value)}
                    error={errors.password}
                    placeholder="••••••••"
                    icon={
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                        </svg>
                    }
                />

                <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={data.remember}
                            onChange={(e) => setData('remember', e.target.checked)}
                            className="checkbox checkbox-sm checkbox-primary"
                        />
                        <span className="text-sm">Ingat saya</span>
                    </label>

                    {can_reset_password && (
                        <Link href={route('password.request')} className="text-sm text-primary hover:underline">
                            Lupa password?
                        </Link>
                    )}
                </div>

                <button type="submit" className="btn btn-primary w-full" disabled={processing}>
                    {processing ? (
                        <>
                            <span className="loading loading-spinner loading-sm"></span>
                            Loading...
                        </>
                    ) : (
                        'Login'
                    )}
                </button>
            </form>

            <div className="divider text-sm text-base-content/50">atau</div>

            <p className="text-center text-sm">
                Belum punya akun?{' '}
                <Link href={route('register')} className="text-primary font-semibold hover:underline">
                    Daftar Sekarang
                </Link>
            </p>
        </AuthLayout>
    );
}

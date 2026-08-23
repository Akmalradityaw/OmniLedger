import { Link, useForm } from '@inertiajs/react';
import AuthLayout from '@/Components/Layout/AuthLayout';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const handleResend = () => {
        post(route('verification.send'));
    };

    return (
        <AuthLayout title="Verifikasi Email">
            <div className="text-center space-y-4">
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-20 h-20 bg-info/10 rounded-full">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-info" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                </div>

                <div>
                    <h2 className="text-xl font-bold">Verifikasi Email Anda</h2>
                    <p className="text-sm text-base-content/60 mt-2">
                        Kami telah mengirimkan link verifikasi ke email Anda.
                        Silakan periksa inbox atau folder spam.
                    </p>
                </div>

                {status === 'verification-link-sent' && (
                    <div className="alert alert-success">
                        <span>✅ Link verifikasi baru telah dikirim ke email Anda.</span>
                    </div>
                )}

                <div className="divider text-sm text-base-content/40">atau</div>

                <div className="space-y-3">
                    <button
                        onClick={handleResend}
                        disabled={processing}
                        className="btn btn-primary w-full"
                    >
                        {processing ? (
                            <>
                                <span className="loading loading-spinner loading-sm"></span>
                                Mengirim ulang...
                            </>
                        ) : (
                            'Kirim Ulang Email Verifikasi'
                        )}
                    </button>

                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="btn btn-ghost w-full"
                    >
                        Logout
                    </Link>
                </div>
            </div>
        </AuthLayout>
    );
}

<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Auth\Events\Verified;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class VerifyEmailController extends Controller
{
    /**
     * Show email verification notice.
     */
    public function show(): \Inertia\Response
    {
        return $this->inertia('Auth/VerifyEmail');
    }

    /**
     * Verify email.
     */
    public function verify(Request $request): RedirectResponse
    {
        $user = $request->user();

        if (!hash_equals((string) $request->route('id'), (string) $user->getKey())) {
            abort(403, 'Link verifikasi tidak valid.');
        }

        if (!hash_equals((string) $request->route('hash'), sha1($user->getEmailForVerification()))) {
            abort(403, 'Link verifikasi tidak valid.');
        }

        if ($user->hasVerifiedEmail()) {
            return redirect()->intended(
                $user->isSuperAdmin() ? route('admin.dashboard') : route('store.dashboard')
            );
        }

        if ($user->markEmailAsVerified()) {
            event(new Verified($user));
        }

        $this->flashSuccess('Email berhasil diverifikasi.');

        return redirect()->intended(
            $user->isSuperAdmin() ? route('admin.dashboard') : route('store.dashboard')
        );
    }

    /**
     * Resend verification email.
     */
    public function resend(Request $request): RedirectResponse
    {
        if ($request->user()->hasVerifiedEmail()) {
            return redirect()->intended();
        }

        $request->user()->sendEmailVerificationNotification();

        $this->flashSuccess('Link verifikasi baru telah dikirim ke email Anda.');

        return back();
    }
}
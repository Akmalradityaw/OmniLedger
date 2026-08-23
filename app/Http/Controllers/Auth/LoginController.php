<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\LoginRequest;
use App\Models\ActivityLog;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Response;

class LoginController extends Controller
{
    /**
     * Show login form.
     */
    public function showLoginForm(): Response
    {
        return $this->inertia('Auth/Login', [
            'can_reset_password' => true,
        ]);
    }

    /**
     * Handle login request.
     */
    public function login(LoginRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        // PISAHKAN: credentials hanya email & password
        $credentials = [
            'email' => $validated['email'],
            'password' => $validated['password'],
        ];

        // Ambil remember secara terpisah
        $remember = $request->boolean('remember', false);

        // Attempt login
        if (!Auth::attempt($credentials, $remember)) {
            // Log failed attempt
            ActivityLog::create([
                'store_id' => null,
                'user_id' => null,
                'action' => 'login',
                'module' => 'auth',
                'description' => "Login gagal untuk email: {$validated['email']}",
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
            ]);

            return back()
                ->withErrors(['email' => 'Email atau password salah.'])
                ->withInput($request->only('email'));
        }

        $user = Auth::user();

        // Cek apakah user aktif
        if (!$user->is_active) {
            Auth::logout();

            return back()
                ->withErrors(['email' => 'Akun Anda dinonaktifkan. Hubungi administrator.'])
                ->withInput($request->only('email'));
        }

        // Cek subscription toko (kecuali Super Admin)
        if (!$user->isSuperAdmin() && $user->store) {
            if ($user->store->status === 'suspended') {
                Auth::logout();

                return back()
                    ->withErrors(['email' => 'Toko Anda ditangguhkan. Hubungi administrator.']);
            }
        }

        // Regenerate session
        $request->session()->regenerate();

        // Update last login
        $user->update(['last_login_at' => now()]);

        // Log successful login
        ActivityLog::create([
            'store_id' => $user->store_id,
            'user_id' => $user->id,
            'action' => 'login',
            'module' => 'auth',
            'description' => "{$user->name} berhasil login",
            'ip_address' => $request->ip(),
            'user_agent' => $request->userAgent(),
        ]);

        $isAdmin = $user->isSuperAdmin() || $user->roles()->where('is_admin', true)->exists();

        if ($isAdmin) {
            return redirect()->intended(route('admin.dashboard'));
        }

        return redirect()->intended(route('store.dashboard'));
    }

    /**
     * Logout.
     */
    public function logout(Request $request): RedirectResponse
    {
        $user = $request->user();

        // Log logout
        if ($user) {
            ActivityLog::create([
                'store_id' => $user->store_id,
                'user_id' => $user->id,
                'action' => 'logout',
                'module' => 'auth',
                'description' => "{$user->name} logout",
                'ip_address' => $request->ip(),
                'user_agent' => $request->userAgent(),
            ]);
        }

        Auth::guard('web')->logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect()->route('login');
    }
}

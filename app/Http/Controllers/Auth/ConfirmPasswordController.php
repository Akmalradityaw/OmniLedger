<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Response;

class ConfirmPasswordController extends Controller
{
    /**
     * Show confirm password form.
     */
    public function show(): Response
    {
        return $this->inertia('Auth/ConfirmPassword');
    }

    /**
     * Confirm password.
     */
    public function confirm(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'password' => 'required|current_password',
        ]);

        $request->session()->put('auth.password_confirmed_at', time());

        return redirect()->intended();
    }
}
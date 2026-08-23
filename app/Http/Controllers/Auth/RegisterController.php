<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Http\Requests\Auth\RegisterRequest;
use App\Models\Plan;
use App\Models\Role;
use App\Models\Store;
use App\Models\Subscription;
use App\Models\User;
use Illuminate\Auth\Events\Registered;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Inertia\Response;

class RegisterController extends Controller
{
    public function showRegistrationForm(): Response
    {
        return $this->inertia('Auth/Register');
    }

    public function register(RegisterRequest $request): RedirectResponse
    {
        $validated = $request->validated();

        DB::transaction(function () use ($validated) {
            // Ambil default plan dari DB
            $defaultPlan = Plan::where('slug', 'basic')->first();
            $planSlug = $defaultPlan ? $defaultPlan->slug : 'basic';

            // 1. Buat Store
            $store = Store::create([
                'name' => $validated['store_name'],
                'slug' => Str::slug($validated['store_name']),
                'email' => $validated['email'],
                'phone' => $validated['phone'] ?? null,
                'subscription_plan' => $planSlug,
                'subscription_expired_at' => now()->addDays(config('app.trial_days', 14)),
                'status' => 'active',
                'primary_color' => '#F59E0B',
            ]);

            // 2. Buat Subscription record untuk trial
            Subscription::create([
                'store_id' => $store->id,
                'plan' => $planSlug,
                'price' => 0,
                'start_date' => now()->format('Y-m-d'),
                'end_date' => now()->addDays(config('app.trial_days', 14))->format('Y-m-d'),
                'status' => 'active',
            ]);

            // 3. Buat User Owner
            $user = User::create([
                'store_id' => $store->id,
                'name' => $validated['name'],
                'email' => $validated['email'],
                'password' => Hash::make($validated['password']),
                'is_active' => true,
            ]);

            // 4. Assign role 'owner'
            $ownerRole = Role::where('name', 'owner')->first();
            if ($ownerRole) {
                $user->roles()->attach($ownerRole->id);
            }

            // 5. Login langsung
            auth()->login($user);

            // 6. Trigger event registered
            event(new Registered($user));
        });

        $this->flashSuccess('Pendaftaran berhasil! Selamat datang di OmniLedger. Anda mendapatkan masa trial 14 hari.');

        return redirect()->route('store.dashboard');
    }
}

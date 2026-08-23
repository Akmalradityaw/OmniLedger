<?php

namespace App\Http\Controllers\SuperAdmin;

use App\Http\Controllers\Controller;
use App\Services\SettingService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Response;

class GlobalSettingController extends Controller
{
    protected SettingService $settingService;

    public function __construct(SettingService $settingService)
    {
        $this->settingService = $settingService;
    }

    /**
     * Show global settings form.
     */
    public function index(): Response
    {
        return $this->inertia('SuperAdmin/Settings/Index', [
            'settings' => [
                'app_name' => $this->settingService->get('app_name', null, config('app.name')),
                'app_url' => $this->settingService->get('app_url', null, config('app.url')),
                'timezone' => $this->settingService->get('timezone', null, 'Asia/Jakarta'),
                'date_format' => $this->settingService->get('date_format', null, 'd/m/Y'),
                'currency' => $this->settingService->get('currency', null, 'Rp'),
                'trial_days' => $this->settingService->get('trial_days', null, 14),
                'max_login_attempts' => $this->settingService->get('max_login_attempts', null, 5),
                'lockout_minutes' => $this->settingService->get('lockout_minutes', null, 30),
                'smtp_host' => $this->settingService->get('smtp_host'),
                'smtp_port' => $this->settingService->get('smtp_port'),
                'smtp_username' => $this->settingService->get('smtp_username'),
                'smtp_encryption' => $this->settingService->get('smtp_encryption'),
            ],
            'timezones' => \DateTimeZone::listIdentifiers(),
        ]);
    }

    /**
     * Update global settings.
     */
    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'app_name' => 'nullable|string|max:255',
            'app_url' => 'nullable|url|max:255',
            'timezone' => 'nullable|string|max:50',
            'date_format' => 'nullable|string|max:20',
            'currency' => 'nullable|string|max:10',
            'trial_days' => 'nullable|integer|min:1|max:365',
            'max_login_attempts' => 'nullable|integer|min:1|max:10',
            'lockout_minutes' => 'nullable|integer|min:1|max:1440',
            'smtp_host' => 'nullable|string|max:255',
            'smtp_port' => 'nullable|integer|min:1|max:65535',
            'smtp_username' => 'nullable|string|max:255',
            'smtp_encryption' => 'nullable|string|in:tls,ssl',
        ]);

        foreach ($validated as $key => $value) {
            if ($value !== null) {
                $this->settingService->set(
                    key: $key,
                    value: $value,
                    storeId: null,
                    group: $this->getGroupForKey($key)
                );
            }
        }

        $this->flashSuccess('Pengaturan global berhasil disimpan.');

        return back();
    }

    private function getGroupForKey(string $key): string
    {
        return match (true) {
            str_contains($key, 'smtp') => 'email',
            in_array($key, ['max_login_attempts', 'lockout_minutes']) => 'security',
            default => 'general',
        };
    }
}

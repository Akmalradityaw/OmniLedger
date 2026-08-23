<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Http\Requests\Store\StoreSettingRequest;
use App\Services\SettingService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Response;

class SettingController extends Controller
{
    protected SettingService $settingService;

    public function __construct(SettingService $settingService)
    {
        $this->settingService = $settingService;
    }

    /**
     * Show store settings form.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;
        $store = $request->user()->store;

        return $this->inertia('Store/Settings/Index', [
            'settings' => [
                // General - dari stores table (bukan settings table)
                'store_name' => $store->name ?? '',
                'store_address' => $store->address ?? '',
                'store_phone' => $store->phone ?? '',
                'store_email' => $store->email ?? '',
                'store_logo' => $store->logo ?? '',
                'primary_color' => $store->primary_color ?? '#F59E0B',
                'secondary_color' => $store->secondary_color ?? '#3B82F6',
                'footer_text' => $store->footer_text ?? 'Terima Kasih',

                // POS - dari SettingService
                'receipt_header' => $this->settingService->get('receipt_header', $storeId, ''),
                'receipt_footer' => $this->settingService->get('receipt_footer', $storeId, 'Terima Kasih Telah Berbelanja'),
                'auto_print' => $this->settingService->get('auto_print', $storeId, 'true'),
                'paper_size' => $this->settingService->get('paper_size', $storeId, '58mm'),

                // Tax & Discount - dari SettingService
                'tax_percentage' => $this->settingService->get('tax_percentage', $storeId, '11'),
                'max_discount_cashier' => $this->settingService->get('max_discount_cashier', $storeId, '10'),

                // Notification - dari SettingService
                'notify_low_stock' => $this->settingService->get('notify_low_stock', $storeId, 'true'),
                'notify_subscription' => $this->settingService->get('notify_subscription', $storeId, 'true'),
            ],
        ]);
    }

    /**
     * Update store settings.
     */
    public function update(StoreSettingRequest $request): RedirectResponse
    {
        $storeId = $request->user()->store_id;
        $validated = $request->validated();
        $store = $request->user()->store;

        // Handle remove logo
        if ($request->boolean('remove_logo')) {
            $oldLogo = $store->logo;
            if ($oldLogo && Storage::disk('public')->exists($oldLogo)) {
                Storage::disk('public')->delete($oldLogo);
            }
            $store->update(['logo' => null]);
        }

        // Upload logo baru jika ada
        if ($request->hasFile('store_logo')) {
            $oldLogo = $store->logo;
            if ($oldLogo && Storage::disk('public')->exists($oldLogo)) {
                Storage::disk('public')->delete($oldLogo);
            }

            $path = $request->file('store_logo')->store('logos', 'public');
            $store->update(['logo' => $path]);
        }

        // Update stores table (primary_color, secondary_color, name, address, dll)
        $store->update([
            'name' => $validated['store_name'] ?? $store->name,
            'address' => $validated['store_address'] ?? $store->address,
            'phone' => $validated['store_phone'] ?? $store->phone,
            'email' => $validated['store_email'] ?? $store->email,
            'primary_color' => $validated['primary_color'] ?? $store->primary_color,
            'secondary_color' => $validated['secondary_color'] ?? $store->secondary_color,
            'footer_text' => $validated['footer_text'] ?? $store->footer_text,
        ]);

        // Update settings table (POS, tax, notification)
        $settingKeys = [
            'receipt_header',
            'receipt_footer',
            'auto_print',
            'paper_size',
            'tax_percentage',
            'max_discount_cashier',
            'notify_low_stock',
            'notify_subscription'
        ];

        foreach ($settingKeys as $key) {
            if (isset($validated[$key]) && $validated[$key] !== null) {
                $type = $this->getTypeForKey($key);
                $group = $this->getGroupForKey($key);
                $this->settingService->set($key, $validated[$key], $storeId, $type, $group);
            }
        }

        $this->flashSuccess('Pengaturan toko berhasil disimpan.');

        return back();
    }

    private function getTypeForKey(string $key): string
    {
        return match ($key) {
            'auto_print', 'notify_low_stock', 'notify_subscription' => 'boolean',
            'tax_percentage', 'max_discount_cashier' => 'number',
            'receipt_header', 'receipt_footer' => 'textarea',
            default => 'text',
        };
    }

    private function getGroupForKey(string $key): string
    {
        return match (true) {
            str_contains($key, 'receipt') || str_contains($key, 'auto_print') || str_contains($key, 'paper') => 'pos',
            str_contains($key, 'tax') || str_contains($key, 'discount') => 'tax',
            str_contains($key, 'notify') => 'notification',
            default => 'general',
        };
    }
}

<?php

namespace App\Services;

use App\Models\Setting;
use Illuminate\Support\Facades\Cache;

class SettingService
{
    /**
     * Mendapatkan nilai setting.
     * Cek di database toko dulu, kalau tidak ada cek setting global (store_id = NULL).
     */
    public function get(string $key, ?int $storeId = null, $default = null): mixed
    {
        // Cache key unik per store
        $cacheKey = "setting_{$storeId}_{$key}";

        return Cache::rememberForever($cacheKey, function () use ($key, $storeId, $default) {
            // 1. Cari setting spesifik toko
            if ($storeId) {
                $setting = Setting::where('store_id', $storeId)
                    ->where('key', $key)
                    ->first();
                if ($setting) {
                    return $this->castValue($setting->value, $setting->type);
                }
            }

            // 2. Cari setting global (store_id = NULL)
            $globalSetting = Setting::whereNull('store_id')
                ->where('key', $key)
                ->first();

            if ($globalSetting) {
                return $this->castValue($globalSetting->value, $globalSetting->type);
            }

            // 3. Return default
            return $default;
        });
    }

    /**
     * Mendapatkan semua setting untuk satu toko (untuk dikirim ke frontend Inertia).
     */
    public function getAllForStore(?int $storeId = null): array
    {
        $settings = [];
        $cacheKey = "all_settings_{$storeId}";

        return Cache::rememberForever($cacheKey, function () use ($storeId) {
            $query = Setting::where('store_id', $storeId)
                ->orWhereNull('store_id');

            return $query->get()->mapWithKeys(function ($setting) {
                return [$setting->key => $this->castValue($setting->value, $setting->type)];
            })->toArray();
        });
    }

    /**
     * Menyimpan atau mengupdate setting.
     */
    public function set(string $key, mixed $value, ?int $storeId = null, string $type = 'text', string $group = 'general'): Setting
    {
        $setting = Setting::updateOrCreate(
            ['store_id' => $storeId, 'key' => $key],
            ['value' => (string) $value, 'type' => $type, 'group' => $group]
        );

        // Hapus cache
        Cache::forget("setting_{$storeId}_{$key}");
        Cache::forget("all_settings_{$storeId}");

        return $setting;
    }

    /**
     * Cast value berdasarkan tipe.
     */
    private function castValue(string $value, string $type): mixed
    {
        return match ($type) {
            'number' => (float) $value,
            'boolean' => filter_var($value, FILTER_VALIDATE_BOOLEAN),
            default => $value,
        };
    }
}

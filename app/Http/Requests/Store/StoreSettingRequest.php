<?php

namespace App\Http\Requests\Store;

use Illuminate\Foundation\Http\FormRequest;

class StoreSettingRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();
        if (!$user) return false;
        if ($user->isSuperAdmin()) return true;
        return $user->hasPermission('manage_store_settings');
    }

    public function rules(): array
    {
        return [
            'store_name' => 'nullable|string|max:255',
            'store_address' => 'nullable|string|max:1000',
            'store_phone' => 'nullable|string|max:20',
            'store_email' => 'nullable|email|max:255',
            'store_logo' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
            'remove_logo' => 'nullable|boolean',
            'primary_color' => 'nullable|string|max:7',
            'secondary_color' => 'nullable|string|max:7',
            'footer_text' => 'nullable|string|max:255',
            'receipt_header' => 'nullable|string|max:500',
            'receipt_footer' => 'nullable|string|max:500',
            'auto_print' => 'nullable|in:true,false',
            'paper_size' => 'nullable|in:58mm,80mm',
            'tax_percentage' => 'nullable|numeric|min:0|max:100',
            'max_discount_cashier' => 'nullable|numeric|min:0|max:100',
            'notify_low_stock' => 'nullable|in:true,false',
            'notify_subscription' => 'nullable|in:true,false',
        ];
    }
}

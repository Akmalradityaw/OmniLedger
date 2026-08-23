<?php

namespace App\Http\Requests\SuperAdmin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreStoreRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isSuperAdmin() ?? false;
    }

    public function rules(): array
    {
        $storeId = $this->route('store')?->id;

        return [
            'name' => 'required|string|max:255',
            'domain' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('stores', 'domain')->ignore($storeId),
            ],
            'email' => 'nullable|email|max:255',
            'phone' => 'nullable|string|max:20',
            'address' => 'nullable|string|max:1000',
            'subscription_expired_at' => 'nullable|date',
            // GANTI: required -> sometimes (biar bisa di-set manual di controller)
            'status' => 'sometimes|required|in:active,suspended,expired',
        ];
    }

    public function attributes(): array
    {
        return [
            'name' => 'Nama Toko',
            'domain' => 'Domain',
            'email' => 'Email',
            'phone' => 'Telepon',
            'status' => 'Status',
        ];
    }
}

<?php

namespace App\Http\Requests\Store;

use Illuminate\Foundation\Http\FormRequest;

class StoreSupplierRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();
        if (!$user) return false;
        if ($user->isSuperAdmin()) return true;
        return $user->hasPermission('create_suppliers') || $user->hasPermission('edit_suppliers');
    }

    public function rules(): array
    {
        return [
            'name' => 'required|string|max:255',
            'contact_person' => 'nullable|string|max:255',
            'phone' => 'nullable|string|max:20',
            'email' => 'nullable|email|max:255',
            'address' => 'nullable|string|max:1000',
            'description' => 'nullable|string|max:1000',
        ];
    }

    public function attributes(): array
    {
        return [
            'name' => 'Nama Supplier',
            'contact_person' => 'Kontak Person',
            'phone' => 'Telepon',
            'email' => 'Email',
            'address' => 'Alamat',
        ];
    }
}

<?php

namespace App\Http\Requests\SuperAdmin;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class PlanRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isSuperAdmin() ?? false;
    }

    public function rules(): array
    {
        $planId = $this->route('plan')?->id;

        return [
            'slug' => [
                'required',
                'string',
                'max:50',
                Rule::unique('plans', 'slug')->ignore($planId),
            ],
            'name' => 'required|string|max:255',
            'price' => 'required|numeric|min:0',
            'description' => 'nullable|string|max:1000',
            'features' => 'nullable|array',
            'features.*' => 'string|max:255',
            'is_active' => 'boolean',
            'sort_order' => 'integer|min:0',
        ];
    }

    public function attributes(): array
    {
        return [
            'slug' => 'Slug',
            'name' => 'Nama Paket',
            'price' => 'Harga',
            'description' => 'Deskripsi',
            'features' => 'Fitur',
            'is_active' => 'Status Aktif',
            'sort_order' => 'Urutan',
        ];
    }
}

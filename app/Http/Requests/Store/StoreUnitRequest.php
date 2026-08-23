<?php

namespace App\Http\Requests\Store;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreUnitRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();
        if (!$user) return false;
        if ($user->isSuperAdmin()) return true;
        return $user->hasPermission('manage_units');
    }

    public function rules(): array
    {
        $storeId = $this->user()->store_id;
        $unitId = $this->route('unit')?->id;

        return [
            'name' => [
                'required',
                'string',
                'max:50',
                Rule::unique('units', 'name')
                    ->where('store_id', $storeId)
                    ->ignore($unitId),
            ],
            'abbreviation' => 'required|string|max:10',
        ];
    }

    public function attributes(): array
    {
        return [
            'name' => 'Nama Satuan',
            'abbreviation' => 'Singkatan',
        ];
    }
}

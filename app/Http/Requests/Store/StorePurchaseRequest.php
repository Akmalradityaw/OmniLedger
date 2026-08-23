<?php

namespace App\Http\Requests\Store;

use Illuminate\Foundation\Http\FormRequest;

class StorePurchaseRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();
        if (!$user) return false;
        if ($user->isSuperAdmin()) return true;
        return $user->hasPermission('create_purchases');
    }

    public function rules(): array
    {
        return [
            'supplier_id' => [
                'nullable',
                'exists:suppliers,id',
            ],
            'items' => [
                'required',
                'array',
                'min:1',
            ],
            'items.*.product_id' => [
                'required',
                'exists:products,id',
            ],
            'items.*.quantity' => [
                'required',
                'integer',
                'min:1',
            ],
            'items.*.purchase_price' => [
                'required',
                'numeric',
                'min:0',
            ],
            'notes' => [
                'nullable',
                'string',
                'max:1000',
            ],
        ];
    }

    public function attributes(): array
    {
        return [
            'supplier_id' => 'Supplier',
            'items' => 'Item Pembelian',
            'items.*.product_id' => 'Produk',
            'items.*.quantity' => 'Jumlah',
            'items.*.purchase_price' => 'Harga Beli',
        ];
    }
}

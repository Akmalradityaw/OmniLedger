<?php

namespace App\Http\Requests\Store;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreProductRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        $user = $this->user();

        if (!$user) return false;
        if ($user->isSuperAdmin()) return true;

        return $user->hasPermission('create_products');
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        $storeId = $this->user()->store_id;

        return [
            'product_code' => [
                'required',
                'string',
                'max:50',
                Rule::unique('products', 'product_code')->where(function ($query) use ($storeId) {
                    return $query->where('store_id', $storeId);
                })->ignore($this->route('product')),
            ],
            'name' => [
                'required',
                'string',
                'max:255',
            ],
            'category_id' => [
                'nullable',
                'exists:categories,id',
            ],
            'unit_id' => [
                'nullable',
                'exists:units,id',
            ],
            'purchase_price' => [
                'required',
                'numeric',
                'min:0',
            ],
            'selling_price' => [
                'required',
                'numeric',
                'min:0',
            ],
            'min_stock' => [
                'required',
                'integer',
                'min:0',
            ],
            'description' => [
                'nullable',
                'string',
                'max:2000',
            ],
            'is_active' => [
                'boolean',
            ],
        ];
    }

    /**
     * Custom attribute names.
     */
    public function attributes(): array
    {
        return [
            'product_code' => 'Kode Barang / Barcode',
            'name' => 'Nama Produk',
            'category_id' => 'Kategori',
            'unit_id' => 'Satuan',
            'purchase_price' => 'Harga Beli',
            'selling_price' => 'Harga Jual',
            'min_stock' => 'Minimum Stok',
        ];
    }

    /**
     * Custom error messages.
     */
    public function messages(): array
    {
        return [
            'product_code.unique' => 'Kode barang ini sudah digunakan di toko Anda.',
            'selling_price.min' => 'Harga jual tidak boleh negatif.',
            'purchase_price.min' => 'Harga beli tidak boleh negatif.',
        ];
    }
}

<?php

namespace App\Http\Requests\Store;

use Illuminate\Foundation\Http\FormRequest;

class StoreSaleRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();
        if (!$user) return false;
        if ($user->isSuperAdmin()) return true;
        return $user->hasPermission('do_sales');
    }

    public function rules(): array
    {
        return [
            'customer_name' => [
                'nullable',
                'string',
                'max:255',
            ],
            'customer_id' => [
                'nullable',
                'exists:customers,id',
            ],
            'payment_method' => [
                'required',
                'string',
                'in:cash,transfer,qris,credit',
            ],
            'reference_number' => [
                'nullable',
                'string',
                'max:100',
            ],
            'bank_name' => [
                'nullable',
                'string',
                'max:100',
            ],
            'bank_account_name' => [
                'nullable',
                'string',
                'max:100',
            ],
            'due_date' => [
                'nullable',
                'date',
            ],
            'paid_amount' => [
                'nullable',
                'numeric',
                'min:0',
            ],
            'change_amount' => [
                'nullable',
                'numeric',
                'min:0',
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
            'items.*.selling_price' => [
                'required',
                'numeric',
                'min:0',
            ],
            'items.*.discount' => [
                'nullable',
                'numeric',
                'min:0',
            ],
            'discount_type' => [
                'nullable',
                'string',
                'in:nominal,persen',
            ],
            'discount_value' => [
                'nullable',
                'numeric',
                'min:0',
            ],
            'discount_amount' => [
                'nullable',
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
            'customer_name' => 'Nama Customer',
            'customer_id' => 'Customer',
            'payment_method' => 'Metode Pembayaran',
            'reference_number' => 'Nomor Referensi',
            'bank_name' => 'Nama Bank',
            'bank_account_name' => 'Nama Pemilik Rekening',
            'due_date' => 'Tanggal Jatuh Tempo',
            'paid_amount' => 'Jumlah Dibayar',
            'change_amount' => 'Kembalian',
            'items' => 'Item Penjualan',
            'items.*.product_id' => 'Produk',
            'items.*.quantity' => 'Jumlah',
            'items.*.selling_price' => 'Harga Jual',
            'discount_type' => 'Tipe Diskon',
            'discount_value' => 'Nilai Diskon',
            'notes' => 'Catatan',
        ];
    }
}

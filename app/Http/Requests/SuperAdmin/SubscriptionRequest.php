<?php

namespace App\Http\Requests\SuperAdmin;

use Illuminate\Foundation\Http\FormRequest;

class SubscriptionRequest extends FormRequest
{
    public function authorize(): bool
    {
        return $this->user()?->isSuperAdmin() ?? false;
    }

    public function rules(): array
    {
        return [
            'store_id' => 'required|exists:stores,id',
            'plan' => 'required|string|exists:plans,slug', // GANTI: validasi ke tabel plans
            'price' => 'required|numeric|min:0',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after:start_date',
            'duration_months' => 'nullable|integer|min:1|max:120', // BARU
            'status' => 'required|in:active,expired,cancelled',
            'payment_proof' => 'nullable|image|mimes:jpg,jpeg,png,pdf|max:5120',
        ];
    }

    public function attributes(): array
    {
        return [
            'store_id' => 'Toko',
            'plan' => 'Paket',
            'price' => 'Harga',
            'start_date' => 'Tanggal Mulai',
            'end_date' => 'Tanggal Berakhir',
            'duration_months' => 'Durasi (Bulan)',
            'status' => 'Status',
            'payment_proof' => 'Bukti Pembayaran',
        ];
    }
}

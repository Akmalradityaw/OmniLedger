<?php

namespace App\Http\Requests\Store;

use Illuminate\Foundation\Http\FormRequest;

class StoreExpenseRequest extends FormRequest
{
    public function authorize(): bool
    {
        $user = $this->user();
        if (!$user) return false;
        if ($user->isSuperAdmin()) return true;
        return $user->hasPermission('create_expenses') || $user->hasPermission('edit_expenses');
    }

    public function rules(): array
    {
        return [
            'expense_category_id' => 'required|exists:expense_categories,id',
            'amount' => 'required|numeric|min:0',
            'description' => 'nullable|string|max:1000',
            'receipt_image' => 'nullable|image|mimes:jpg,jpeg,png,pdf|max:5120',
        ];
    }

    public function attributes(): array
    {
        return [
            'expense_category_id' => 'Kategori Pengeluaran',
            'amount' => 'Jumlah',
            'description' => 'Deskripsi',
            'receipt_image' => 'Bukti Pengeluaran',
        ];
    }
}

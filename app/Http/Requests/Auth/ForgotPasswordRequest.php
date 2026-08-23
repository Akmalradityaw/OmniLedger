<?php

namespace App\Http\Requests\Auth;

use Illuminate\Foundation\Http\FormRequest;

class ForgotPasswordRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'email' => 'required|email|exists:users,email',
        ];
    }

    public function attributes(): array
    {
        return [
            'email' => 'Email',
        ];
    }

    public function messages(): array
    {
        return [
            'email.exists' => 'Email tidak ditemukan di sistem kami.',
        ];
    }
}
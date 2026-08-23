<?php

namespace Database\Factories;

use App\Models\Sale;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\Factory;

class SaleFactory extends Factory
{
    protected $model = Sale::class;

    public function definition(): array
    {
        $date = fake()->dateTimeBetween('-3 months', 'now');
        // Gunakan random string untuk hindari duplikat
        $invoiceNumber = 'INV-' . rand(1, 5) . '-' . Carbon::parse($date)->format('Ymd') . '-' . strtoupper(fake()->unique()->lexify('????'));
        $subtotal = fake()->numberBetween(10000, 5000000);
        $discountAmount = fake()->optional(0.3)->numberBetween(1000, 50000) ?? 0;
        $grandTotal = $subtotal - $discountAmount;

        return [
            'store_id' => null,
            'invoice_number' => $invoiceNumber,
            'user_id' => null,
            'customer_name' => fake()->optional()->name(),
            'payment_method' => fake()->randomElement(['cash', 'transfer', 'qris', 'credit']),
            'subtotal' => $subtotal,
            'discount_type' => $discountAmount > 0 ? 'nominal' : null,
            'discount_value' => $discountAmount,
            'discount_amount' => $discountAmount,
            'grand_total' => $grandTotal,
            'notes' => fake()->optional()->sentence(),
            'created_at' => $date,
            'updated_at' => $date,
        ];
    }
}

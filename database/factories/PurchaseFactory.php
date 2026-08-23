<?php

namespace Database\Factories;

use App\Models\Purchase;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\Factory;

class PurchaseFactory extends Factory
{
    protected $model = Purchase::class;

    public function definition(): array
    {
        $date = fake()->dateTimeBetween('-3 months', 'now');
        // Gunakan random string untuk hindari duplikat
        $invoiceNumber = 'PO-' . rand(1, 5) . '-' . Carbon::parse($date)->format('Ymd') . '-' . strtoupper(fake()->unique()->lexify('????'));

        return [
            'store_id' => null,
            'invoice_number' => $invoiceNumber,
            'supplier_id' => null,
            'user_id' => null,
            'total_price' => 0,
            'notes' => fake()->optional()->sentence(),
            'created_at' => $date,
            'updated_at' => $date,
        ];
    }
}

<?php

namespace Database\Factories;

use App\Models\SaleItem;
use Illuminate\Database\Eloquent\Factories\Factory;

class SaleItemFactory extends Factory
{
    protected $model = SaleItem::class;

    public function definition(): array
    {
        $quantity = fake()->numberBetween(1, 10);
        $price = fake()->numberBetween(1000, 5000000);
        $discount = fake()->optional(0.2)->numberBetween(500, 10000) ?? 0;
        $subtotal = ($quantity * $price) - $discount;

        return [
            'sale_id' => null,
            'product_id' => null,
            'quantity' => $quantity,
            'selling_price' => $price,
            'discount' => $discount,
            'subtotal' => $subtotal,
        ];
    }
}

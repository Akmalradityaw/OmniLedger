<?php

namespace Database\Factories;

use App\Models\PurchaseItem;
use Illuminate\Database\Eloquent\Factories\Factory;

class PurchaseItemFactory extends Factory
{
    protected $model = PurchaseItem::class;

    public function definition(): array
    {
        $quantity = fake()->numberBetween(1, 50);
        $price = fake()->numberBetween(1000, 5000000);

        return [
            'purchase_id' => null,
            'product_id' => null,
            'quantity' => $quantity,
            'purchase_price' => $price,
            'subtotal' => $quantity * $price,
        ];
    }
}

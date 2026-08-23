<?php

namespace Database\Factories;

use App\Models\CashFlow;
use Illuminate\Database\Eloquent\Factories\Factory;

class CashFlowFactory extends Factory
{
    protected $model = CashFlow::class;

    public function definition(): array
    {
        $type = fake()->randomElement(['in', 'out']);
        $amount = fake()->numberBetween(10000, 5000000);

        return [
            'store_id' => null,
            'type' => $type,
            'amount' => $amount,
            'description' => fake()->sentence(),
            'reference_type' => null,
            'reference_id' => null,
            'created_at' => fake()->dateTimeBetween('-3 months', 'now'),
            'updated_at' => now(),
        ];
    }
}

<?php

namespace Database\Factories;

use App\Models\Expense;
use Illuminate\Database\Eloquent\Factories\Factory;

class ExpenseFactory extends Factory
{
    protected $model = Expense::class;

    public function definition(): array
    {
        return [
            'store_id' => null,
            'user_id' => null,
            'expense_category_id' => null,
            'amount' => fake()->numberBetween(50000, 5000000),
            'description' => fake()->sentence(),
            'receipt_image' => null,
            'created_at' => fake()->dateTimeBetween('-3 months', 'now'),
            'updated_at' => now(),
        ];
    }
}

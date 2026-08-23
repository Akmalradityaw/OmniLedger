<?php

namespace Database\Factories;

use App\Models\Subscription;
use Illuminate\Database\Eloquent\Factories\Factory;

class SubscriptionFactory extends Factory
{
    protected $model = Subscription::class;

    public function definition(): array
    {
        $startDate = fake()->dateTimeBetween('-6 months', '-1 month');
        $endDate = (clone $startDate)->modify('+1 month');

        return [
            'store_id' => null,
            'plan' => fake()->randomElement(['basic', 'premium', 'enterprise']),
            'price' => fake()->randomElement([50000, 150000, 500000]),
            'start_date' => $startDate->format('Y-m-d'),
            'end_date' => $endDate->format('Y-m-d'),
            'status' => 'active',
            'payment_proof' => null,
        ];
    }
}

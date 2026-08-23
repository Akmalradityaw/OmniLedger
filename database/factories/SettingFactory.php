<?php

namespace Database\Factories;

use App\Models\Setting;
use Illuminate\Database\Eloquent\Factories\Factory;

class SettingFactory extends Factory
{
    protected $model = Setting::class;

    public function definition(): array
    {
        return [
            'store_id' => null,
            'key' => fake()->word(),
            'value' => fake()->sentence(),
            'type' => 'text',
            'group' => 'general',
        ];
    }
}

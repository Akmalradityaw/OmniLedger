<?php

namespace Database\Factories;

use App\Models\Store;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class StoreFactory extends Factory
{
    protected $model = Store::class;

    public function definition(): array
    {
        $name = fake('id_ID')->company();
        $city = fake('id_ID')->city();

        return [
            'name' => $name,
            'slug' => Str::slug($name),
            'domain' => null,
            'email' => fake('id_ID')->companyEmail(),
            'phone' => fake('id_ID')->phoneNumber(),
            'address' => fake('id_ID')->address(),
            'logo' => null,
            'primary_color' => fake()->randomElement(['#F59E0B', '#3B82F6', '#10B981', '#8B5CF6', '#EC4899']),
            'secondary_color' => '#3B82F6',
            'footer_text' => 'Terima Kasih Telah Berbelanja',
            'subscription_plan' => 'basic',
            'subscription_expired_at' => now()->addDays(14),
            'status' => 'active',
        ];
    }
}

<?php

namespace Database\Seeders;

use App\Models\Plan;
use Illuminate\Database\Seeder;

class PlanSeeder extends Seeder
{
    public function run(): void
    {
        $plans = [
            [
                'slug' => 'basic',
                'name' => 'Basic',
                'price' => 50000,
                'description' => 'Cocok untuk toko kecil yang baru mulai',
                'features' => [
                    'Max 1.000 produk',
                    'Max 3 user',
                    '1 GB backup',
                    'Export Excel',
                ],
                'is_active' => true,
                'sort_order' => 1,
            ],
            [
                'slug' => 'premium',
                'name' => 'Premium',
                'price' => 150000,
                'description' => 'Untuk toko berkembang dengan lebih banyak fitur',
                'features' => [
                    'Max 5.000 produk',
                    'Max 10 user',
                    '5 GB backup',
                    'Export Excel & PDF',
                    'Multi-kasir support',
                ],
                'is_active' => true,
                'sort_order' => 2,
            ],
            [
                'slug' => 'enterprise',
                'name' => 'Enterprise',
                'price' => 500000,
                'description' => 'Solusi lengkap untuk bisnis besar',
                'features' => [
                    'Unlimited produk',
                    'Unlimited user',
                    '20 GB backup',
                    'Semua format export',
                    'Priority support',
                    'Custom domain',
                    'API access',
                ],
                'is_active' => true,
                'sort_order' => 3,
            ],
        ];

        foreach ($plans as $plan) {
            Plan::updateOrCreate(
                ['slug' => $plan['slug']],
                $plan
            );
        }

        $this->command->info('3 paket default berhasil dibuat: Basic, Premium, Enterprise');
    }
}

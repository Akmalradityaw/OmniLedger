<?php

namespace Database\Seeders;

use Database\Seeders\Demo\{
    CitramasPerabotanSeeder,
    SembakoMakmurSeeder,
    ElektronikJayaAbadiSeeder,
    BangunanSejahteraSeeder,
    ApotekSehatSentosaSeeder,
};
use Illuminate\Database\Seeder;

class DemoSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $this->command->info('🚀 Mulai seeding demo data...');
        $this->command->info('');

        $this->call([
            CitramasPerabotanSeeder::class,
            SembakoMakmurSeeder::class,
            ElektronikJayaAbadiSeeder::class,
            BangunanSejahteraSeeder::class,
            ApotekSehatSentosaSeeder::class,
        ]);

        $this->command->info('');
        $this->command->info('✅ Demo data selesai! 5 toko berhasil dibuat.');
    }
}

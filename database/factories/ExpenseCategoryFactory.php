<?php

namespace Database\Factories;

use App\Models\ExpenseCategory;
use Illuminate\Database\Eloquent\Factories\Factory;

class ExpenseCategoryFactory extends Factory
{
    protected $model = ExpenseCategory::class;

    private static array $categories = [
        'Listrik',
        'Air',
        'Internet',
        'Sewa Tempat',
        'Gaji Karyawan',
        'Transportasi',
        'Pemeliharaan',
        'Kebersihan',
        'Keamanan',
        'Pajak',
        'Iuran RT/RW',
        'Perlengkapan Kantor',
    ];

    private static int $index = 0;

    public function definition(): array
    {
        $name = self::$categories[self::$index % count(self::$categories)];
        self::$index++;

        return [
            'store_id' => null,
            'name' => $name,
        ];
    }
}

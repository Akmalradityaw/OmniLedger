<?php

namespace Database\Factories;

use App\Models\Supplier;
use Illuminate\Database\Eloquent\Factories\Factory;

class SupplierFactory extends Factory
{
    protected $model = Supplier::class;

    private static array $supplierPrefixes = [
        'CV',
        'PT',
        'UD',
        'Toko',
        'CV',
        'PT',
        'UD',
        'Toko',
    ];

    private static array $supplierNames = [
        'Maju Jaya',
        'Barokah',
        'Indah Perabot',
        'Plastik Sentosa',
        'Kaca Indah',
        'Indofood',
        'Wings',
        'Sumber Rejeki',
        'Tani Makmur',
        'Samsung Indonesia',
        'ASUS Indonesia',
        'Logitech',
        'Tech Data',
        'Semen Indonesia',
        'Nippon Paint',
        'Multi Bangunan',
        'Sinar Abadi',
        'Kimia Farma',
        'Dexa Medica',
        'Sehat Alam',
        'Kalbe Farma',
    ];

    private static int $index = 0;

    public function definition(): array
    {
        $prefix = self::$supplierPrefixes[self::$index % count(self::$supplierPrefixes)];
        $name = self::$supplierNames[self::$index % count(self::$supplierNames)];
        self::$index++;

        return [
            'store_id' => null,
            'name' => "{$prefix} {$name}",
            'contact_person' => fake('id_ID')->name(),
            'phone' => fake('id_ID')->phoneNumber(),
            'email' => fake('id_ID')->companyEmail(),
            'address' => fake('id_ID')->address(),
            'description' => fake('id_ID')->sentence(),
            'is_active' => true,
        ];
    }
}

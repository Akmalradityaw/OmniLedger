<?php

namespace Database\Factories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class CategoryFactory extends Factory
{
    protected $model = Category::class;

    private static array $categoryNames = [
        'Peralatan Dapur',
        'Peralatan Makan',
        'Perlengkapan Rumah',
        'Dekorasi',
        'Alat Kebersihan',
        'Peralatan Kamar Mandi',
        'Peralatan Elektrik',
        'Peralatan Masak',
        'Penyimpanan',
        'Aksesoris Rumah',
        'Beras & Sembako',
        'Makanan Ringan',
        'Minuman',
        'Bumbu Dapur',
        'Makanan Kaleng',
        'Perlengkapan Mandi',
        'Susu & Bayi',
        'Rokok & Herbal',
        'Smartphone',
        'Laptop & Komputer',
        'Aksesoris',
        'Audio & Speaker',
        'Kabel & Adaptor',
        'Penyimpanan Data',
        'Jaringan',
        'TV & Home Theater',
        'Semen & Pasir',
        'Cat & Pelapis',
        'Pipa & Sambungan',
        'Alat Listrik',
        'Alat Pertukangan',
        'Keramik & Lantai',
        'Atap & Plafon',
        'Kunci & Engsel',
        'Obat Bebas',
        'Obat Resep',
        'Vitamin & Suplemen',
        'Perlengkapan Bayi',
        'Perawatan Tubuh',
        'Alat Kesehatan',
        'Obat Herbal',
        'Masker & Sanitizer',
    ];

    private static int $index = 0;

    public function definition(): array
    {
        $name = self::$categoryNames[self::$index % count(self::$categoryNames)];
        self::$index++;

        return [
            'store_id' => null,
            'name' => $name,
            'slug' => Str::slug($name),
            'description' => fake('id_ID')->sentence(),
        ];
    }
}

<?php

namespace Database\Factories;

use App\Models\Unit;
use Illuminate\Database\Eloquent\Factories\Factory;

class UnitFactory extends Factory
{
    protected $model = Unit::class;

    private static array $units = [
        ['name' => 'Pcs', 'abbreviation' => 'pcs'],
        ['name' => 'Kilogram', 'abbreviation' => 'kg'],
        ['name' => 'Liter', 'abbreviation' => 'L'],
        ['name' => 'Box', 'abbreviation' => 'box'],
        ['name' => 'Set', 'abbreviation' => 'set'],
        ['name' => 'Pack', 'abbreviation' => 'pack'],
        ['name' => 'Meter', 'abbreviation' => 'm'],
        ['name' => 'Buah', 'abbreviation' => 'bh'],
        ['name' => 'Botol', 'abbreviation' => 'btl'],
        ['name' => 'Kotak', 'abbreviation' => 'ktk'],
    ];

    private static int $index = 0;

    public function definition(): array
    {
        $unit = self::$units[self::$index % count(self::$units)];
        self::$index++;

        return [
            'store_id' => null,
            'name' => $unit['name'],
            'abbreviation' => $unit['abbreviation'],
        ];
    }
}

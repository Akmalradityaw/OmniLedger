<?php

namespace Database\Factories;

use App\Models\Product;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Support\Str;

class ProductFactory extends Factory
{
    protected $model = Product::class;

    private static array $productNames = [
        // Perabotan
        'Panci Stainless 24cm',
        'Wajan Anti Lengket 28cm',
        'Piring Keramik 10pcs',
        'Gelas Kaca 6pcs',
        'Sendok Set 12pcs',
        'Pisau Dapur 3in1',
        'Baskom Besar',
        'Ember 10L',
        'Sapu Ijuk Premium',
        'Kain Pel Microfiber',
        'Magic Jar 1.8L',
        'Termos 1L',
        'Rak Piring 2 Tingkat',
        'Tempat Sampah Stainless',
        'Spatula Kayu',
        'Talenan Bambu',
        'Saringan Teh Stainless',
        'Parutan Keju',
        'Tupperware Set',
        'Botol Minum 1L',
        'Lilin Aroma Terapi',
        'Keset Kamar Mandi',
        'Gantungan Baju 10pcs',
        'Lemari Plastik 3 Susun',
        'Timbangan Dapur Digital',
        'Mixer Tangan',
        'Rice Cooker Mini',
        'Blender 2L',
        'Kompor Gas 2 Tungku',
        'Regulator Gas',
        // Sembako
        'Beras Premium 5kg',
        'Gula Pasir 1kg',
        'Minyak Goreng 2L',
        'Telur Ayam 1kg',
        'Mie Instan Goreng',
        'Kopi Bubuk Robusta',
        'Teh Celup 25pcs',
        'Susu Kental Manis',
        'Sabun Mandi Batang',
        'Shampoo 170ml',
        'Pasta Gigi 120g',
        'Sabun Cuci Piring',
        'Kecap Manis 600ml',
        'Saus Sambal 340ml',
        'Tepung Terigu 1kg',
        'Margarin 200g',
        'Keju Cheddar 170g',
        'Susu UHT 1L',
        'Roti Tawar',
        'Sarden Kaleng 155g',
        // Elektronik
        'Samsung Galaxy A54',
        'iPhone 15 Pro',
        'Xiaomi Redmi Note 13',
        'ASUS ROG Strix',
        'Lenovo ThinkPad',
        'Dell Inspiron 15',
        'Logitech Mouse Wireless',
        'Keyboard Mechanical',
        'Webcam HD 1080p',
        'Headset Bluetooth',
        'Speaker JBL',
        'Microphone Condenser',
        'Kabel HDMI 5m',
        'Adaptor USB-C',
        'Kabel LAN Cat6',
        'Flashdisk 64GB',
        'SSD 512GB',
        'Harddisk External 1TB',
        'Router WiFi 6',
        'Smart TV 43"',
        'Soundbar',
        // Bangunan
        'Semen Tiga Roda 50kg',
        'Pasir Bangunan 1m³',
        'Batu Bata Merah',
        'Cat Tembok Putih 5kg',
        'Cat Kayu Merah 1L',
        'Pipa PVC 2"',
        'Sambungan Pipa L',
        'Kabel Listrik 2.5mm',
        'Stop Kontak 4 Lubang',
        'Palu 500g',
        'Obeng Set',
        'Gergaji Kayu',
        'Keramik Lantai 40x40',
        'Genteng Metal',
        'Engsel Pintu 4"',
        'Kunci Tanam',
        'Lem Kayu 500g',
        'Amplas Roll',
        // Apotek
        'Paracetamol 500mg',
        'Amoxicillin 500mg',
        'Vitamin C 1000mg',
        'Vitamin D3 400IU',
        'Minyak Kayu Putih 100ml',
        'Bedak Bayi 100g',
        'Popok Bayi M',
        'Sabun Bayi',
        'Masker KN95 5pcs',
        'Hand Sanitizer 100ml',
        'Termometer Digital',
        'Tensimeter Digital',
        'Tolak Angin 12pcs',
        'Antangin 5pcs',
        'Madu 250ml',
    ];

    private static int $index = 0;

    public function definition(): array
    {
        $name = self::$productNames[self::$index % count(self::$productNames)];
        self::$index++;

        $purchasePrice = fake()->numberBetween(5000, 5000000);
        $sellingPrice = $purchasePrice + fake()->numberBetween(1000, 2000000);

        return [
            'store_id' => null,
            'category_id' => null,
            'unit_id' => null,
            'product_code' => 'BRG-' . strtoupper(Str::random(8)),
            'name' => $name,
            'slug' => Str::slug($name),
            'barcode_image' => null,
            'purchase_price' => $purchasePrice,
            'selling_price' => $sellingPrice,
            'stock' => fake()->numberBetween(0, 100),
            'min_stock' => 5,
            'description' => fake('id_ID')->sentence(),
            'is_active' => true,
        ];
    }
}

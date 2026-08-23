<?php

namespace Database\Seeders\Demo;

use App\Models\{
    Store,
    User,
    Category,
    Unit,
    Supplier,
    Product,
    Purchase,
    PurchaseItem,
    Sale,
    SaleItem,
    ExpenseCategory,
    Expense,
    CashFlow,
    Subscription,
};
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Carbon\Carbon;

class SembakoMakmurSeeder extends Seeder
{
    private int $storeId;
    private $store;
    private $owner;
    private $cashier;
    private $categories = [];
    private $units = [];
    private $suppliers = [];
    private $products = [];
    private $expenseCategories = [];

    public function run(): void
    {
        $this->createStore();
        $this->createSubscription();
        $this->createUsers();
        $this->createCategories();
        $this->createUnits();
        $this->createSuppliers();
        $this->createProducts();
        $this->createExpenseCategories();
        $this->createPurchases(10);
        $this->createSales(30);
        $this->createExpenses(10);

        $this->command->info('  ✅ Toko Sembako Makmur (Premium) - 25 produk, 10 pembelian, 30 penjualan, 10 pengeluaran');
    }

    private function createStore(): void
    {
        $this->store = Store::create([
            'name' => 'Toko Sembako Makmur',
            'slug' => 'toko-sembako-makmur',
            'email' => 'makmur.sembako@gmail.com',
            'phone' => '0341-9876543',
            'address' => 'Jl. Merdeka No. 12, Klojen, Malang, Jawa Timur 65111',
            'subscription_plan' => 'premium',
            'subscription_expired_at' => now()->addMonths(8),
            'status' => 'active',
            'primary_color' => '#10B981',
            'secondary_color' => '#047857',
            'footer_text' => 'Terima Kasih - Makmur Sembako, Sembako Murah Setiap Hari',
        ]);
        $this->storeId = $this->store->id;
    }

    private function createSubscription(): void
    {
        Subscription::create([
            'store_id' => $this->storeId,
            'plan' => 'premium',
            'price' => 150000,
            'start_date' => now()->subMonths(4)->format('Y-m-d'),
            'end_date' => now()->addMonths(8)->format('Y-m-d'),
            'status' => 'active',
        ]);
    }

    private function createUsers(): void
    {
        $this->owner = User::create([
            'store_id' => $this->storeId,
            'name' => 'Bambang Wijaya',
            'email' => 'bambang.wijaya@makmur.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHours(3),
        ]);
        $this->owner->roles()->attach(2);

        $this->cashier = User::create([
            'store_id' => $this->storeId,
            'name' => 'Ahmad Fauzi',
            'email' => 'ahmad.fauzi@makmur.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHour(),
        ]);
        $this->cashier->roles()->attach(7);

        User::create([
            'store_id' => $this->storeId,
            'name' => 'Sri Wahyuni',
            'email' => 'sri.wahyuni@makmur.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
        ])->roles()->attach(5);
    }

    private function createCategories(): void
    {
        $names = [
            'Beras & Sembako',
            'Makanan Ringan',
            'Minuman',
            'Bumbu Dapur',
            'Makanan Kaleng',
            'Perlengkapan Mandi',
            'Susu & Olahan',
            'Rokok & Lainnya',
        ];
        foreach ($names as $name) {
            $this->categories[] = Category::create([
                'store_id' => $this->storeId,
                'name' => $name,
                'slug' => Str::slug($name),
                'description' => 'Kategori ' . strtolower($name),
            ]);
        }
    }

    private function createUnits(): void
    {
        $units = [
            ['name' => 'Pcs', 'abbreviation' => 'pcs'],
            ['name' => 'Pack', 'abbreviation' => 'pack'],
            ['name' => 'Kilogram', 'abbreviation' => 'kg'],
            ['name' => 'Liter', 'abbreviation' => 'L'],
            ['name' => 'Botol', 'abbreviation' => 'btl'],
        ];
        foreach ($units as $u) {
            $this->units[] = Unit::create(['store_id' => $this->storeId, 'name' => $u['name'], 'abbreviation' => $u['abbreviation']]);
        }
    }

    private function createSuppliers(): void
    {
        $data = [
            ['name' => 'PT Indofood Sukses Makmur', 'contact_person' => 'Budi Santoso', 'phone' => '0811-2222-3333', 'email' => 'indofood@email.com', 'address' => 'Jl. Raya Bogor No. 1, Jakarta', 'description' => 'Distributor resmi produk Indofood'],
            ['name' => 'PT Wings Surya', 'contact_person' => 'Ani Wijaya', 'phone' => '0822-3333-4444', 'email' => 'wings@email.com', 'address' => 'Jl. Raya Surabaya No. 5, Surabaya', 'description' => 'Distributor sabun dan deterjen'],
            ['name' => 'UD Sumber Rejeki', 'contact_person' => 'Haji Sobri', 'phone' => '0833-4444-5555', 'email' => 'sumberrejeki@email.com', 'address' => 'Pasar Besar Malang Blok A-12', 'description' => 'Supplier beras dan gula'],
            ['name' => 'CV Tani Makmur', 'contact_person' => 'Sutrisno', 'phone' => '0844-5555-6666', 'email' => 'tanimakmur@email.com', 'address' => 'Jl. Pertanian No. 10, Batu', 'description' => 'Supplier sayur dan telur segar'],
            ['name' => 'PT Nestle Indonesia', 'contact_person' => 'Dian Permata', 'phone' => '0855-6666-7777', 'email' => 'nestle@email.com', 'address' => 'Jl. Raya Jakarta No. 50, Jakarta', 'description' => 'Distributor susu dan minuman'],
        ];
        foreach ($data as $s) {
            $this->suppliers[] = Supplier::create(array_merge($s, ['store_id' => $this->storeId, 'is_active' => true]));
        }
    }

    private function createProducts(): void
    {
        $data = [
            ['name' => 'Beras Premium Ramos 5kg', 'code' => 'SMB-BRS-001', 'purchase' => 62000, 'selling' => 78000, 'stock' => 50, 'cat' => 0, 'unit' => 1, 'min' => 10],
            ['name' => 'Beras Setra Ramos 10kg', 'code' => 'SMB-BRS-002', 'purchase' => 115000, 'selling' => 140000, 'stock' => 30, 'cat' => 0, 'unit' => 1, 'min' => 5],
            ['name' => 'Gula Pasir Putih 1kg', 'code' => 'SMB-GLA-001', 'purchase' => 12500, 'selling' => 16000, 'stock' => 80, 'cat' => 0, 'unit' => 1, 'min' => 15],
            ['name' => 'Minyak Goreng Bimoli 2L', 'code' => 'SMB-MYK-001', 'purchase' => 32000, 'selling' => 40000, 'stock' => 60, 'cat' => 0, 'unit' => 0, 'min' => 10],
            ['name' => 'Telur Ayam Negeri 1kg', 'code' => 'SMB-TLR-001', 'purchase' => 24000, 'selling' => 30000, 'stock' => 40, 'cat' => 0, 'unit' => 2, 'min' => 10],
            ['name' => 'Tepung Terigu Segitiga Biru 1kg', 'code' => 'SMB-TPG-001', 'purchase' => 11000, 'selling' => 15000, 'stock' => 45, 'cat' => 3, 'unit' => 1, 'min' => 8],
            ['name' => 'Mie Instan Indomie Goreng', 'code' => 'SMB-MIE-001', 'purchase' => 2500, 'selling' => 3500, 'stock' => 200, 'cat' => 1, 'unit' => 0, 'min' => 30],
            ['name' => 'Mie Instan Indomie Kuah', 'code' => 'SMB-MIE-002', 'purchase' => 2300, 'selling' => 3200, 'stock' => 180, 'cat' => 1, 'unit' => 0, 'min' => 30],
            ['name' => 'Kopi Kapal Api 500g', 'code' => 'SMB-KPI-001', 'purchase' => 38000, 'selling' => 48000, 'stock' => 30, 'cat' => 2, 'unit' => 1, 'min' => 5],
            ['name' => 'Teh Celup Sariwangi 25pcs', 'code' => 'SMB-TEH-001', 'purchase' => 6500, 'selling' => 8500, 'stock' => 100, 'cat' => 2, 'unit' => 3, 'min' => 20],
            ['name' => 'Susu Kental Manis Frisian Flag', 'code' => 'SMB-SKM-001', 'purchase' => 10500, 'selling' => 13500, 'stock' => 70, 'cat' => 6, 'unit' => 0, 'min' => 10],
            ['name' => 'Susu UHT Ultra Milk 1L', 'code' => 'SMB-SSU-001', 'purchase' => 16000, 'selling' => 20000, 'stock' => 40, 'cat' => 6, 'unit' => 3, 'min' => 8],
            ['name' => 'Kecap Manis Bango 600ml', 'code' => 'SMB-KCP-001', 'purchase' => 22000, 'selling' => 28000, 'stock' => 45, 'cat' => 3, 'unit' => 0, 'min' => 8],
            ['name' => 'Saus Sambal ABC 340ml', 'code' => 'SMB-SAU-001', 'purchase' => 9000, 'selling' => 12000, 'stock' => 55, 'cat' => 3, 'unit' => 0, 'min' => 10],
            ['name' => 'Sabun Mandi Lux Batang', 'code' => 'SMB-SBN-001', 'purchase' => 3500, 'selling' => 5000, 'stock' => 150, 'cat' => 5, 'unit' => 0, 'min' => 20],
            ['name' => 'Shampoo Sunsilk 170ml', 'code' => 'SMB-SHP-001', 'purchase' => 14000, 'selling' => 18000, 'stock' => 60, 'cat' => 5, 'unit' => 0, 'min' => 10],
            ['name' => 'Pasta Gigi Pepsodent 120g', 'code' => 'SMB-PSG-001', 'purchase' => 9000, 'selling' => 13000, 'stock' => 70, 'cat' => 5, 'unit' => 0, 'min' => 10],
            ['name' => 'Sabun Cuci Piring Sunlight 400ml', 'code' => 'SMB-SCP-001', 'purchase' => 6000, 'selling' => 9000, 'stock' => 80, 'cat' => 5, 'unit' => 0, 'min' => 15],
            ['name' => 'Margarin Blue Band 200g', 'code' => 'SMB-MRG-001', 'purchase' => 7000, 'selling' => 10000, 'stock' => 50, 'cat' => 3, 'unit' => 0, 'min' => 10],
            ['name' => 'Sarden ABC Kaleng 155g', 'code' => 'SMB-SRD-001', 'purchase' => 13000, 'selling' => 17000, 'stock' => 35, 'cat' => 4, 'unit' => 0, 'min' => 8],
            ['name' => 'Roti Tawar Sari Roti', 'code' => 'SMB-RTI-001', 'purchase' => 11000, 'selling' => 15000, 'stock' => 20, 'cat' => 1, 'unit' => 1, 'min' => 5],
            ['name' => 'Keju Kraft Cheddar 170g', 'code' => 'SMB-KJU-001', 'purchase' => 19000, 'selling' => 25000, 'stock' => 25, 'cat' => 6, 'unit' => 0, 'min' => 5],
            ['name' => 'Minyak Kayu Putih Cap Lang 100ml', 'code' => 'SMB-MKP-001', 'purchase' => 20000, 'selling' => 27000, 'stock' => 35, 'cat' => 5, 'unit' => 4, 'min' => 5],
            ['name' => 'Rokok Sampoerna Mild 16', 'code' => 'SMB-ROK-001', 'purchase' => 27000, 'selling' => 32000, 'stock' => 50, 'cat' => 7, 'unit' => 1, 'min' => 10],
            ['name' => 'Gas Elpiji 3kg', 'code' => 'SMB-GAS-001', 'purchase' => 18000, 'selling' => 22000, 'stock' => 25, 'cat' => 0, 'unit' => 0, 'min' => 5],
        ];

        foreach ($data as $p) {
            $this->products[] = Product::create([
                'store_id' => $this->storeId,
                'category_id' => $this->categories[$p['cat']]->id,
                'unit_id' => $this->units[$p['unit']]->id,
                'product_code' => $p['code'],
                'name' => $p['name'],
                'slug' => Str::slug($p['name']),
                'purchase_price' => $p['purchase'],
                'selling_price' => $p['selling'],
                'stock' => $p['stock'],
                'min_stock' => $p['min'],
                'is_active' => true,
                'description' => $p['name'] . ' - Produk berkualitas untuk kebutuhan sehari-hari',
            ]);
        }
    }

    private function createExpenseCategories(): void
    {
        $names = ['Listrik', 'Air', 'Internet', 'Sewa Tempat', 'Gaji Karyawan', 'Transportasi', 'Pemeliharaan', 'Kebersihan', 'Retribusi Pasar', 'Keamanan'];
        foreach ($names as $name) {
            $this->expenseCategories[] = ExpenseCategory::create(['store_id' => $this->storeId, 'name' => $name]);
        }
    }

    private function createPurchases(int $count): void
    {
        for ($i = 0; $i < $count; $i++) {
            $date = fake()->dateTimeBetween('-3 months', 'now');
            $invoice = 'PO-' . $this->storeId . '-' . Carbon::parse($date)->format('Ymd') . '-' . strtoupper(Str::random(4));
            $purchase = Purchase::create([
                'store_id' => $this->storeId,
                'invoice_number' => $invoice,
                'supplier_id' => $this->suppliers[array_rand($this->suppliers)]->id,
                'user_id' => $this->owner->id,
                'total_price' => 0,
                'notes' => 'Pembelian rutin ' . Carbon::parse($date)->format('F Y'),
                'created_at' => $date,
                'updated_at' => $date,
            ]);

            $totalPrice = 0;
            $selectedProducts = array_rand($this->products, rand(3, 6));
            if (!is_array($selectedProducts)) $selectedProducts = [$selectedProducts];

            foreach ($selectedProducts as $idx) {
                $product = $this->products[$idx];
                $qty = rand(10, 50);
                $price = $product->purchase_price;
                $subtotal = $qty * $price;
                $totalPrice += $subtotal;

                PurchaseItem::create([
                    'purchase_id' => $purchase->id,
                    'product_id' => $product->id,
                    'quantity' => $qty,
                    'purchase_price' => $price,
                    'subtotal' => $subtotal,
                ]);
                $product->increment('stock', $qty);
            }
            $purchase->update(['total_price' => $totalPrice]);
            CashFlow::create([
                'store_id' => $this->storeId,
                'type' => 'out',
                'amount' => $totalPrice,
                'description' => "Pembelian #{$invoice}",
                'reference_type' => 'purchase',
                'reference_id' => $purchase->id,
                'created_at' => $date,
            ]);
        }
    }

    private function createSales(int $count): void
    {
        $customers = ['Bu RT Marini', 'Pak RW Sutrisno', 'Mbak Ani', 'Om Budi', 'Ibu Sri Wahyuni', 'Pak Haji Sobri', 'Mas Dodi', 'Bu Lurah', 'Pak Camat', 'Mbak Rini'];

        for ($i = 0; $i < $count; $i++) {
            $date = fake()->dateTimeBetween('-3 months', 'now');
            $hour = rand(7, 21);
            $date->setTime($hour, rand(0, 59));
            $invoice = 'INV-' . $this->storeId . '-' . Carbon::parse($date)->format('Ymd') . '-' . strtoupper(Str::random(4));
            $itemCount = rand(1, 6);
            $selectedProducts = array_rand($this->products, $itemCount);
            if (!is_array($selectedProducts)) $selectedProducts = [$selectedProducts];

            $subtotal = 0;
            $items = [];

            foreach ($selectedProducts as $idx) {
                $product = $this->products[$idx];
                $qty = rand(1, 5);
                $price = $product->selling_price;
                $itemDiscount = rand(0, 1) ? rand(500, 3000) : 0;
                $itemSubtotal = ($qty * $price) - $itemDiscount;
                $subtotal += $itemSubtotal;
                $items[] = ['product_id' => $product->id, 'quantity' => $qty, 'selling_price' => $price, 'discount' => $itemDiscount, 'subtotal' => $itemSubtotal];
                $product->decrement('stock', $qty);
            }

            $discountAmount = rand(0, 1) ? rand(2000, 15000) : 0;
            $grandTotal = max(0, $subtotal - $discountAmount);

            $sale = Sale::create([
                'store_id' => $this->storeId,
                'invoice_number' => $invoice,
                'user_id' => rand(0, 1) ? $this->owner->id : $this->cashier->id,
                'customer_name' => $customers[array_rand($customers)],
                'payment_method' => fake()->randomElement(['cash', 'transfer', 'qris']),
                'subtotal' => $subtotal,
                'discount_type' => $discountAmount > 0 ? 'nominal' : null,
                'discount_value' => $discountAmount,
                'discount_amount' => $discountAmount,
                'grand_total' => $grandTotal,
                'notes' => fake()->optional()->sentence(),
                'created_at' => $date,
                'updated_at' => $date,
            ]);

            foreach ($items as $item) {
                SaleItem::create([
                    'sale_id' => $sale->id,
                    'product_id' => $item['product_id'],
                    'quantity' => $item['quantity'],
                    'selling_price' => $item['selling_price'],
                    'discount' => $item['discount'],
                    'subtotal' => $item['subtotal'],
                ]);
            }
            CashFlow::create([
                'store_id' => $this->storeId,
                'type' => 'in',
                'amount' => $grandTotal,
                'description' => "Penjualan #{$invoice}",
                'reference_type' => 'sale',
                'reference_id' => $sale->id,
                'created_at' => $date,
            ]);
        }
    }

    private function createExpenses(int $count): void
    {
        for ($i = 0; $i < $count; $i++) {
            $date = fake()->dateTimeBetween('-3 months', 'now');
            $cat = $this->expenseCategories[array_rand($this->expenseCategories)];
            $amount = match ($cat->name) {
                'Listrik' => rand(300000, 700000),
                'Air' => rand(80000, 200000),
                'Internet' => rand(250000, 450000),
                'Sewa Tempat' => rand(3000000, 6000000),
                'Gaji Karyawan' => rand(1800000, 3000000),
                'Transportasi' => rand(100000, 300000),
                'Pemeliharaan' => rand(200000, 800000),
                'Kebersihan' => rand(50000, 150000),
                'Retribusi Pasar' => rand(100000, 250000),
                'Keamanan' => rand(100000, 200000),
                default => rand(100000, 500000),
            };

            $expense = Expense::create([
                'store_id' => $this->storeId,
                'user_id' => $this->owner->id,
                'expense_category_id' => $cat->id,
                'amount' => $amount,
                'description' => "Pembayaran {$cat->name} periode " . Carbon::parse($date)->format('F Y'),
                'created_at' => $date,
            ]);
            CashFlow::create([
                'store_id' => $this->storeId,
                'type' => 'out',
                'amount' => $amount,
                'description' => "Pengeluaran: {$cat->name}",
                'reference_type' => 'expense',
                'reference_id' => $expense->id,
                'created_at' => $date,
            ]);
        }
    }
}

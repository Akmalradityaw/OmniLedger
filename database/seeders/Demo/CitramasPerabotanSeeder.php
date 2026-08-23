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

class CitramasPerabotanSeeder extends Seeder
{
    private int $storeId;
    private $store;
    private $owner;
    private $cashier;
    private $warehouse;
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
        $this->createSales(25);
        $this->createExpenses(10);

        $this->command->info('  ✅ Citramas Toko Perabotan (Premium) - 30 produk, 10 pembelian, 25 penjualan, 10 pengeluaran');
    }

    private function createStore(): void
    {
        $this->store = Store::create([
            'name' => 'Citramas Toko Perabotan',
            'slug' => 'citramas-toko-perabotan',
            'email' => 'citramas@gmail.com',
            'phone' => '0341-4567890',
            'address' => 'Jl. Raya Tumpang No. 45, Tumpang, Malang, Jawa Timur 65156',
            'subscription_plan' => 'premium',
            'subscription_expired_at' => now()->addMonths(6),
            'status' => 'active',
            'primary_color' => '#3B82F6',
            'secondary_color' => '#1E40AF',
            'footer_text' => 'Terima Kasih Telah Berbelanja di Citramas Perabotan - Solusi Perabotan Rumah Tangga Anda',
        ]);
        $this->storeId = $this->store->id;
    }

    private function createSubscription(): void
    {
        Subscription::create([
            'store_id' => $this->storeId,
            'plan' => 'premium',
            'price' => 150000,
            'start_date' => now()->subMonths(6)->format('Y-m-d'),
            'end_date' => now()->addMonths(6)->format('Y-m-d'),
            'status' => 'active',
        ]);
    }

    private function createUsers(): void
    {
        $this->owner = User::create([
            'store_id' => $this->storeId,
            'name' => 'Agus Prasetyo',
            'email' => 'agus.prasetyo@citramas.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHours(2),
        ]);
        $this->owner->roles()->attach(2); // owner

        $this->cashier = User::create([
            'store_id' => $this->storeId,
            'name' => 'Rina Marlina',
            'email' => 'rina.marlina@citramas.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHours(1),
        ]);
        $this->cashier->roles()->attach(7); // cashier

        $this->warehouse = User::create([
            'store_id' => $this->storeId,
            'name' => 'Dewi Sartika',
            'email' => 'dewi.sartika@citramas.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subDay(),
        ]);
        $this->warehouse->roles()->attach(5); // warehouse_staff
    }

    private function createCategories(): void
    {
        $names = [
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
            ['name' => 'Set', 'abbreviation' => 'set'],
            ['name' => 'Buah', 'abbreviation' => 'bh'],
            ['name' => 'Kotak', 'abbreviation' => 'ktk'],
            ['name' => 'Liter', 'abbreviation' => 'L'],
        ];
        foreach ($units as $u) {
            $this->units[] = Unit::create(['store_id' => $this->storeId, 'name' => $u['name'], 'abbreviation' => $u['abbreviation']]);
        }
    }

    private function createSuppliers(): void
    {
        $data = [
            ['name' => 'CV Maju Jaya Perabot', 'contact_person' => 'Hendra Wijaya', 'phone' => '0811-1111-1111', 'email' => 'majujaya@email.com', 'address' => 'Jl. Perak No. 10, Surabaya', 'description' => 'Supplier peralatan dapur stainless steel'],
            ['name' => 'UD Barokah Plastik', 'contact_person' => 'Slamet Riyadi', 'phone' => '0822-2222-2222', 'email' => 'barokah@email.com', 'address' => 'Jl. Semeru No. 20, Malang', 'description' => 'Supplier produk plastik rumah tangga'],
            ['name' => 'PT Indah Perabot Nusantara', 'contact_person' => 'Yanti Kusuma', 'phone' => '0833-3333-3333', 'email' => 'indahperabot@email.com', 'address' => 'Jl. Raya Pasuruan No. 5, Pasuruan', 'description' => 'Distributor perabotan rumah tangga'],
            ['name' => 'Toko Plastik Sentosa', 'contact_person' => 'Joko Susilo', 'phone' => '0844-4444-4444', 'email' => 'sentosa@email.com', 'address' => 'Jl. Bondowoso No. 3, Malang', 'description' => 'Supplier kontainer dan tempat penyimpanan'],
            ['name' => 'CV Kaca Indah', 'contact_person' => 'Sari Dewi', 'phone' => '0855-5555-5555', 'email' => 'kacaindah@email.com', 'address' => 'Jl. Taman No. 8, Sidoarjo', 'description' => 'Supplier gelas dan produk kaca'],
        ];
        foreach ($data as $s) {
            $this->suppliers[] = Supplier::create(array_merge($s, ['store_id' => $this->storeId, 'is_active' => true]));
        }
    }

    private function createProducts(): void
    {
        $data = [
            // Peralatan Dapur (cat 0)
            ['name' => 'Panci Stainless Steel 24cm', 'code' => 'BRG-PNC-001', 'purchase' => 85000, 'selling' => 120000, 'stock' => 45, 'cat' => 0, 'unit' => 0, 'min' => 10],
            ['name' => 'Wajan Anti Lengket 28cm', 'code' => 'BRG-WJN-001', 'purchase' => 95000, 'selling' => 135000, 'stock' => 38, 'cat' => 0, 'unit' => 0, 'min' => 8],
            ['name' => 'Saringan Teh Stainless', 'code' => 'BRG-SRN-001', 'purchase' => 10000, 'selling' => 18000, 'stock' => 50, 'cat' => 0, 'unit' => 2, 'min' => 15],
            ['name' => 'Baskom Stainless Besar', 'code' => 'BRG-BSK-001', 'purchase' => 25000, 'selling' => 40000, 'stock' => 60, 'cat' => 0, 'unit' => 2, 'min' => 10],
            // Peralatan Makan (cat 1)
            ['name' => 'Piring Keramik Putih 10pcs Set', 'code' => 'BRG-PRG-001', 'purchase' => 75000, 'selling' => 110000, 'stock' => 25, 'cat' => 1, 'unit' => 1, 'min' => 5],
            ['name' => 'Gelas Kaca Bening 6pcs Set', 'code' => 'BRG-GLS-001', 'purchase' => 45000, 'selling' => 65000, 'stock' => 50, 'cat' => 1, 'unit' => 1, 'min' => 10],
            ['name' => 'Sendok Makan Stainless 12pcs', 'code' => 'BRG-SDK-001', 'purchase' => 35000, 'selling' => 55000, 'stock' => 30, 'cat' => 1, 'unit' => 1, 'min' => 8],
            // Perlengkapan Rumah (cat 2)
            ['name' => 'Gantungan Baju Plastik 10pcs', 'code' => 'BRG-GNT-001', 'purchase' => 15000, 'selling' => 25000, 'stock' => 40, 'cat' => 2, 'unit' => 1, 'min' => 10],
            // Dekorasi (cat 3)
            ['name' => 'Lilin Aroma Terapi Lavender', 'code' => 'BRG-LLN-001', 'purchase' => 15000, 'selling' => 25000, 'stock' => 35, 'cat' => 3, 'unit' => 3, 'min' => 10],
            // Alat Kebersihan (cat 4)
            ['name' => 'Ember Plastik 10L', 'code' => 'BRG-EMB-001', 'purchase' => 18000, 'selling' => 30000, 'stock' => 40, 'cat' => 4, 'unit' => 2, 'min' => 10],
            ['name' => 'Sapu Ijuk Premium', 'code' => 'BRG-SPU-001', 'purchase' => 15000, 'selling' => 25000, 'stock' => 35, 'cat' => 4, 'unit' => 2, 'min' => 8],
            ['name' => 'Kain Pel Microfiber 40cm', 'code' => 'BRG-KPL-001', 'purchase' => 12000, 'selling' => 20000, 'stock' => 55, 'cat' => 4, 'unit' => 2, 'min' => 10],
            ['name' => 'Tempat Sampah Stainless 5L', 'code' => 'BRG-TPS-001', 'purchase' => 150000, 'selling' => 220000, 'stock' => 10, 'cat' => 4, 'unit' => 2, 'min' => 3],
            // Peralatan Kamar Mandi (cat 5)
            ['name' => 'Keset Kamar Mandi Anti Slip', 'code' => 'BRG-KST-001', 'purchase' => 20000, 'selling' => 35000, 'stock' => 25, 'cat' => 5, 'unit' => 2, 'min' => 5],
            // Peralatan Elektrik (cat 6)
            ['name' => 'Magic Jar 1.8L', 'code' => 'BRG-MJC-001', 'purchase' => 350000, 'selling' => 450000, 'stock' => 15, 'cat' => 6, 'unit' => 2, 'min' => 3],
            ['name' => 'Termos Panas 1L', 'code' => 'BRG-TRM-001', 'purchase' => 75000, 'selling' => 110000, 'stock' => 22, 'cat' => 6, 'unit' => 2, 'min' => 5],
            ['name' => 'Timbangan Dapur Digital', 'code' => 'BRG-TMB-001', 'purchase' => 65000, 'selling' => 95000, 'stock' => 20, 'cat' => 6, 'unit' => 2, 'min' => 5],
            ['name' => 'Mixer Tangan Elektrik 5 Speed', 'code' => 'BRG-MXR-001', 'purchase' => 150000, 'selling' => 225000, 'stock' => 10, 'cat' => 6, 'unit' => 2, 'min' => 3],
            ['name' => 'Rice Cooker Mini 0.6L', 'code' => 'BRG-RCC-001', 'purchase' => 250000, 'selling' => 350000, 'stock' => 12, 'cat' => 6, 'unit' => 2, 'min' => 3],
            ['name' => 'Blender Kaca 2L', 'code' => 'BRG-BLD-001', 'purchase' => 300000, 'selling' => 425000, 'stock' => 8, 'cat' => 6, 'unit' => 2, 'min' => 2],
            // Peralatan Masak (cat 7)
            ['name' => 'Pisau Dapur Set 3in1', 'code' => 'BRG-PSD-001', 'purchase' => 55000, 'selling' => 85000, 'stock' => 20, 'cat' => 7, 'unit' => 1, 'min' => 5],
            ['name' => 'Spatula Kayu Jati', 'code' => 'BRG-SPT-001', 'purchase' => 8000, 'selling' => 15000, 'stock' => 70, 'cat' => 7, 'unit' => 2, 'min' => 10],
            ['name' => 'Talenan Bambu Organik', 'code' => 'BRG-TLN-001', 'purchase' => 15000, 'selling' => 25000, 'stock' => 45, 'cat' => 7, 'unit' => 2, 'min' => 8],
            ['name' => 'Parutan Keju Stainless', 'code' => 'BRG-PRT-001', 'purchase' => 12000, 'selling' => 20000, 'stock' => 30, 'cat' => 7, 'unit' => 2, 'min' => 8],
            ['name' => 'Kompor Gas 2 Tungku', 'code' => 'BRG-KMP-001', 'purchase' => 450000, 'selling' => 650000, 'stock' => 6, 'cat' => 7, 'unit' => 2, 'min' => 2],
            ['name' => 'Regulator Gas SNI', 'code' => 'BRG-RGL-001', 'purchase' => 85000, 'selling' => 125000, 'stock' => 15, 'cat' => 7, 'unit' => 2, 'min' => 3],
            // Penyimpanan (cat 8)
            ['name' => 'Rak Piring 2 Tingkat', 'code' => 'BRG-RKP-001', 'purchase' => 120000, 'selling' => 175000, 'stock' => 12, 'cat' => 8, 'unit' => 2, 'min' => 3],
            ['name' => 'Tupperware Set 5pcs', 'code' => 'BRG-TPW-001', 'purchase' => 85000, 'selling' => 125000, 'stock' => 18, 'cat' => 8, 'unit' => 1, 'min' => 5],
            ['name' => 'Botol Minum 1L BPA Free', 'code' => 'BRG-BTL-001', 'purchase' => 25000, 'selling' => 40000, 'stock' => 40, 'cat' => 8, 'unit' => 2, 'min' => 10],
            ['name' => 'Lemari Plastik 3 Susun', 'code' => 'BRG-LMR-001', 'purchase' => 175000, 'selling' => 250000, 'stock' => 8, 'cat' => 8, 'unit' => 2, 'min' => 2],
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
                'description' => $p['name'] . ' - Kualitas premium untuk kebutuhan rumah tangga Anda',
            ]);
        }
    }

    private function createExpenseCategories(): void
    {
        $names = ['Listrik', 'Air', 'Internet', 'Sewa Tempat', 'Gaji Karyawan', 'Transportasi', 'Pemeliharaan', 'Kebersihan'];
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
                'user_id' => $this->warehouse->id,
                'total_price' => 0,
                'notes' => fake()->optional()->sentence(),
                'created_at' => $date,
                'updated_at' => $date,
            ]);

            $totalPrice = 0;
            $selectedProducts = array_rand($this->products, rand(2, 5));
            if (!is_array($selectedProducts)) $selectedProducts = [$selectedProducts];

            foreach ($selectedProducts as $idx) {
                $product = $this->products[$idx];
                $qty = rand(5, 30);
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
        $customers = ['Ibu Sari', 'Pak Budi', 'Ibu Ani', 'Pak Joko', 'Ibu Dewi', 'Pak Slamet', 'Mbak Rini', 'Om Hendra'];

        for ($i = 0; $i < $count; $i++) {
            $date = fake()->dateTimeBetween('-3 months', 'now');
            $invoice = 'INV-' . $this->storeId . '-' . Carbon::parse($date)->format('Ymd') . '-' . strtoupper(Str::random(4));
            $itemCount = rand(1, 5);
            $selectedProducts = array_rand($this->products, $itemCount);
            if (!is_array($selectedProducts)) $selectedProducts = [$selectedProducts];

            $subtotal = 0;
            $items = [];

            foreach ($selectedProducts as $idx) {
                $product = $this->products[$idx];
                $qty = rand(1, 5);
                $price = $product->selling_price;
                $itemDiscount = rand(0, 1) ? rand(500, 5000) : 0;
                $itemSubtotal = ($qty * $price) - $itemDiscount;
                $subtotal += $itemSubtotal;

                $items[] = ['product_id' => $product->id, 'quantity' => $qty, 'selling_price' => $price, 'discount' => $itemDiscount, 'subtotal' => $itemSubtotal];
                $product->decrement('stock', $qty);
            }

            $discountAmount = rand(0, 1) ? rand(1000, 20000) : 0;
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
                'Listrik' => rand(300000, 800000),
                'Air' => rand(100000, 300000),
                'Internet' => rand(300000, 500000),
                'Sewa Tempat' => rand(5000000, 10000000),
                'Gaji Karyawan' => rand(2000000, 4000000),
                'Transportasi' => rand(100000, 500000),
                'Pemeliharaan' => rand(200000, 1000000),
                'Kebersihan' => rand(50000, 200000),
                default => rand(100000, 1000000),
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

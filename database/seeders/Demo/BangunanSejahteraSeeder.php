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

class BangunanSejahteraSeeder extends Seeder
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
        $this->createSales(25);
        $this->createExpenses(8);

        $this->command->info('  ✅ Toko Bangunan Sejahtera (Premium) - 24 produk, 10 pembelian, 25 penjualan, 8 pengeluaran');
    }

    private function createStore(): void
    {
        $this->store = Store::create([
            'name' => 'Toko Bangunan Sejahtera',
            'slug' => 'toko-bangunan-sejahtera',
            'email' => 'sejahtera.bangunan@gmail.com',
            'phone' => '0341-7890123',
            'address' => 'Jl. Borobudur No. 7, Blimbing, Malang, Jawa Timur 65126',
            'subscription_plan' => 'premium',
            'subscription_expired_at' => now()->addMonths(10),
            'status' => 'active',
            'primary_color' => '#8B5CF6',
            'secondary_color' => '#6D28D9',
            'footer_text' => 'Terima Kasih - TB Sejahtera, Material Bangunan Terlengkap',
        ]);
        $this->storeId = $this->store->id;
    }

    private function createSubscription(): void
    {
        Subscription::create([
            'store_id' => $this->storeId,
            'plan' => 'premium',
            'price' => 150000,
            'start_date' => now()->subMonths(5)->format('Y-m-d'),
            'end_date' => now()->addMonths(10)->format('Y-m-d'),
            'status' => 'active',
        ]);
    }

    private function createUsers(): void
    {
        $this->owner = User::create([
            'store_id' => $this->storeId,
            'name' => 'Supriyono',
            'email' => 'supriyono@sejahtera.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHours(4),
        ]);
        $this->owner->roles()->attach(2);

        $this->cashier = User::create([
            'store_id' => $this->storeId,
            'name' => 'Slamet Riyadi',
            'email' => 'slamet.riyadi@sejahtera.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHours(1),
        ]);
        $this->cashier->roles()->attach(7);

        User::create([
            'store_id' => $this->storeId,
            'name' => 'Joko Supriyanto',
            'email' => 'joko.supri@sejahtera.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
        ])->roles()->attach(8);
    }

    private function createCategories(): void
    {
        $names = ['Semen & Pasir', 'Cat & Pelapis', 'Pipa & Sambungan', 'Alat Listrik', 'Alat Pertukangan', 'Keramik & Lantai', 'Atap & Plafon', 'Kunci & Engsel'];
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
            ['name' => 'Kg', 'abbreviation' => 'kg'],
            ['name' => 'Sak', 'abbreviation' => 'sak'],
            ['name' => 'Meter', 'abbreviation' => 'm'],
            ['name' => 'Liter', 'abbreviation' => 'L'],
            ['name' => 'Dus', 'abbreviation' => 'dus'],
        ];
        foreach ($units as $u) {
            $this->units[] = Unit::create(['store_id' => $this->storeId, 'name' => $u['name'], 'abbreviation' => $u['abbreviation']]);
        }
    }

    private function createSuppliers(): void
    {
        $data = [
            ['name' => 'PT Semen Indonesia Tbk', 'contact_person' => 'Agus Salim', 'phone' => '0811-888-1001', 'email' => 'semenindo@email.com', 'address' => 'Jl. Raya Gresik No. 1, Gresik', 'description' => 'Distributor resmi Semen Gresik'],
            ['name' => 'PT Nippon Paint Indonesia', 'contact_person' => 'Rina Susanti', 'phone' => '0811-888-1002', 'email' => 'nippon@email.com', 'address' => 'Jl. Raya Serang No. 5, Tangerang', 'description' => 'Distributor cat dan pelapis'],
            ['name' => 'CV Multi Bangunan Abadi', 'contact_person' => 'Herman Setiawan', 'phone' => '0811-888-1003', 'email' => 'multibangun@email.com', 'address' => 'Jl. Raya Malang No. 50, Malang', 'description' => 'Supplier material bangunan umum'],
            ['name' => 'UD Sinar Abadi Teknik', 'contact_person' => 'Sutikno', 'phone' => '0811-888-1004', 'email' => 'sinarabadi@email.com', 'address' => 'Jl. Borobudur No. 15, Malang', 'description' => 'Supplier alat listrik dan teknik'],
            ['name' => 'PT Keramik Nusantara', 'contact_person' => 'Dewi Anggraini', 'phone' => '0811-888-1005', 'email' => 'keramiknus@email.com', 'address' => 'Jl. Raya Cikarang No. 10, Bekasi', 'description' => 'Distributor keramik dan lantai'],
        ];
        foreach ($data as $s) {
            $this->suppliers[] = Supplier::create(array_merge($s, ['store_id' => $this->storeId, 'is_active' => true]));
        }
    }

    private function createProducts(): void
    {
        $data = [
            ['name' => 'Semen Tiga Roda 50kg', 'code' => 'BGN-SMN-001', 'purchase' => 58000, 'selling' => 72000, 'stock' => 200, 'cat' => 0, 'unit' => 2, 'min' => 30],
            ['name' => 'Semen Gresik 50kg', 'code' => 'BGN-SMN-002', 'purchase' => 55000, 'selling' => 68000, 'stock' => 150, 'cat' => 0, 'unit' => 2, 'min' => 25],
            ['name' => 'Pasir Bangunan 1m³', 'code' => 'BGN-PSR-001', 'purchase' => 180000, 'selling' => 250000, 'stock' => 20, 'cat' => 0, 'unit' => 3, 'min' => 3],
            ['name' => 'Batu Bata Merah Press', 'code' => 'BGN-BTB-001', 'purchase' => 800, 'selling' => 1200, 'stock' => 5000, 'cat' => 0, 'unit' => 0, 'min' => 500],
            ['name' => 'Cat Tembok Nippon Paint 5kg Putih', 'code' => 'BGN-CAT-001', 'purchase' => 85000, 'selling' => 110000, 'stock' => 45, 'cat' => 1, 'unit' => 0, 'min' => 10],
            ['name' => 'Cat Kayu Besi Avian 1L Hitam', 'code' => 'BGN-CAT-002', 'purchase' => 35000, 'selling' => 48000, 'stock' => 60, 'cat' => 1, 'unit' => 4, 'min' => 10],
            ['name' => 'Cat Anti Bocor Aquaproof 4kg', 'code' => 'BGN-CAT-003', 'purchase' => 120000, 'selling' => 155000, 'stock' => 20, 'cat' => 1, 'unit' => 0, 'min' => 5],
            ['name' => 'Pipa PVC Rucika AW 2" 4m', 'code' => 'BGN-PIP-001', 'purchase' => 25000, 'selling' => 38000, 'stock' => 80, 'cat' => 2, 'unit' => 0, 'min' => 15],
            ['name' => 'Sambungan Pipa L 2"', 'code' => 'BGN-FIT-001', 'purchase' => 3500, 'selling' => 6000, 'stock' => 150, 'cat' => 2, 'unit' => 0, 'min' => 20],
            ['name' => 'Kabel Listrik NYM 2x2.5mm 50m', 'code' => 'BGN-KBL-001', 'purchase' => 250000, 'selling' => 320000, 'stock' => 15, 'cat' => 3, 'unit' => 0, 'min' => 3],
            ['name' => 'Stop Kontak Broco 4 Lubang', 'code' => 'BGN-SKP-001', 'purchase' => 18000, 'selling' => 28000, 'stock' => 80, 'cat' => 3, 'unit' => 0, 'min' => 10],
            ['name' => 'Lampu LED Philips 15W', 'code' => 'BGN-LMP-001', 'purchase' => 25000, 'selling' => 38000, 'stock' => 100, 'cat' => 3, 'unit' => 0, 'min' => 15],
            ['name' => 'Palu Kambing 500g', 'code' => 'BGN-PAL-001', 'purchase' => 35000, 'selling' => 52000, 'stock' => 30, 'cat' => 4, 'unit' => 0, 'min' => 5],
            ['name' => 'Obeng Set Plus Minus 6pcs', 'code' => 'BGN-OBG-001', 'purchase' => 45000, 'selling' => 65000, 'stock' => 25, 'cat' => 4, 'unit' => 1, 'min' => 5],
            ['name' => 'Gergaji Kayu 18"', 'code' => 'BGN-GRG-001', 'purchase' => 28000, 'selling' => 42000, 'stock' => 20, 'cat' => 4, 'unit' => 0, 'min' => 5],
            ['name' => 'Bor Listrik Makita 13mm', 'code' => 'BGN-BOR-001', 'purchase' => 550000, 'selling' => 720000, 'stock' => 8, 'cat' => 4, 'unit' => 0, 'min' => 2],
            ['name' => 'Keramik Lantai Mulia 40x40 Putih', 'code' => 'BGN-KRM-001', 'purchase' => 55000, 'selling' => 72000, 'stock' => 200, 'cat' => 5, 'unit' => 5, 'min' => 30],
            ['name' => 'Keramik Dinding Roman 30x60', 'code' => 'BGN-KRM-002', 'purchase' => 85000, 'selling' => 110000, 'stock' => 120, 'cat' => 5, 'unit' => 5, 'min' => 20],
            ['name' => 'Genteng Metal Roof 2x4', 'code' => 'BGN-GNT-001', 'purchase' => 28000, 'selling' => 42000, 'stock' => 300, 'cat' => 6, 'unit' => 0, 'min' => 50],
            ['name' => 'Asbes Gelombang 2m', 'code' => 'BGN-ASB-001', 'purchase' => 48000, 'selling' => 65000, 'stock' => 50, 'cat' => 6, 'unit' => 0, 'min' => 10],
            ['name' => 'Engsel Pintu 4" Stainless', 'code' => 'BGN-ENG-001', 'purchase' => 8000, 'selling' => 13000, 'stock' => 200, 'cat' => 7, 'unit' => 0, 'min' => 30],
            ['name' => 'Kunci Tanam Pintu Kamar', 'code' => 'BGN-KNC-001', 'purchase' => 45000, 'selling' => 68000, 'stock' => 40, 'cat' => 7, 'unit' => 0, 'min' => 8],
            ['name' => 'Lem Kayu Fox 500g', 'code' => 'BGN-LEM-001', 'purchase' => 15000, 'selling' => 22000, 'stock' => 80, 'cat' => 4, 'unit' => 0, 'min' => 15],
            ['name' => 'Amplas Roll 10m', 'code' => 'BGN-AMP-001', 'purchase' => 18000, 'selling' => 28000, 'stock' => 35, 'cat' => 4, 'unit' => 0, 'min' => 8],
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
                'description' => $p['name'] . ' - Material bangunan berkualitas',
            ]);
        }
    }

    private function createExpenseCategories(): void
    {
        $names = ['Listrik', 'Air', 'Sewa Tempat', 'Gaji Karyawan', 'Transportasi', 'Bongkar Muat', 'Keamanan', 'Alat Tulis Kantor'];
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
                'notes' => 'Pembelian material ' . Carbon::parse($date)->format('F Y'),
                'created_at' => $date,
                'updated_at' => $date,
            ]);

            $totalPrice = 0;
            $selectedProducts = array_rand($this->products, rand(3, 6));
            if (!is_array($selectedProducts)) $selectedProducts = [$selectedProducts];

            foreach ($selectedProducts as $idx) {
                $product = $this->products[$idx];
                $qty = rand(5, 40);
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
        $customers = ['Pak Joko Kontraktor', 'Bu Ani Renovasi', 'Pak Budi Pembangun', 'Mas Dodi Tukang', 'Pak Haji Developer', 'CV Maju Jaya', 'PT Bangun Nusantara'];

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
                $qty = rand(1, 10);
                $price = $product->selling_price;
                $itemDiscount = rand(0, 1) ? rand(1000, 20000) : 0;
                $itemSubtotal = ($qty * $price) - $itemDiscount;
                $subtotal += $itemSubtotal;
                $items[] = ['product_id' => $product->id, 'quantity' => $qty, 'selling_price' => $price, 'discount' => $itemDiscount, 'subtotal' => $itemSubtotal];
                $product->decrement('stock', $qty);
            }

            $discountAmount = rand(0, 1) ? rand(5000, 50000) : 0;
            $grandTotal = max(0, $subtotal - $discountAmount);

            $sale = Sale::create([
                'store_id' => $this->storeId,
                'invoice_number' => $invoice,
                'user_id' => rand(0, 1) ? $this->owner->id : $this->cashier->id,
                'customer_name' => $customers[array_rand($customers)],
                'payment_method' => fake()->randomElement(['cash', 'transfer', 'credit']),
                'subtotal' => $subtotal,
                'discount_type' => $discountAmount > 0 ? 'nominal' : null,
                'discount_value' => $discountAmount,
                'discount_amount' => $discountAmount,
                'grand_total' => $grandTotal,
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
                'Listrik' => rand(400000, 900000),
                'Air' => rand(100000, 250000),
                'Sewa Tempat' => rand(5000000, 15000000),
                'Gaji Karyawan' => rand(2000000, 4500000),
                'Transportasi' => rand(200000, 600000),
                'Bongkar Muat' => rand(300000, 800000),
                'Keamanan' => rand(150000, 300000),
                'Alat Tulis Kantor' => rand(50000, 150000),
                default => rand(200000, 500000),
            };

            $expense = Expense::create([
                'store_id' => $this->storeId,
                'user_id' => $this->owner->id,
                'expense_category_id' => $cat->id,
                'amount' => $amount,
                'description' => "Pembayaran {$cat->name} - " . Carbon::parse($date)->format('F Y'),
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

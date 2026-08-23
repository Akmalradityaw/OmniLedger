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

class ApotekSehatSentosaSeeder extends Seeder
{
    private int $storeId;
    private $store;
    private $owner;
    private $pharmacist;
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
        $this->createPurchases(12);
        $this->createSales(35);
        $this->createExpenses(10);

        $this->command->info('  ✅ Apotek Sehat Sentosa (Enterprise) - 26 produk, 12 pembelian, 35 penjualan, 10 pengeluaran');
    }

    private function createStore(): void
    {
        $this->store = Store::create([
            'name' => 'Apotek Sehat Sentosa',
            'slug' => 'apotek-sehat-sentosa',
            'email' => 'sehatsentosa.apotek@gmail.com',
            'phone' => '0341-3214567',
            'address' => 'Jl. Panglima Sudirman No. 25, Sukun, Malang, Jawa Timur 65147',
            'subscription_plan' => 'enterprise',
            'subscription_expired_at' => now()->addYear(),
            'status' => 'active',
            'primary_color' => '#EC4899',
            'secondary_color' => '#BE185D',
            'footer_text' => 'Terima Kasih - Apotek Sehat Sentosa, Sehat Keluarga Anda Prioritas Kami',
        ]);
        $this->storeId = $this->store->id;
    }

    private function createSubscription(): void
    {
        Subscription::create([
            'store_id' => $this->storeId,
            'plan' => 'enterprise',
            'price' => 500000,
            'start_date' => now()->subMonths(12)->format('Y-m-d'),
            'end_date' => now()->addYear()->format('Y-m-d'),
            'status' => 'active',
        ]);
    }

    private function createUsers(): void
    {
        $this->owner = User::create([
            'store_id' => $this->storeId,
            'name' => 'dr. Hj. Fatimah Az Zahra',
            'email' => 'fatimah.azzahra@sehatsentosa.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHour(),
        ]);
        $this->owner->roles()->attach(\App\Models\Role::where('name', 'owner')->first()->id);

        $this->pharmacist = User::create([
            'store_id' => $this->storeId,
            'name' => 'Maya Anggraini, S.Farm., Apt.',
            'email' => 'maya.anggraini@sehatsentosa.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHours(2),
        ]);
        $this->pharmacist->roles()->attach(\App\Models\Role::where('name', 'all_round_staff')->first()->id);

        $this->cashier = User::create([
            'store_id' => $this->storeId,
            'name' => 'Deni Kurniawan',
            'email' => 'deni.kurniawan@sehatsentosa.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHours(3),
        ]);
        $this->cashier->roles()->attach(\App\Models\Role::where('name', 'cashier')->first()->id);
    }

    private function createCategories(): void
    {
        $names = ['Obat Bebas', 'Obat Resep', 'Vitamin & Suplemen', 'Perlengkapan Bayi', 'Perawatan Tubuh', 'Alat Kesehatan', 'Obat Herbal', 'Masker & Sanitizer'];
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
            ['name' => 'Box', 'abbreviation' => 'box'],
            ['name' => 'Botol', 'abbreviation' => 'btl'],
            ['name' => 'Strip', 'abbreviation' => 'str'],
            ['name' => 'Pack', 'abbreviation' => 'pack'],
        ];
        foreach ($units as $u) {
            $this->units[] = Unit::create(['store_id' => $this->storeId, 'name' => $u['name'], 'abbreviation' => $u['abbreviation']]);
        }
    }

    private function createSuppliers(): void
    {
        $data = [
            ['name' => 'PT Kimia Farma Tbk', 'contact_person' => 'Bambang Hermanto', 'phone' => '0812-111-2001', 'email' => 'kimiafarma@email.com', 'address' => 'Jl. Raya Jakarta No. 10, Jakarta', 'description' => 'Distributor obat dan farmasi'],
            ['name' => 'PT Dexa Medica', 'contact_person' => 'Sari Indah', 'phone' => '0812-111-2002', 'email' => 'dexa@email.com', 'address' => 'Jl. Raya Tangerang No. 5, Tangerang', 'description' => 'Distributor obat resep'],
            ['name' => 'CV Sehat Alam Herbal', 'contact_person' => 'Haji Yusuf', 'phone' => '0812-111-2003', 'email' => 'sehatalam@email.com', 'address' => 'Jl. Raya Batu No. 8, Batu', 'description' => 'Supplier obat herbal tradisional'],
            ['name' => 'PT Kalbe Farma Tbk', 'contact_person' => 'Dian Permana', 'phone' => '0812-111-2004', 'email' => 'kalbe@email.com', 'address' => 'Jl. Raya Bekasi No. 15, Bekasi', 'description' => 'Distributor vitamin dan suplemen'],
            ['name' => 'PT Mensa Bina Sukses', 'contact_person' => 'Rini Astuti', 'phone' => '0812-111-2005', 'email' => 'mensa@email.com', 'address' => 'Jl. Raya Surabaya No. 20, Surabaya', 'description' => 'Distributor alat kesehatan'],
        ];
        foreach ($data as $s) {
            $this->suppliers[] = Supplier::create(array_merge($s, ['store_id' => $this->storeId, 'is_active' => true]));
        }
    }

    private function createProducts(): void
    {
        $data = [
            // Obat Bebas (cat 0)
            ['name' => 'Paracetamol 500mg 10 Tablet', 'code' => 'APT-PCT-001', 'purchase' => 2500, 'selling' => 4500, 'stock' => 150, 'cat' => 0, 'unit' => 3, 'min' => 20],
            ['name' => 'Antalgin 500mg 10 Tablet', 'code' => 'APT-ANT-001', 'purchase' => 3500, 'selling' => 6000, 'stock' => 80, 'cat' => 0, 'unit' => 3, 'min' => 15],
            ['name' => 'OBH Combi Dewasa 100ml', 'code' => 'APT-OBH-001', 'purchase' => 14000, 'selling' => 20000, 'stock' => 40, 'cat' => 0, 'unit' => 2, 'min' => 8],
            ['name' => 'Decolgen 4 Tablet', 'code' => 'APT-DCL-001', 'purchase' => 2200, 'selling' => 4000, 'stock' => 100, 'cat' => 0, 'unit' => 3, 'min' => 15],
            // Obat Resep (cat 1)
            ['name' => 'Amoxicillin 500mg 10 Kapsul', 'code' => 'APT-AMX-001', 'purchase' => 8500, 'selling' => 14000, 'stock' => 60, 'cat' => 1, 'unit' => 3, 'min' => 10],
            ['name' => 'Ciprofloxacin 500mg 10 Tablet', 'code' => 'APT-CIP-001', 'purchase' => 12000, 'selling' => 19000, 'stock' => 45, 'cat' => 1, 'unit' => 3, 'min' => 8],
            // Vitamin & Suplemen (cat 2)
            ['name' => 'Vitamin C IPI 50mg 30 Tablet', 'code' => 'APT-VTC-001', 'purchase' => 3000, 'selling' => 5500, 'stock' => 120, 'cat' => 2, 'unit' => 2, 'min' => 20],
            ['name' => 'Vitamin D3 400IU 30 Kapsul', 'code' => 'APT-VTD-001', 'purchase' => 28000, 'selling' => 42000, 'stock' => 35, 'cat' => 2, 'unit' => 2, 'min' => 5],
            ['name' => 'Calcium Lactate 500mg 30 Tablet', 'code' => 'APT-CAL-001', 'purchase' => 8000, 'selling' => 13000, 'stock' => 50, 'cat' => 2, 'unit' => 2, 'min' => 8],
            ['name' => 'Multivitamin Enervon-C 30 Tablet', 'code' => 'APT-ENV-001', 'purchase' => 35000, 'selling' => 48000, 'stock' => 30, 'cat' => 2, 'unit' => 2, 'min' => 5],
            ['name' => 'Omega-3 Fish Oil 30 Kapsul', 'code' => 'APT-OMG-001', 'purchase' => 45000, 'selling' => 65000, 'stock' => 20, 'cat' => 2, 'unit' => 2, 'min' => 3],
            // Perlengkapan Bayi (cat 3)
            ['name' => 'Popok Bayi M Size 20pcs', 'code' => 'APT-POP-001', 'purchase' => 32000, 'selling' => 45000, 'stock' => 40, 'cat' => 3, 'unit' => 4, 'min' => 8],
            ['name' => 'Bedak Bayi My Baby 100g', 'code' => 'APT-BDK-001', 'purchase' => 8000, 'selling' => 13000, 'stock' => 60, 'cat' => 3, 'unit' => 2, 'min' => 10],
            ['name' => 'Sabun Bayi Johnson 100ml', 'code' => 'APT-SBN-001', 'purchase' => 12000, 'selling' => 18000, 'stock' => 45, 'cat' => 3, 'unit' => 2, 'min' => 8],
            // Perawatan Tubuh (cat 4)
            ['name' => 'Minyak Kayu Putih Cap Lang 100ml', 'code' => 'APT-MKP-001', 'purchase' => 20000, 'selling' => 28000, 'stock' => 50, 'cat' => 4, 'unit' => 2, 'min' => 10],
            ['name' => 'Sabun Antiseptik Dettol 100ml', 'code' => 'APT-DTL-001', 'purchase' => 14000, 'selling' => 20000, 'stock' => 55, 'cat' => 4, 'unit' => 2, 'min' => 10],
            ['name' => 'Handbody Nivea 200ml', 'code' => 'APT-HBD-001', 'purchase' => 22000, 'selling' => 32000, 'stock' => 35, 'cat' => 4, 'unit' => 2, 'min' => 5],
            // Alat Kesehatan (cat 5)
            ['name' => 'Termometer Digital', 'code' => 'APT-TRM-001', 'purchase' => 28000, 'selling' => 45000, 'stock' => 25, 'cat' => 5, 'unit' => 0, 'min' => 5],
            ['name' => 'Tensimeter Digital Omron', 'code' => 'APT-TNS-001', 'purchase' => 350000, 'selling' => 480000, 'stock' => 10, 'cat' => 5, 'unit' => 0, 'min' => 2],
            ['name' => 'Oxymeter Jari', 'code' => 'APT-OXY-001', 'purchase' => 85000, 'selling' => 125000, 'stock' => 15, 'cat' => 5, 'unit' => 0, 'min' => 3],
            // Obat Herbal (cat 6)
            ['name' => 'Tolak Angin Cair 12 Sachet', 'code' => 'APT-TLA-001', 'purchase' => 18000, 'selling' => 26000, 'stock' => 80, 'cat' => 6, 'unit' => 1, 'min' => 15],
            ['name' => 'Antangin Cair 5 Sachet', 'code' => 'APT-ATG-001', 'purchase' => 8000, 'selling' => 12000, 'stock' => 65, 'cat' => 6, 'unit' => 1, 'min' => 10],
            ['name' => 'Madu TJ Murni 250ml', 'code' => 'APT-MAD-001', 'purchase' => 28000, 'selling' => 40000, 'stock' => 30, 'cat' => 6, 'unit' => 2, 'min' => 5],
            // Masker & Sanitizer (cat 7)
            ['name' => 'Masker KN95 5pcs', 'code' => 'APT-MSK-001', 'purchase' => 12000, 'selling' => 20000, 'stock' => 100, 'cat' => 7, 'unit' => 4, 'min' => 20],
            ['name' => 'Hand Sanitizer 100ml', 'code' => 'APT-HDS-001', 'purchase' => 8000, 'selling' => 14000, 'stock' => 90, 'cat' => 7, 'unit' => 2, 'min' => 15],
            ['name' => 'Masker Surgical 50pcs Box', 'code' => 'APT-MSB-001', 'purchase' => 25000, 'selling' => 38000, 'stock' => 40, 'cat' => 7, 'unit' => 1, 'min' => 8],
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
                'description' => $p['name'] . ' - Produk kesehatan berkualitas',
            ]);
        }
    }

    private function createExpenseCategories(): void
    {
        $names = ['Listrik', 'Air', 'Internet', 'Sewa Tempat', 'Gaji Karyawan', 'Transportasi', 'Izin Apotek', 'Kebersihan', 'Alat Tulis Kantor', 'Pelatihan'];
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
                'user_id' => $this->pharmacist->id,
                'total_price' => 0,
                'notes' => 'Restock obat ' . Carbon::parse($date)->format('F Y'),
                'created_at' => $date,
                'updated_at' => $date,
            ]);

            $totalPrice = 0;
            $selectedProducts = array_rand($this->products, rand(3, 7));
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
        $customers = ['Ibu Sri Pasien', 'Pak Budi Diabetes', 'Mbak Ani Ibu Hamil', 'Om Joko Jantung', 'Nenek Siti Lansia', 'Mas Dodi Alergi', 'Bu RT Herbal', 'Pak Camat Batuk'];

        for ($i = 0; $i < $count; $i++) {
            $date = fake()->dateTimeBetween('-3 months', 'now');
            $invoice = 'INV-' . $this->storeId . '-' . Carbon::parse($date)->format('Ymd') . '-' . strtoupper(Str::random(4));
            $itemCount = rand(1, 4);
            $selectedProducts = array_rand($this->products, $itemCount);
            if (!is_array($selectedProducts)) $selectedProducts = [$selectedProducts];

            $subtotal = 0;
            $items = [];
            foreach ($selectedProducts as $idx) {
                $product = $this->products[$idx];
                $qty = rand(1, 3);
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
                'user_id' => rand(0, 1) ? $this->pharmacist->id : $this->cashier->id,
                'customer_name' => $customers[array_rand($customers)],
                'payment_method' => fake()->randomElement(['cash', 'transfer', 'qris']),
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
                'Listrik' => rand(300000, 700000),
                'Air' => rand(100000, 200000),
                'Internet' => rand(250000, 400000),
                'Sewa Tempat' => rand(4000000, 8000000),
                'Gaji Karyawan' => rand(2500000, 4500000),
                'Transportasi' => rand(100000, 300000),
                'Izin Apotek' => rand(500000, 1500000),
                'Kebersihan' => rand(50000, 150000),
                'Alat Tulis Kantor' => rand(50000, 200000),
                'Pelatihan' => rand(300000, 1000000),
                default => rand(100000, 500000),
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

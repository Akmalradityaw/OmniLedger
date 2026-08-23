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

class ElektronikJayaAbadiSeeder extends Seeder
{
    private int $storeId;
    private $store;
    private $owner;
    private $cashier;
    private $technician;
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
        $this->createPurchases(8);
        $this->createSales(22);
        $this->createExpenses(8);

        $this->command->info('  ✅ Elektronik Jaya Abadi (Premium) - 22 produk, 8 pembelian, 22 penjualan, 8 pengeluaran');
    }

    private function createStore(): void
    {
        $this->store = Store::create([
            'name' => 'Elektronik Jaya Abadi',
            'slug' => 'elektronik-jaya-abadi',
            'email' => 'jayaabadi.elektronik@gmail.com',
            'phone' => '0341-5551234',
            'address' => 'Jl. MT Haryono No. 88, Lowokwaru, Malang, Jawa Timur 65145',
            'subscription_plan' => 'premium',
            'subscription_expired_at' => now()->addMonths(12),
            'status' => 'active',
            'primary_color' => '#3B82F6',
            'secondary_color' => '#1E40AF',
            'footer_text' => 'Terima Kasih - Jaya Abadi Elektronik, Solusi Gadget & Elektronik Anda',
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
            'end_date' => now()->addMonths(12)->format('Y-m-d'),
            'status' => 'active',
        ]);
    }

    private function createUsers(): void
    {
        $this->owner = User::create([
            'store_id' => $this->storeId,
            'name' => 'Hendra Gunawan',
            'email' => 'hendra.gunawan@jayaabadi.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHours(1),
        ]);
        $this->owner->roles()->attach(2);

        $this->cashier = User::create([
            'store_id' => $this->storeId,
            'name' => 'Andi Saputra',
            'email' => 'andi.saputra@jayaabadi.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subHours(2),
        ]);
        $this->cashier->roles()->attach(7);

        $this->technician = User::create([
            'store_id' => $this->storeId,
            'name' => 'Rudi Hartono',
            'email' => 'rudi.hartono@jayaabadi.com',
            'email_verified_at' => now(),
            'password' => Hash::make('password123'),
            'is_active' => true,
            'last_login_at' => now()->subDay(),
        ]);
        $this->technician->roles()->attach(5);
    }

    private function createCategories(): void
    {
        $names = ['Smartphone', 'Laptop & Komputer', 'Aksesoris', 'Audio & Speaker', 'Kabel & Adaptor', 'Penyimpanan Data', 'Jaringan', 'TV & Home Theater'];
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
            ['name' => 'Box', 'abbreviation' => 'box'],
            ['name' => 'Meter', 'abbreviation' => 'm'],
        ];
        foreach ($units as $u) {
            $this->units[] = Unit::create(['store_id' => $this->storeId, 'name' => $u['name'], 'abbreviation' => $u['abbreviation']]);
        }
    }

    private function createSuppliers(): void
    {
        $data = [
            ['name' => 'PT Samsung Electronics Indonesia', 'contact_person' => 'David Park', 'phone' => '0811-111-1001', 'email' => 'samsung@email.com', 'address' => 'Jl. Jend. Sudirman No. 1, Jakarta', 'description' => 'Distributor resmi Samsung'],
            ['name' => 'PT ASUS Indonesia', 'contact_person' => 'Linda Chen', 'phone' => '0811-111-1002', 'email' => 'asus@email.com', 'address' => 'Jl. Asia Afrika No. 10, Jakarta', 'description' => 'Distributor laptop dan PC ASUS'],
            ['name' => 'PT Logitech Indonesia', 'contact_person' => 'Mark Johnson', 'phone' => '0811-111-1003', 'email' => 'logitech@email.com', 'address' => 'Jl. Gatot Subroto No. 5, Jakarta', 'description' => 'Distributor aksesoris komputer'],
            ['name' => 'CV Tech Data Nusantara', 'contact_person' => 'Rizky Pratama', 'phone' => '0811-111-1004', 'email' => 'techdata@email.com', 'address' => 'Jl. Raya Malang No. 20, Malang', 'description' => 'Supplier komponen dan sparepart'],
            ['name' => 'PT Xiaomi Indonesia', 'contact_person' => 'Wei Zhang', 'phone' => '0811-111-1005', 'email' => 'xiaomi@email.com', 'address' => 'Jl. Thamrin No. 8, Jakarta', 'description' => 'Distributor resmi Xiaomi'],
        ];
        foreach ($data as $s) {
            $this->suppliers[] = Supplier::create(array_merge($s, ['store_id' => $this->storeId, 'is_active' => true]));
        }
    }

    private function createProducts(): void
    {
        $data = [
            ['name' => 'Samsung Galaxy S24 Ultra 256GB', 'code' => 'ELC-SMS-001', 'purchase' => 16500000, 'selling' => 18500000, 'stock' => 8, 'cat' => 0, 'unit' => 0, 'min' => 2],
            ['name' => 'iPhone 15 Pro Max 256GB', 'code' => 'ELC-IPH-001', 'purchase' => 18500000, 'selling' => 21000000, 'stock' => 5, 'cat' => 0, 'unit' => 0, 'min' => 1],
            ['name' => 'Xiaomi 14 Pro 512GB', 'code' => 'ELC-XIA-001', 'purchase' => 8500000, 'selling' => 10500000, 'stock' => 12, 'cat' => 0, 'unit' => 0, 'min' => 3],
            ['name' => 'Samsung Galaxy A55 5G 128GB', 'code' => 'ELC-SMA-001', 'purchase' => 4200000, 'selling' => 5200000, 'stock' => 15, 'cat' => 0, 'unit' => 0, 'min' => 3],
            ['name' => 'ASUS ROG Strix G16 i7-13650HX', 'code' => 'ELC-ASR-001', 'purchase' => 18500000, 'selling' => 21000000, 'stock' => 4, 'cat' => 1, 'unit' => 0, 'min' => 1],
            ['name' => 'Lenovo ThinkPad X1 Carbon Gen 11', 'code' => 'ELC-LNV-001', 'purchase' => 22000000, 'selling' => 25000000, 'stock' => 3, 'cat' => 1, 'unit' => 0, 'min' => 1],
            ['name' => 'MacBook Pro 14" M3 Pro 18GB', 'code' => 'ELC-MBP-001', 'purchase' => 28000000, 'selling' => 32000000, 'stock' => 2, 'cat' => 1, 'unit' => 0, 'min' => 1],
            ['name' => 'Logitech MX Master 3S Mouse', 'code' => 'ELC-LGM-001', 'purchase' => 1200000, 'selling' => 1500000, 'stock' => 20, 'cat' => 2, 'unit' => 0, 'min' => 5],
            ['name' => 'Keyboard Mechanical Keychron K2', 'code' => 'ELC-KEY-001', 'purchase' => 850000, 'selling' => 1100000, 'stock' => 15, 'cat' => 2, 'unit' => 0, 'min' => 3],
            ['name' => 'Webcam Logitech C920 HD Pro', 'code' => 'ELC-WBC-001', 'purchase' => 750000, 'selling' => 950000, 'stock' => 12, 'cat' => 2, 'unit' => 0, 'min' => 3],
            ['name' => 'Headset Bluetooth Sony WH-1000XM5', 'code' => 'ELC-HDS-001', 'purchase' => 3800000, 'selling' => 4500000, 'stock' => 8, 'cat' => 3, 'unit' => 0, 'min' => 2],
            ['name' => 'Speaker JBL Flip 6', 'code' => 'ELC-SPK-001', 'purchase' => 1200000, 'selling' => 1500000, 'stock' => 15, 'cat' => 3, 'unit' => 0, 'min' => 3],
            ['name' => 'Microphone Blue Yeti USB', 'code' => 'ELC-MIC-001', 'purchase' => 1800000, 'selling' => 2200000, 'stock' => 6, 'cat' => 3, 'unit' => 0, 'min' => 2],
            ['name' => 'Kabel HDMI 4K 5m', 'code' => 'ELC-HDM-001', 'purchase' => 45000, 'selling' => 75000, 'stock' => 50, 'cat' => 4, 'unit' => 3, 'min' => 10],
            ['name' => 'Kabel LAN Cat6 3m', 'code' => 'ELC-LAN-001', 'purchase' => 25000, 'selling' => 45000, 'stock' => 40, 'cat' => 4, 'unit' => 3, 'min' => 10],
            ['name' => 'Adaptor USB-C 65W GaN', 'code' => 'ELC-ADP-001', 'purchase' => 180000, 'selling' => 250000, 'stock' => 25, 'cat' => 4, 'unit' => 0, 'min' => 5],
            ['name' => 'Flashdisk SanDisk 128GB USB-C', 'code' => 'ELC-FLS-001', 'purchase' => 160000, 'selling' => 220000, 'stock' => 30, 'cat' => 5, 'unit' => 0, 'min' => 8],
            ['name' => 'SSD Samsung 870 EVO 1TB', 'code' => 'ELC-SSD-001', 'purchase' => 1200000, 'selling' => 1500000, 'stock' => 12, 'cat' => 5, 'unit' => 0, 'min' => 3],
            ['name' => 'Router TP-Link Archer AX73 WiFi 6', 'code' => 'ELC-RTR-001', 'purchase' => 850000, 'selling' => 1100000, 'stock' => 10, 'cat' => 6, 'unit' => 0, 'min' => 3],
            ['name' => 'Smart TV Samsung 43" Crystal UHD', 'code' => 'ELC-TV-001', 'purchase' => 4500000, 'selling' => 5500000, 'stock' => 5, 'cat' => 7, 'unit' => 0, 'min' => 1],
            ['name' => 'Soundbar Samsung HW-B650', 'code' => 'ELC-SDB-001', 'purchase' => 2200000, 'selling' => 2800000, 'stock' => 4, 'cat' => 7, 'unit' => 0, 'min' => 1],
            ['name' => 'Charging Station Anker 6-Port USB', 'code' => 'ELC-CHG-001', 'purchase' => 350000, 'selling' => 480000, 'stock' => 18, 'cat' => 2, 'unit' => 0, 'min' => 5],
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
                'description' => $p['name'] . ' - Garansi resmi distributor',
            ]);
        }
    }

    private function createExpenseCategories(): void
    {
        $names = ['Listrik', 'Internet', 'Sewa Tempat', 'Gaji Karyawan', 'Transportasi', 'Pemeliharaan', 'Iklan', 'Packaging'];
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
                'notes' => 'Restock ' . Carbon::parse($date)->format('F Y'),
                'created_at' => $date,
                'updated_at' => $date,
            ]);

            $totalPrice = 0;
            $selectedProducts = array_rand($this->products, rand(2, 5));
            if (!is_array($selectedProducts)) $selectedProducts = [$selectedProducts];

            foreach ($selectedProducts as $idx) {
                $product = $this->products[$idx];
                $qty = rand(3, 15);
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
        $customers = ['Andi Mahasiswa', 'Budi Karyawan', 'Citra Dosen', 'Doni Pengusaha', 'Eka Freelancer', 'Fani Pelajar', 'Gilang Developer', 'Hani Designer'];

        for ($i = 0; $i < $count; $i++) {
            $date = fake()->dateTimeBetween('-3 months', 'now');
            $invoice = 'INV-' . $this->storeId . '-' . Carbon::parse($date)->format('Ymd') . '-' . strtoupper(Str::random(4));
            $itemCount = rand(1, 3);
            $selectedProducts = array_rand($this->products, $itemCount);
            if (!is_array($selectedProducts)) $selectedProducts = [$selectedProducts];

            $subtotal = 0;
            $items = [];
            foreach ($selectedProducts as $idx) {
                $product = $this->products[$idx];
                $qty = rand(1, 2);
                $price = $product->selling_price;
                $itemDiscount = rand(0, 1) ? rand(10000, 100000) : 0;
                $itemSubtotal = ($qty * $price) - $itemDiscount;
                $subtotal += $itemSubtotal;
                $items[] = ['product_id' => $product->id, 'quantity' => $qty, 'selling_price' => $price, 'discount' => $itemDiscount, 'subtotal' => $itemSubtotal];
                $product->decrement('stock', $qty);
            }

            $discountAmount = rand(0, 1) ? rand(50000, 300000) : 0;
            $grandTotal = max(0, $subtotal - $discountAmount);

            $sale = Sale::create([
                'store_id' => $this->storeId,
                'invoice_number' => $invoice,
                'user_id' => rand(0, 1) ? $this->owner->id : $this->cashier->id,
                'customer_name' => $customers[array_rand($customers)],
                'payment_method' => fake()->randomElement(['cash', 'transfer', 'qris', 'credit']),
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
                'Listrik' => rand(500000, 1200000),
                'Internet' => rand(350000, 600000),
                'Sewa Tempat' => rand(5000000, 12000000),
                'Gaji Karyawan' => rand(2500000, 5000000),
                'Transportasi' => rand(200000, 500000),
                'Pemeliharaan' => rand(300000, 1000000),
                'Iklan' => rand(500000, 2000000),
                'Packaging' => rand(100000, 300000),
                default => rand(200000, 1000000),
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

<?php

namespace App\Imports;

use App\Models\{
    Store,
    Product,
    Category,
    Supplier,
    User,
    Sale,
    Purchase,
    CashFlow,
    Expense,
    Setting
};
use Illuminate\Support\Collection;
use Illuminate\Support\Facades\Hash;
use Maatwebsite\Excel\Concerns\ToCollection;
use Maatwebsite\Excel\Concerns\WithHeadingRow;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class StoreDataImport implements WithMultipleSheets
{
    protected int $storeId;
    protected array $results = [];

    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }

    public function sheets(): array
    {
        return [
            'Produk' => new ProductsImport($this->storeId),
            'Kategori' => new CategoriesImport($this->storeId),
            'Supplier' => new SuppliersImport($this->storeId),
            'User' => new UsersImport($this->storeId),
        ];
    }

    public function getResults(): array
    {
        return $this->results;
    }
}

// ========================================
// IMPORT PRODUK
// ========================================
class ProductsImport implements ToCollection, WithHeadingRow
{
    protected int $storeId;
    protected int $imported = 0;
    protected int $skipped = 0;

    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }

    public function collection(Collection $rows)
    {
        foreach ($rows as $row) {
            // Skip kalau kode produk kosong
            if (empty($row['kode'])) continue;

            // Cek apakah produk sudah ada (berdasarkan product_code)
            $exists = Product::where('store_id', $this->storeId)
                ->where('product_code', $row['kode'])
                ->exists();

            if ($exists) {
                // Update produk yang sudah ada
                Product::where('store_id', $this->storeId)
                    ->where('product_code', $row['kode'])
                    ->update([
                        'name' => $row['nama'] ?? 'Tanpa Nama',
                        'purchase_price' => floatval($row['harga_beli'] ?? 0),
                        'selling_price' => floatval($row['harga_jual'] ?? 0),
                        'min_stock' => intval($row['min_stok'] ?? 5),
                        'is_active' => ($row['status'] ?? 'Aktif') === 'Aktif',
                    ]);
                $this->skipped++;
            } else {
                // Buat produk baru
                Product::create([
                    'store_id' => $this->storeId,
                    'product_code' => $row['kode'],
                    'name' => $row['nama'] ?? 'Tanpa Nama',
                    'slug' => \Illuminate\Support\Str::slug($row['nama'] ?? 'produk'),
                    'purchase_price' => floatval($row['harga_beli'] ?? 0),
                    'selling_price' => floatval($row['harga_jual'] ?? 0),
                    'stock' => intval($row['stok'] ?? 0),
                    'min_stock' => intval($row['min_stok'] ?? 5),
                    'is_active' => ($row['status'] ?? 'Aktif') === 'Aktif',
                ]);
                $this->imported++;
            }
        }
    }

    public function getImportedCount(): int
    {
        return $this->imported;
    }
    public function getSkippedCount(): int
    {
        return $this->skipped;
    }
}

// ========================================
// IMPORT KATEGORI
// ========================================
class CategoriesImport implements ToCollection, WithHeadingRow
{
    protected int $storeId;
    protected int $imported = 0;

    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }

    public function collection(Collection $rows)
    {
        foreach ($rows as $row) {
            if (empty($row['nama'])) continue;

            // Cek apakah kategori sudah ada
            $exists = Category::where('store_id', $this->storeId)
                ->where('name', $row['nama'])
                ->exists();

            if (!$exists) {
                Category::create([
                    'store_id' => $this->storeId,
                    'name' => $row['nama'],
                    'slug' => \Illuminate\Support\Str::slug($row['nama']),
                    'description' => $row['deskripsi'] ?? null,
                ]);
                $this->imported++;
            }
        }
    }

    public function getImportedCount(): int
    {
        return $this->imported;
    }
}

// ========================================
// IMPORT SUPPLIER
// ========================================
class SuppliersImport implements ToCollection, WithHeadingRow
{
    protected int $storeId;
    protected int $imported = 0;

    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }

    public function collection(Collection $rows)
    {
        foreach ($rows as $row) {
            if (empty($row['nama'])) continue;

            $exists = Supplier::where('store_id', $this->storeId)
                ->where('name', $row['nama'])
                ->exists();

            if (!$exists) {
                Supplier::create([
                    'store_id' => $this->storeId,
                    'name' => $row['nama'],
                    'contact_person' => $row['kontak_person'] ?? $row['kontak'] ?? null,
                    'phone' => $row['telepon'] ?? null,
                    'email' => $row['email'] ?? null,
                    'address' => $row['alamat'] ?? null,
                    'is_active' => ($row['status'] ?? 'Aktif') === 'Aktif',
                ]);
                $this->imported++;
            }
        }
    }

    public function getImportedCount(): int
    {
        return $this->imported;
    }
}

// ========================================
// IMPORT USER
// ========================================
class UsersImport implements ToCollection, WithHeadingRow
{
    protected int $storeId;
    protected int $imported = 0;
    protected int $skipped = 0;

    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }

    public function collection(Collection $rows)
    {
        foreach ($rows as $row) {
            if (empty($row['email'])) continue;

            $exists = User::where('email', $row['email'])->exists();

            if ($exists) {
                $this->skipped++;
            } else {
                User::create([
                    'store_id' => $this->storeId,
                    'name' => $row['nama'] ?? 'User',
                    'email' => $row['email'],
                    'password' => Hash::make('password123'),
                    'email_verified_at' => now(),
                    'is_active' => ($row['status'] ?? 'Aktif') === 'Aktif',
                ]);
                $this->imported++;
            }
        }
    }

    public function getImportedCount(): int
    {
        return $this->imported;
    }
    public function getSkippedCount(): int
    {
        return $this->skipped;
    }
}

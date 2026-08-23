<?php

namespace App\Exports;

use App\Models\{
    Store,
    Product,
    Category,
    Supplier,
    Sale,
    Purchase,
    CashFlow,
    Expense,
    User
};
use Maatwebsite\Excel\Concerns\Exportable;
use Maatwebsite\Excel\Concerns\WithMultipleSheets;

class StoreDataExport implements WithMultipleSheets
{
    use Exportable;

    protected int $storeId;

    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }

    public function sheets(): array
    {
        return [
            new StoreInfoSheet($this->storeId),
            new ProductsSheet($this->storeId),
            new CategoriesSheet($this->storeId),
            new SuppliersSheet($this->storeId),
            new SalesSheet($this->storeId),
            new PurchasesSheet($this->storeId),
            new CashFlowSheet($this->storeId),
            new ExpensesSheet($this->storeId),
            new UsersSheet($this->storeId),
        ];
    }
}

// ========================================
// SHEET 1: Informasi Toko
// ========================================
class StoreInfoSheet implements \Maatwebsite\Excel\Concerns\FromCollection, \Maatwebsite\Excel\Concerns\WithHeadings, \Maatwebsite\Excel\Concerns\WithTitle
{
    protected int $storeId;
    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }
    public function title(): string
    {
        return 'Toko';
    }
    public function headings(): array
    {
        return ['ID', 'Nama', 'Email', 'Telepon', 'Alamat', 'Paket', 'Status', 'Expired'];
    }

    public function collection()
    {
        $store = Store::find($this->storeId);
        if (!$store) return collect([]);

        return collect([[
            'id' => $store->id,
            'name' => $store->name,
            'email' => $store->email,
            'phone' => $store->phone,
            'address' => $store->address,
            'plan' => $store->subscription_plan,
            'status' => $store->status,
            'expired' => $store->subscription_expired_at ? $store->subscription_expired_at->format('d/m/Y') : '-',
        ]]);
    }
}

// ========================================
// SHEET 2: Produk
// ========================================
class ProductsSheet implements \Maatwebsite\Excel\Concerns\FromCollection, \Maatwebsite\Excel\Concerns\WithHeadings, \Maatwebsite\Excel\Concerns\WithTitle
{
    protected int $storeId;
    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }
    public function title(): string
    {
        return 'Produk';
    }
    public function headings(): array
    {
        return ['Kode', 'Nama', 'Kategori', 'Harga Beli', 'Harga Jual', 'Stok', 'Min Stok', 'Status'];
    }

    public function collection()
    {
        return Product::where('store_id', $this->storeId)
            ->with('category:id,name')
            ->get()
            ->map(function ($p) {
                return [
                    'kode' => $p->product_code,
                    'nama' => $p->name,
                    'kategori' => $p->category->name ?? '-',
                    'harga_beli' => $p->purchase_price,
                    'harga_jual' => $p->selling_price,
                    'stok' => $p->stock,
                    'min_stok' => $p->min_stock,
                    'status' => $p->is_active ? 'Aktif' : 'Nonaktif',
                ];
            });
    }
}

// ========================================
// SHEET 3: Kategori
// ========================================
class CategoriesSheet implements \Maatwebsite\Excel\Concerns\FromCollection, \Maatwebsite\Excel\Concerns\WithHeadings, \Maatwebsite\Excel\Concerns\WithTitle
{
    protected int $storeId;
    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }
    public function title(): string
    {
        return 'Kategori';
    }
    public function headings(): array
    {
        return ['Nama', 'Deskripsi', 'Jumlah Produk'];
    }

    public function collection()
    {
        return Category::where('store_id', $this->storeId)
            ->withCount('products')
            ->get()
            ->map(function ($c) {
                return [
                    'nama' => $c->name,
                    'deskripsi' => $c->description ?? '-',
                    'jumlah_produk' => $c->products_count,
                ];
            });
    }
}

// ========================================
// SHEET 4: Supplier
// ========================================
class SuppliersSheet implements \Maatwebsite\Excel\Concerns\FromCollection, \Maatwebsite\Excel\Concerns\WithHeadings, \Maatwebsite\Excel\Concerns\WithTitle
{
    protected int $storeId;
    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }
    public function title(): string
    {
        return 'Supplier';
    }
    public function headings(): array
    {
        return ['Nama', 'Kontak Person', 'Telepon', 'Email', 'Alamat', 'Status'];
    }

    public function collection()
    {
        return Supplier::where('store_id', $this->storeId)
            ->get()
            ->map(function ($s) {
                return [
                    'nama' => $s->name,
                    'kontak' => $s->contact_person ?? '-',
                    'telepon' => $s->phone ?? '-',
                    'email' => $s->email ?? '-',
                    'alamat' => $s->address ?? '-',
                    'status' => $s->is_active ? 'Aktif' : 'Nonaktif',
                ];
            });
    }
}

// ========================================
// SHEET 5: Penjualan
// ========================================
class SalesSheet implements \Maatwebsite\Excel\Concerns\FromCollection, \Maatwebsite\Excel\Concerns\WithHeadings, \Maatwebsite\Excel\Concerns\WithTitle
{
    protected int $storeId;
    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }
    public function title(): string
    {
        return 'Penjualan';
    }
    public function headings(): array
    {
        return ['Invoice', 'Customer', 'Pembayaran', 'Subtotal', 'Diskon', 'Grand Total', 'Kasir', 'Tanggal'];
    }

    public function collection()
    {
        return Sale::where('store_id', $this->storeId)
            ->with('user:id,name')
            ->latest()
            ->limit(500)
            ->get()
            ->map(function ($s) {
                return [
                    'invoice' => $s->invoice_number,
                    'customer' => $s->customer_name ?: 'Umum',
                    'pembayaran' => $s->payment_method,
                    'subtotal' => $s->subtotal,
                    'diskon' => $s->discount_amount,
                    'grand_total' => $s->grand_total,
                    'kasir' => $s->user->name ?? '-',
                    'tanggal' => $s->created_at->format('d/m/Y H:i'),
                ];
            });
    }
}

// ========================================
// SHEET 6: Pembelian
// ========================================
class PurchasesSheet implements \Maatwebsite\Excel\Concerns\FromCollection, \Maatwebsite\Excel\Concerns\WithHeadings, \Maatwebsite\Excel\Concerns\WithTitle
{
    protected int $storeId;
    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }
    public function title(): string
    {
        return 'Pembelian';
    }
    public function headings(): array
    {
        return ['Invoice', 'Supplier', 'Total', 'User', 'Tanggal'];
    }

    public function collection()
    {
        return Purchase::where('store_id', $this->storeId)
            ->with(['supplier:id,name', 'user:id,name'])
            ->latest()
            ->limit(500)
            ->get()
            ->map(function ($p) {
                return [
                    'invoice' => $p->invoice_number,
                    'supplier' => $p->supplier->name ?? '-',
                    'total' => $p->total_price,
                    'user' => $p->user->name ?? '-',
                    'tanggal' => $p->created_at->format('d/m/Y H:i'),
                ];
            });
    }
}

// ========================================
// SHEET 7: Arus Kas
// ========================================
class CashFlowSheet implements \Maatwebsite\Excel\Concerns\FromCollection, \Maatwebsite\Excel\Concerns\WithHeadings, \Maatwebsite\Excel\Concerns\WithTitle
{
    protected int $storeId;
    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }
    public function title(): string
    {
        return 'Arus Kas';
    }
    public function headings(): array
    {
        return ['Tipe', 'Jumlah', 'Deskripsi', 'Referensi', 'Tanggal'];
    }

    public function collection()
    {
        return CashFlow::where('store_id', $this->storeId)
            ->latest()
            ->limit(500)
            ->get()
            ->map(function ($c) {
                return [
                    'tipe' => $c->type === 'in' ? 'Masuk' : 'Keluar',
                    'jumlah' => $c->amount,
                    'deskripsi' => $c->description ?? '-',
                    'referensi' => $c->reference_type ? ucfirst($c->reference_type) : '-',
                    'tanggal' => $c->created_at->format('d/m/Y H:i'),
                ];
            });
    }
}

// ========================================
// SHEET 8: Pengeluaran
// ========================================
class ExpensesSheet implements \Maatwebsite\Excel\Concerns\FromCollection, \Maatwebsite\Excel\Concerns\WithHeadings, \Maatwebsite\Excel\Concerns\WithTitle
{
    protected int $storeId;
    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }
    public function title(): string
    {
        return 'Pengeluaran';
    }
    public function headings(): array
    {
        return ['Kategori', 'Jumlah', 'Deskripsi', 'User', 'Tanggal'];
    }

    public function collection()
    {
        return Expense::where('store_id', $this->storeId)
            ->with(['expenseCategory:id,name', 'user:id,name'])
            ->latest()
            ->limit(500)
            ->get()
            ->map(function ($e) {
                return [
                    'kategori' => $e->expenseCategory->name ?? '-',
                    'jumlah' => $e->amount,
                    'deskripsi' => $e->description ?? '-',
                    'user' => $e->user->name ?? '-',
                    'tanggal' => $e->created_at->format('d/m/Y H:i'),
                ];
            });
    }
}

// ========================================
// SHEET 9: User
// ========================================
class UsersSheet implements \Maatwebsite\Excel\Concerns\FromCollection, \Maatwebsite\Excel\Concerns\WithHeadings, \Maatwebsite\Excel\Concerns\WithTitle
{
    protected int $storeId;
    public function __construct(int $storeId)
    {
        $this->storeId = $storeId;
    }
    public function title(): string
    {
        return 'User';
    }
    public function headings(): array
    {
        return ['Nama', 'Email', 'Role', 'Status', 'Login Terakhir'];
    }

    public function collection()
    {
        return User::where('store_id', $this->storeId)
            ->with('roles')
            ->get()
            ->map(function ($u) {
                return [
                    'nama' => $u->name,
                    'email' => $u->email,
                    'role' => $u->roles->pluck('display_name')->join(', '),
                    'status' => $u->is_active ? 'Aktif' : 'Nonaktif',
                    'login' => $u->last_login_at ? $u->last_login_at->format('d/m/Y H:i') : 'Belum login',
                ];
            });
    }
}

<?php

namespace Database\Seeders;

use App\Models\Permission;
use App\Models\Role;
use Illuminate\Database\Seeder;

class RolePermissionSeeder extends Seeder
{
    /**
     * Daftar semua permission yang ada di sistem.
     */
    private array $permissions = [
        // Manajemen Toko
        'view_stores' => 'Melihat Daftar Toko',
        'create_stores' => 'Membuat Toko Baru',
        'edit_stores' => 'Mengedit Toko',
        'delete_stores' => 'Menghapus Toko',
        'suspend_stores' => 'Menangguhkan Toko',

        // Manajemen User & Role (Store)
        'view_users' => 'Melihat Daftar User',
        'create_users' => 'Membuat User Baru',
        'edit_users' => 'Mengedit User',
        'delete_users' => 'Menghapus User',
        'manage_roles' => 'Mengelola Role & Permission',

        // Admin User Management
        'view_admin_users' => 'Melihat Daftar Admin',
        'create_admin_users' => 'Membuat Admin Baru',
        'edit_admin_users' => 'Mengedit Admin',
        'delete_admin_users' => 'Menghapus Admin',

        // Admin Role Management
        'view_admin_roles' => 'Melihat Daftar Role Admin',
        'create_admin_roles' => 'Membuat Role Admin Baru',
        'edit_admin_roles' => 'Mengedit Role Admin',
        'delete_admin_roles' => 'Menghapus Role Admin',

        // Produk & Kategori
        'view_products' => 'Melihat Produk',
        'create_products' => 'Membuat Produk',
        'edit_products' => 'Mengedit Produk',
        'delete_products' => 'Menghapus Produk',
        'manage_categories' => 'Mengelola Kategori',
        'manage_units' => 'Mengelola Satuan',

        // Supplier
        'view_suppliers' => 'Melihat Supplier',
        'create_suppliers' => 'Membuat Supplier',
        'edit_suppliers' => 'Mengedit Supplier',
        'delete_suppliers' => 'Menghapus Supplier',

        // Pembelian
        'view_purchases' => 'Melihat Pembelian',
        'create_purchases' => 'Membuat Pembelian',
        'edit_purchases' => 'Mengedit Pembelian',
        'delete_purchases' => 'Menghapus Pembelian',

        // Penjualan (POS)
        'do_sales' => 'Melakukan Transaksi Penjualan (POS)',
        'view_own_sales' => 'Melihat Transaksi Sendiri',
        'view_all_sales' => 'Melihat Semua Transaksi Penjualan',
        'apply_discount' => 'Memberikan Diskon',
        'apply_large_discount' => 'Memberikan Diskon > 10%',
        'refund_sales' => 'Melakukan Refund/Pengembalian',

        // Stok
        'view_stock' => 'Melihat Stok Barang',
        'adjust_stock' => 'Menyesuaikan Stok (Opname)',

        // Pengeluaran
        'view_expenses' => 'Melihat Pengeluaran',
        'create_expenses' => 'Membuat Pengeluaran',
        'edit_expenses' => 'Mengedit Pengeluaran',
        'delete_expenses' => 'Menghapus Pengeluaran',
        'manage_expense_categories' => 'Mengelola Kategori Pengeluaran',

        // Laporan
        'view_sales_reports' => 'Melihat Laporan Penjualan',
        'view_financial_reports' => 'Melihat Laporan Keuangan',
        'view_stock_reports' => 'Melihat Laporan Stok',
        'view_product_reports' => 'Melihat Laporan Produk',
        'view_supplier_reports' => 'Melihat Laporan Supplier',
        'view_user_reports' => 'Melihat Laporan Karyawan',
        'export_reports' => 'Export Laporan',

        // Setting
        'manage_store_settings' => 'Mengelola Pengaturan Toko',
        'manage_global_settings' => 'Mengelola Pengaturan Global',

        // Backup
        'create_backups' => 'Membuat Backup Data',
        'restore_backups' => 'Memulihkan Data dari Backup',
        'download_backups' => 'Mendownload Backup',

        // Subscription & Plan
        'manage_subscriptions' => 'Mengelola Langganan',
        'view_plans' => 'Melihat Daftar Paket',
        'create_plans' => 'Membuat Paket Baru',
        'edit_plans' => 'Mengedit Paket',
        'delete_plans' => 'Menghapus Paket',

        // Activity Log
        'view_activity_logs' => 'Melihat Log Aktivitas',
    ];

    /**
     * Daftar role dengan permission masing-masing.
     */
    private array $roles = [
        // ========================================
        // ADMIN ROLES (is_admin = true)
        // ========================================
        'super_admin' => [
            'display_name' => 'Super Admin',
            'description' => 'Akses tertinggi - semua fitur',
            'store_id' => null,
            'is_admin' => true,
            'permissions' => [], // ALL permissions
        ],
        'admin_readonly' => [
            'display_name' => 'Admin Readonly',
            'description' => 'Hanya melihat data & laporan',
            'store_id' => null,
            'is_admin' => true,
            'permissions' => [
                'view_stores',
                'view_admin_users',
                'view_admin_roles',
                'view_products',
                'view_suppliers',
                'view_purchases',
                'view_all_sales',
                'view_stock',
                'view_expenses',
                'view_sales_reports',
                'view_financial_reports',
                'view_stock_reports',
                'view_product_reports',
                'view_supplier_reports',
                'view_user_reports',
                'export_reports',
                'view_plans',
                'manage_subscriptions',
                'view_activity_logs',
            ],
        ],
        'admin_store_manager' => [
            'display_name' => 'Admin Store Manager',
            'description' => 'Kelola toko & langganan',
            'store_id' => null,
            'is_admin' => true,
            'permissions' => [
                'view_stores',
                'create_stores',
                'edit_stores',
                'suspend_stores',
                'view_admin_users',
                'view_admin_roles',
                'manage_subscriptions',
                'view_plans',
                'create_plans',
                'edit_plans',
                'view_products',
                'view_suppliers',
                'view_sales_reports',
                'view_financial_reports',
                'view_stock_reports',
                'export_reports',
                'view_activity_logs',
            ],
        ],
        'admin_user_manager' => [
            'display_name' => 'Admin User Manager',
            'description' => 'Kelola user admin & role',
            'store_id' => null,
            'is_admin' => true,
            'permissions' => [
                'view_stores',
                'view_admin_users',
                'create_admin_users',
                'edit_admin_users',
                'delete_admin_users',
                'view_admin_roles',
                'create_admin_roles',
                'edit_admin_roles',
                'delete_admin_roles',
                'view_activity_logs',
                'view_plans',
            ],
        ],

        // ========================================
        // STORE ROLES (is_admin = false, template)
        // ========================================
        'owner' => [
            'display_name' => 'Pemilik Toko',
            'description' => 'Pemilik toko - Akses penuh ke 1 toko',
            'store_id' => null,
            'is_admin' => false,
            'permissions' => [
                'view_users',
                'create_users',
                'edit_users',
                'delete_users',
                'manage_roles',
                'view_products',
                'create_products',
                'edit_products',
                'delete_products',
                'manage_categories',
                'manage_units',
                'view_suppliers',
                'create_suppliers',
                'edit_suppliers',
                'delete_suppliers',
                'view_purchases',
                'create_purchases',
                'edit_purchases',
                'delete_purchases',
                'do_sales',
                'view_own_sales',
                'view_all_sales',
                'apply_discount',
                'apply_large_discount',
                'refund_sales',
                'view_stock',
                'adjust_stock',
                'view_expenses',
                'create_expenses',
                'edit_expenses',
                'delete_expenses',
                'manage_expense_categories',
                'view_sales_reports',
                'view_financial_reports',
                'view_stock_reports',
                'view_product_reports',
                'view_supplier_reports',
                'view_user_reports',
                'export_reports',
                'manage_store_settings',
                'create_backups',
                'restore_backups',
                'download_backups',
                'view_activity_logs',
            ],
        ],
        'store_manager' => [
            'display_name' => 'Manajer Toko',
            'description' => 'Manajer toko - Hampir semua akses',
            'store_id' => null,
            'is_admin' => false,
            'permissions' => [
                'view_users',
                'create_users',
                'edit_users',
                'delete_users',
                'manage_roles',
                'view_products',
                'create_products',
                'edit_products',
                'delete_products',
                'manage_categories',
                'manage_units',
                'view_suppliers',
                'create_suppliers',
                'edit_suppliers',
                'delete_suppliers',
                'view_purchases',
                'create_purchases',
                'edit_purchases',
                'delete_purchases',
                'do_sales',
                'view_own_sales',
                'view_all_sales',
                'apply_discount',
                'apply_large_discount',
                'refund_sales',
                'view_stock',
                'adjust_stock',
                'view_expenses',
                'create_expenses',
                'edit_expenses',
                'delete_expenses',
                'manage_expense_categories',
                'view_sales_reports',
                'view_financial_reports',
                'view_stock_reports',
                'view_product_reports',
                'view_supplier_reports',
                'view_user_reports',
                'export_reports',
                'manage_store_settings',
                'create_backups',
                'restore_backups',
                'download_backups',
                'view_activity_logs',
            ],
        ],
        'warehouse_staff' => [
            'display_name' => 'Karyawan Gudang',
            'description' => 'Staff gudang',
            'store_id' => null,
            'is_admin' => false,
            'permissions' => [
                'view_products',
                'create_products',
                'edit_products',
                'manage_categories',
                'manage_units',
                'view_suppliers',
                'create_suppliers',
                'edit_suppliers',
                'view_purchases',
                'create_purchases',
                'view_stock',
                'view_stock_reports',
                'view_product_reports',
                'view_supplier_reports',
            ],
        ],
        'cashier' => [
            'display_name' => 'Karyawan Kasir',
            'description' => 'Kasir - Hanya POS',
            'store_id' => null,
            'is_admin' => false,
            'permissions' => [
                'do_sales',
                'view_own_sales',
                'apply_discount',
                'view_products',
                'view_stock',
            ],
        ],
        'all_round_staff' => [
            'display_name' => 'Karyawan Serbaguna',
            'description' => 'Staff serbaguna',
            'store_id' => null,
            'is_admin' => false,
            'permissions' => [
                'view_products',
                'create_products',
                'edit_products',
                'manage_categories',
                'manage_units',
                'view_suppliers',
                'create_suppliers',
                'edit_suppliers',
                'view_purchases',
                'create_purchases',
                'do_sales',
                'view_own_sales',
                'apply_discount',
                'view_stock',
                'view_stock_reports',
                'view_product_reports',
                'view_supplier_reports',
            ],
        ],
        'investor' => [
            'display_name' => 'Pemilik Saham',
            'description' => 'Investor - Read-only laporan',
            'store_id' => null,
            'is_admin' => false,
            'permissions' => [
                'view_sales_reports',
                'view_financial_reports',
                'view_stock_reports',
                'view_product_reports',
                'export_reports',
            ],
        ],
        'auditor' => [
            'display_name' => 'Auditor',
            'description' => 'Pemeriksa - Read-only semua data',
            'store_id' => null,
            'is_admin' => false,
            'permissions' => [
                'view_products',
                'view_suppliers',
                'view_purchases',
                'view_all_sales',
                'view_stock',
                'view_expenses',
                'view_sales_reports',
                'view_financial_reports',
                'view_stock_reports',
                'view_product_reports',
                'view_supplier_reports',
                'view_user_reports',
                'export_reports',
                'view_activity_logs',
                'download_backups',
            ],
        ],
    ];

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Insert semua permissions
        $permissionModels = [];
        foreach ($this->permissions as $name => $displayName) {
            $permissionModels[$name] = Permission::create([
                'name' => $name,
                'display_name' => $displayName,
            ]);
        }

        // 2. Insert semua roles & attach permissions
        foreach ($this->roles as $roleName => $roleData) {
            $role = Role::create([
                'store_id' => $roleData['store_id'],
                'name' => $roleName,
                'display_name' => $roleData['display_name'],
                'description' => $roleData['description'],
                'is_admin' => $roleData['is_admin'],
            ]);

            // Super Admin dapat SEMUA permission
            if ($roleName === 'super_admin') {
                $allPermissionIds = array_values(array_map(fn($p) => $p->id, $permissionModels));
                $role->permissions()->attach($allPermissionIds);
            }
            // Role lain dapat permission sesuai daftar
            elseif (!empty($roleData['permissions'])) {
                $rolePermissionIds = [];
                foreach ($roleData['permissions'] as $permName) {
                    if (isset($permissionModels[$permName])) {
                        $rolePermissionIds[] = $permissionModels[$permName]->id;
                    }
                }
                if (!empty($rolePermissionIds)) {
                    $role->permissions()->attach($rolePermissionIds);
                }
            }
        }

        $this->command->info('Role & Permission berhasil di-seed!');
        $this->command->info('Total: ' . count($this->permissions) . ' permissions, ' . count($this->roles) . ' roles');
    }
}

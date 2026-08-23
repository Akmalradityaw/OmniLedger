
<h1 align="center">OmniLedger</h1>

<p align="center">
  <strong>Platform Point of Sale (POS) & Manajemen Inventori Multi-Tenant berbasis SaaS</strong><br/>
  Point of Sale &middot; Inventory &middot; Purchase Orders &middot; Financial Reports &middot; Subscription Management
</p>

<p align="center">
  <img src="https://img.shields.io/badge/PHP-8.1-777BB4?style=for-the-badge&logo=php&logoColor=white" alt="PHP 8.1" />
  <img src="https://img.shields.io/badge/Laravel-10-FF2D20?style=for-the-badge&logo=laravel&logoColor=white" alt="Laravel 10" />
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 18" />
  <img src="https://img.shields.io/badge/Inertia.js-2.0-9553E9?style=for-the-badge" alt="Inertia.js" />
  <img src="https://img.shields.io/badge/License-MIT-green?style=for-the-badge" alt="License MIT" />
</p>
---

## Daftar Isi

- [Ikhtisar](#ikhtisar)
- [Fitur](#fitur)
- [Tech Stack](#tech-stack)
- [Arsitektur Sistem](#arsitektur-sistem)
- [Model Data](#model-data)
- [Persyaratan Sistem](#persyaratan-sistem)
- [Instalasi](#instalasi)
- [Konfigurasi Environment](#konfigurasi-environment)
- [Peran & Hak Akses](#peran--hak-akses)
- [Struktur Proyek](#struktur-proyek)
- [Testing](#testing)
- [Deployment](#deployment)
- [Keamanan](#keamanan)
- [Kontribusi](#kontribusi)
- [Lisensi](#lisensi)

---

## Ikhtisar

**OmniLedger** adalah aplikasi web enterprise yang menggabungkan modul **Point of Sale (POS)**, **manajemen inventori**, **pembelian (Purchase Order)**, dan **pelaporan keuangan** dalam satu platform **multi-tenant**. Sistem dirancang untuk penyedia SaaS yang ingin melayani banyak toko dalam satu instalasi, di mana setiap tenant memiliki isolasi data penuh dan pengaturan branding sendiri.

| Kapabilitas | Keterangan |
|------------|------------|
| **Multi-Tenancy** | Isolasi data per toko via global scope `store_id` |
| **Subscription Engine** | Status `active` / `expired` / `suspended` dengan middleware guard |
| **Role-Based Access Control** | Sistem Role & Permission kustom (Super Admin & Tenant) |
| **Omnichannel POS** | Kasir berbasis web dengan pemindaian barcode & cetak struk |
| **Export Terpadu** | PDF (DomPDF/mPDF), Excel (Maatwebsite), Word (PHPWord) |
| **Audit Trail** | Activity Log untuk kepatuhan & pelacakan perubahan |

---

## Fitur

### Super Admin (`/admin`)
- Manajemen **Toko** — pembuatan, pengeditan, suspensi, aktivasi, penghapusan
- **Paket Langganan (Plans)** & **Subscription** — siklus aktif, kadaluarsa, pembatalan
- Manajemen **Admin User** & **Admin Role**
- **Pengaturan Global** — nama aplikasi, timezone, mata uang, konfigurasi SMTP

### Tenant / Toko (`/store`)
- **Dashboard** analitik — tren penjualan & distribusi stok (ApexCharts)
- **POS / Kasir** — keranjang transaksi, pemindaian barcode, pembayaran multi-metode
- **Inventori** — Produk (barcode & label cetak), Kategori, Satuan, Supplier
- **Pembelian (PO)** — Purchase Order lengkap dengan item & penerimaan
- **Penjualan** — transaksi, struk digital (receipt), dan refund
- **Pelanggan** — manajemen customer dengan *quick-add* saat transaksi
- **Keuangan** — Pengeluaran, Kategori Pengeluaran, dan Arus Kas (Cash Flow)
- **Laporan** — Penjualan, Keuangan, Stok, Produk, Supplier, Karyawan
- **Administrasi Toko** — User & Role (owner, manager, staff, kasir, auditor)
- **Backup & Restore** — ekspor/impor data toko (JSON/Word/PDF)
- **Pengaturan** — branding (logo, warna primer/sekunder, footer), pajak, diskon
- **Activity Log** — audit trail untuk keperluan kepatuhan

---

## Tech Stack

| Kategori | Teknologi |
|----------|-----------|
| **Backend** | Laravel 10 (PHP 8.1), Sanctum, Queue/Scheduler |
| **Frontend** | React 18, Inertia.js v2, Ziggy (route mirroring) |
| **UI / Styling** | Tailwind CSS, DaisyUI, lucide-react (icons) |
| **Visualisasi** | ApexCharts (react-apexcharts) |
| **Dokumen & Export** | DomPDF, mPDF, Maatwebsite/Excel, PHPWord |
| **Build Tooling** | Vite, npm |
| **Database** | MySQL / MariaDB (driver `pdo_mysql`) |

---

## Arsitektur Sistem

```
┌─────────────────────────────────────────────────────────────┐
│                      OmniLedger Platform                     │
├──────────────────────────────┬──────────────────────────────┤
│       Super Admin (/admin)   │       Tenant (/store)         │
│  • Stores                    │  • POS / Inventory            │
│  • Plans & Subscriptions     │  • Purchases / Sales          │
│  • Admin Users & Roles       │  • Reports / Cash Flow        │
│  • Global Settings           │  • Users / Activity Log       │
└───────────────┬──────────────┴──────────────┬───────────────┘
                │                              │
                ▼                              ▼
        ┌──────────────────────────────────────────────┐
        │   StoreScope (Global Scope)                   │
        │   Auto-filter: WHERE store_id = auth.store_id │
        │   Super Admin (store_id = NULL) → akses semua │
        └──────────────────────────────────────────────┘
                │                              │
                ▼                              ▼
        ┌──────────────────────────────────────────────┐
        │   MySQL — isolated per tenant by store_id     │
        └──────────────────────────────────────────────┘
```

**Mekanisme Inti**
- **Isolasi Data** — Trait `HasStoreScope` menerapkan `StoreScope` (`app/Scopes/StoreScope.php`) yang secara otomatis menambahkan filter `store_id` pada setiap query model tenant. Super Admin (`store_id = NULL`) memperoleh akses lintas toko.
- **Subscription Guard** — Middleware `CheckStoreSubscription` mengalihkan tenant ke halaman *Expired* / *Suspended* ketika status langganan tidak aktif.
- **Active Store Resolution** — Middleware `SetActiveStore` memvalidasi status toko sebelum request diproses.
- **Branding Independen** — Nama, logo, dan warna tiap toko dikelola melalui `Store Settings` dan **tidak dipengaruhi** oleh nama platform OmniLedger.

---

## Model Data

| Grup | Model |
|------|-------|
| Platform | `Store`, `Plan`, `Subscription`, `User`, `Role`, `Permission`, `Setting`, `ActivityLog`, `Backup`, `Notification` |
| Inventori | `Product`, `Category`, `Unit`, `Supplier`, `Customer` |
| Transaksi | `Purchase` + `PurchaseItem`, `Sale` + `SaleItem`, `CashFlow`, `Expense` + `ExpenseCategory` |

Relasi utama: `Store` memiliki banyak `Product`, `Sale`, `Purchase`, `User`, dll. Setiap entitas terikat pada `store_id` untuk isolasi tenant.

---

## Persyaratan Sistem

| Komponen | Versi Minimum |
|----------|--------------|
| PHP | `>= 8.1` |
| Ekstensi PHP | `bcmath`, `ctype`, `fileinfo`, `gd`, `json`, `mbstring`, `openssl`, `pdo_mysql`, `tokenizer`, `xml` |
| Composer | `>= 2.x` |
| Node.js & npm | `>= 18.x` |
| Database | MySQL `>= 5.7` / MariaDB `>= 10.3` |
| Web Server | Apache (XAMPP) / Nginx |

---

## Instalasi

### 1. Persiapan
```bash
# Masuk ke direktori project
cd /path/to/OmniLedger

# Instal dependency PHP
composer install

# Instal dependency frontend
npm install
```

### 2. Environment
```bash
cp .env.example .env
php artisan key:generate
```
Sesuaikan variabel `APP_*` dan `DB_*` (lihat [Konfigurasi Environment](#konfigurasi-environment)).

### 3. Database
```bash
php artisan migrate --seed
```

### 4. Asset Frontend
```bash
npm run build     # Build produksi → public/build
# atau
npm run dev       # Development dengan hot-reload
```

### 5. Menjalankan
```bash
# Melalui web server (Apache/Nginx) — rekomendasi produksi
# Atau development cepat:
php artisan serve
```

---

## Konfigurasi Environment

| Variabel | Deskripsi | Default |
|----------|-----------|---------|
| `APP_NAME` | Nama aplikasi (brand platform) | `OmniLedger` |
| `APP_URL` | URL base aplikasi | `http://localhost` |
| `VITE_APP_NAME` | Nama untuk title frontend | `OmniLedger` |
| `DB_CONNECTION` | Driver database | `mysql` |
| `DB_HOST` / `DB_PORT` | Host / port MySQL | `127.0.0.1` / `3306` |
| `DB_DATABASE` | Nama database | — |
| `DB_USERNAME` / `DB_PASSWORD` | Kredensial DB | — |
| `MAIL_*` | Konfigurasi SMTP notifikasi | — |

> Nama brand platform dikelola terpusat melalui `config/app.php` dan dibagikan ke frontend via `HandleInertiaRequests` (`appSettings.name`).

---

## Peran & Hak Akses

**Super Admin** (`is_super_admin`)
- Akses penuh ke seluruh platform dan semua tenant.

**Tenant Roles**
| Peran | Ruang Lingkup |
|-------|---------------|
| `owner` | Kontrol penuh toko termasuk user, role, backup, settings |
| `store_manager` | Operasional + manajemen user/role/backup |
| `warehouse_staff` | Inventori & pembelian |
| `cashier` | POS & penjualan |
| `all_round_staff` | Operasional umum |
| `investor` | Akses baca (laporan) |
| `auditor` | Laporan & activity log |

Hak akses dienkripsi melalui middleware `CheckRole` dan `CheckPermission`.

---

## Struktur Proyek

```
app/
├── Models/            # Entitas Eloquent (21 model)
├── Http/
│   ├── Controllers/
│   │   ├── Store/        # Logika operasional tenant
│   │   └── SuperAdmin/   # Logika manajemen platform
│   ├── Middleware/   # Auth, Role, Permission, Subscription, StoreScope
│   └── Requests/     # Validasi form terpusat
├── Scopes/           # StoreScope (isolasi tenant)
├── Traits/           # HasStoreScope
├── Exports/ Imports/ # Ekspor/impor data
├── Mail/ Notifications/ Services/ Events/
resources/
├── js/
│   ├── Pages/        # Auth, Store, SuperAdmin, Subscription, Profile
│   ├── Components/   # Layout, UI, Chart, POS, Shared
│   └── Lib/ Hooks/   # Utilitas & state management
└── views/            # app.blade.php, exports/ (PDF & Word)
database/migrations/  # Skema (30 migrasi)
routes/web.php        # Rute admin.* & store.*
```

---

## Testing

Proyek dilengkapi konfigurasi PHPUnit (`phpunit.xml`). Jalankan test dengan:

```bash
php artisan test
# atau
vendor/bin/phpunit
```

---

## Deployment

1. Setel `APP_ENV=production` dan `APP_DEBUG=false` pada `.env`.
2. Jalankan `composer install --optimize-autoloader --no-dev`.
3. Build aset: `npm run build`.
4. Optimasi Laravel:
   ```bash
   php artisan config:cache
   php artisan route:cache
   php artisan view:cache
   ```
5. Pastikan web server mengarahkan seluruh request ke `public/index.php` dan hak tulis pada `storage/` & `bootstrap/cache/`.

---

## Keamanan

- Autentikasi berbasis session (Sanctum) dengan proteksi CSRF.
- Isolasi data tenant dijamin di level *database query* (global scope), bukan hanya UI.
- Otorisasi granular via Role & Permission.
- Validasi input terpusat pada `app/Http/Requests`.
- Log aktivitas kritis tersimpan di `ActivityLog`.

---

## Kontribusi

1. Fork repository dan buat branch fitur (`git checkout -b fitur/nama-fitur`).
2. Pastikan kode lolos standar (jalankan test & `php artisan pint` bila tersedia).
3. Commit dengan pesan yang deskriptif.
4. Buat Pull Request ke branch utama.

---

## Lisensi

Proyek ini dirilis di bawah **Lisensi MIT**. Lihat file `LICENSE` untuk detail.

<p align="center">
  &copy; <span id="year"></span> OmniLedger. All rights reserved.
</p>

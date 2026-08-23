<?php

namespace App\Services;

use App\Exports\StoreDataExport;
use App\Imports\StoreDataImport;
use App\Models\Backup;
use Barryvdh\DomPDF\Facade\Pdf;
use Illuminate\Support\Facades\Response;
use Illuminate\Support\Facades\Storage;
use Maatwebsite\Excel\Facades\Excel;

class BackupService
{
    /**
     * Membuat backup data toko.
     */
    public function createBackup(int $storeId, int $userId, string $format = 'json'): Backup
    {
        $timestamp = now()->format('Ymd_His');
        $filename = "backup_store_{$storeId}_{$timestamp}";

        return match ($format) {
            'excel' => $this->createExcelBackup($storeId, $userId, $filename),
            'pdf' => $this->createPdfBackup($storeId, $userId, $filename),
            'word' => $this->createWordBackup($storeId, $userId, $filename),
            default => $this->createJsonBackup($storeId, $userId, $filename),
        };
    }

    /**
     * Backup format JSON.
     */
    private function createJsonBackup(int $storeId, int $userId, string $filename): Backup
    {
        $data = $this->collectStoreData($storeId);
        $path = "backups/{$filename}.json";
        Storage::put($path, json_encode($data, JSON_PRETTY_PRINT));

        return Backup::create([
            'store_id' => $storeId,
            'user_id' => $userId,
            'filename' => "{$filename}.json",
            'file_size' => Storage::size($path),
            'format' => 'json',
            'type' => 'manual',
        ]);
    }

    /**
     * Backup format Excel - pakai StoreDataExport multi-sheet.
     */
    private function createExcelBackup(int $storeId, int $userId, string $filename): Backup
    {
        $filePath = "backups/{$filename}.xlsx";
        Storage::makeDirectory('backups');

        // Store export ke disk local
        Excel::store(new StoreDataExport($storeId), $filePath, 'local');

        $fullPath = storage_path("app/{$filePath}");

        return Backup::create([
            'store_id' => $storeId,
            'user_id' => $userId,
            'filename' => "{$filename}.xlsx",
            'file_size' => file_exists($fullPath) ? filesize($fullPath) : 0,
            'format' => 'excel',
            'type' => 'manual',
        ]);
    }

    /**
     * Backup format PDF.
     */
    private function createPdfBackup(int $storeId, int $userId, string $filename): Backup
    {
        $data = $this->collectStoreData($storeId);

        Storage::makeDirectory('backups');

        $pdf = Pdf::loadView('exports.backup_pdf', $data);
        $pdf->setPaper('A4', 'landscape');

        $filePath = "backups/{$filename}.pdf";
        Storage::put($filePath, $pdf->output());

        return Backup::create([
            'store_id' => $storeId,
            'user_id' => $userId,
            'filename' => "{$filename}.pdf",
            'file_size' => Storage::size($filePath),
            'format' => 'pdf',
            'type' => 'manual',
        ]);
    }

    /**
     * Backup format Word (.doc).
     */
    private function createWordBackup(int $storeId, int $userId, string $filename): Backup
    {
        $data = $this->collectStoreData($storeId);

        Storage::makeDirectory('backups');

        // Render HTML dari blade view
        $html = view('exports.backup_word', $data)->render();

        // Simpan sebagai .doc (HTML format yang kompatibel dengan Word)
        $filePath = "backups/{$filename}.doc";
        Storage::put($filePath, $html);

        return Backup::create([
            'store_id' => $storeId,
            'user_id' => $userId,
            'filename' => "{$filename}.doc",
            'file_size' => Storage::size($filePath),
            'format' => 'word',
            'type' => 'manual',
        ]);
    }

    /**
     * Kumpulkan semua data toko untuk backup/template.
     */
    private function collectStoreData(int $storeId): array
    {
        return [
            'store' => \App\Models\Store::find($storeId),
            'products' => \App\Models\Product::where('store_id', $storeId)->get(),
            'categories' => \App\Models\Category::where('store_id', $storeId)->get(),
            'suppliers' => \App\Models\Supplier::where('store_id', $storeId)->get(),
            'sales' => \App\Models\Sale::where('store_id', $storeId)->latest()->limit(100)->get(),
            'purchases' => \App\Models\Purchase::where('store_id', $storeId)->with('supplier:id,name')->latest()->limit(100)->get(),
            'cash_flows' => \App\Models\CashFlow::where('store_id', $storeId)->get(),
            'expenses' => \App\Models\Expense::where('store_id', $storeId)->with('expenseCategory:id,name')->get(),
            'settings' => \App\Models\Setting::where('store_id', $storeId)->get(),
            'users' => \App\Models\User::where('store_id', $storeId)->get(),
        ];
    }

    /**
     * Restore data dari backup (hanya JSON).
     */
    public function restore(int $backupId): void
    {
        $backup = Backup::findOrFail($backupId);
        $path = "backups/{$backup->filename}";

        if (!Storage::exists($path)) {
            throw new \Exception('File backup tidak ditemukan.');
        }

        $data = json_decode(Storage::get($path), true);
        // TODO: Implement restore logic
    }

    /**
     * Import data dari file Excel/JSON.
     */
    public function importData(int $storeId, $file, string $format = 'excel'): array
    {
        return match ($format) {
            'excel', 'xlsx' => $this->importFromExcel($storeId, $file),
            'json' => $this->importFromJson($storeId, $file),
            default => throw new \Exception('Format import tidak didukung.'),
        };
    }

    /**
     * Import dari file Excel.
     */
    private function importFromExcel(int $storeId, $file): array
    {
        $import = new StoreDataImport($storeId);
        Excel::import($import, $file);

        // Kumpulkan hasil dari setiap sheet import
        $results = [
            'products' => 0,
            'categories' => 0,
            'suppliers' => 0,
            'users' => 0,
            'skipped' => 0,
        ];

        foreach ($import->sheets() as $sheet) {
            if ($sheet instanceof \App\Imports\ProductsImport) {
                $results['products'] = $sheet->getImportedCount();
                $results['skipped'] += $sheet->getSkippedCount();
            }
            if ($sheet instanceof \App\Imports\CategoriesImport) {
                $results['categories'] = $sheet->getImportedCount();
            }
            if ($sheet instanceof \App\Imports\SuppliersImport) {
                $results['suppliers'] = $sheet->getImportedCount();
            }
            if ($sheet instanceof \App\Imports\UsersImport) {
                $results['users'] = $sheet->getImportedCount();
                $results['skipped'] += $sheet->getSkippedCount();
            }
        }

        return $results;
    }

    /**
     * Import dari file JSON.
     */
    private function importFromJson(int $storeId, $file): array
    {
        $json = json_decode(file_get_contents($file->getPathname()), true);

        if (!$json) {
            throw new \Exception('File JSON tidak valid.');
        }

        $imported = ['products' => 0, 'categories' => 0, 'suppliers' => 0, 'users' => 0, 'skipped' => 0];

        // Import Products
        if (isset($json['products'])) {
            foreach ($json['products'] as $item) {
                $exists = \App\Models\Product::where('store_id', $storeId)
                    ->where('product_code', $item['product_code'] ?? '')
                    ->exists();

                if (!$exists && !empty($item['product_code'])) {
                    \App\Models\Product::create([
                        'store_id' => $storeId,
                        'product_code' => $item['product_code'],
                        'name' => $item['name'] ?? 'Produk',
                        'slug' => \Illuminate\Support\Str::slug($item['name'] ?? 'produk'),
                        'purchase_price' => floatval($item['purchase_price'] ?? 0),
                        'selling_price' => floatval($item['selling_price'] ?? 0),
                        'stock' => intval($item['stock'] ?? 0),
                        'min_stock' => intval($item['min_stock'] ?? 5),
                    ]);
                    $imported['products']++;
                } else {
                    $imported['skipped']++;
                }
            }
        }

        // Import Categories
        if (isset($json['categories'])) {
            foreach ($json['categories'] as $item) {
                $exists = \App\Models\Category::where('store_id', $storeId)
                    ->where('name', $item['name'] ?? '')
                    ->exists();

                if (!$exists && !empty($item['name'])) {
                    \App\Models\Category::create([
                        'store_id' => $storeId,
                        'name' => $item['name'],
                        'slug' => \Illuminate\Support\Str::slug($item['name']),
                        'description' => $item['description'] ?? null,
                    ]);
                    $imported['categories']++;
                }
            }
        }

        // Import Suppliers
        if (isset($json['suppliers'])) {
            foreach ($json['suppliers'] as $item) {
                $exists = \App\Models\Supplier::where('store_id', $storeId)
                    ->where('name', $item['name'] ?? '')
                    ->exists();

                if (!$exists && !empty($item['name'])) {
                    \App\Models\Supplier::create([
                        'store_id' => $storeId,
                        'name' => $item['name'],
                        'contact_person' => $item['contact_person'] ?? null,
                        'phone' => $item['phone'] ?? null,
                        'email' => $item['email'] ?? null,
                        'address' => $item['address'] ?? null,
                    ]);
                    $imported['suppliers']++;
                }
            }
        }

        return $imported;
    }
}

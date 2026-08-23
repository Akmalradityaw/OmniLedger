<?php

namespace App\Http\Controllers\Store;

use App\Http\Controllers\Controller;
use App\Models\Backup;
use App\Services\BackupService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class BackupController extends Controller
{
    protected BackupService $backupService;

    public function __construct(BackupService $backupService)
    {
        $this->backupService = $backupService;
    }

    /**
     * Display a listing of backups.
     */
    public function index(Request $request): Response
    {
        $storeId = $request->user()->store_id;

        $backups = Backup::with('user:id,name')
            ->where('store_id', $storeId)
            ->latest()
            ->paginate(20)
            ->withQueryString();

        return $this->inertia('Store/Backups/Index', [
            'backups' => $backups,
        ]);
    }

    /**
     * Create a new backup.
     */
    public function create(Request $request): RedirectResponse
    {
        $format = $request->input('format', 'json');

        try {
            $backup = $this->backupService->createBackup(
                storeId: $request->user()->store_id,
                userId: $request->user()->id,
                format: $format
            );

            $this->flashSuccess('Backup berhasil dibuat: ' . $backup->filename);
        } catch (\Exception $e) {
            $this->flashError('Backup gagal: ' . $e->getMessage());
        }

        return back();
    }

    /**
     * Download backup file.
     */
    public function download(Backup $backup): StreamedResponse
    {
        $path = "backups/{$backup->filename}";

        if (!Storage::exists($path)) {
            abort(404, 'File backup tidak ditemukan.');
        }

        return Storage::download($path);
    }

    /**
     * Restore from backup.
     */
    public function restore(Backup $backup): RedirectResponse
    {
        // Hanya JSON yang bisa di-restore
        if ($backup->format !== 'json') {
            $this->flashError('Hanya backup format JSON yang bisa di-restore.');
            return back();
        }

        try {
            $this->backupService->restore($backup->id);
            $this->flashSuccess('Data berhasil dipulihkan dari backup.');
        } catch (\Exception $e) {
            $this->flashError('Restore gagal: ' . $e->getMessage());
        }

        return back();
    }

    /**
     * Import data dari file Excel/JSON.
     */
    public function import(Request $request): RedirectResponse
    {
        $request->validate([
            'file' => 'required|file|mimes:xlsx,xls,json|max:20480', // max 20MB
        ]);

        try {
            $file = $request->file('file');
            $extension = $file->getClientOriginalExtension();
            $storeId = $request->user()->store_id;

            $results = $this->backupService->importData($storeId, $file, $extension);

            $message = "Import berhasil! ";
            $message .= "{$results['products']} produk, ";
            $message .= "{$results['categories']} kategori, ";
            $message .= "{$results['suppliers']} supplier, ";
            $message .= "{$results['users']} user. ";

            if ($results['skipped'] > 0) {
                $message .= "({$results['skipped']} data sudah ada, dilewati)";
            }

            $this->flashSuccess($message);
        } catch (\Exception $e) {
            $this->flashError('Import gagal: ' . $e->getMessage());
        }

        return back();
    }
}

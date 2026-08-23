import { router } from '@inertiajs/react';
import { useState, useRef } from 'react';
import {
    HardDrive, Download, RefreshCw, Lightbulb, FileJson, FileSpreadsheet,
    FileText, FileDigit, ChevronDown, Upload,
} from 'lucide-react';
import AppLayout from '@/Components/Layout/AppLayout';
import Pagination from '@/Components/UI/Pagination';
import ConfirmDialog from '@/Components/UI/ConfirmDialog';
import Modal from '@/Components/UI/Modal';
import Badge from '@/Components/UI/Badge';
import { formatDateTime, formatFileSize } from '@/Lib/utils';

const backupFormats = [
    { value: 'json', label: 'JSON', icon: FileJson, description: 'Data mentah, bisa di-restore' },
    { value: 'excel', label: 'Excel', icon: FileSpreadsheet, description: 'Laporan dalam spreadsheet' },
    { value: 'pdf', label: 'PDF', icon: FileText, description: 'Dokumen cetak' },
    { value: 'word', label: 'Word', icon: FileDigit, description: 'Dokumen .docx' },
];

export default function Index({ backups }) {
    const [processing, setProcessing] = useState(false);
    const [showRestoreConfirm, setShowRestoreConfirm] = useState(false);
    const [selectedBackup, setSelectedBackup] = useState(null);
    const [selectedFormat, setSelectedFormat] = useState('json');
    const [showFormatDropdown, setShowFormatDropdown] = useState(false);

    // Import state
    const [showImportModal, setShowImportModal] = useState(false);
    const [importFile, setImportFile] = useState(null);
    const [importing, setImporting] = useState(false);
    const fileInputRef = useRef(null);

    const handleCreateBackup = () => {
        setProcessing(true);
        router.post(route('store.backups.create'), {
            format: selectedFormat,
        }, {
            onSuccess: () => {
                setProcessing(false);
                setShowFormatDropdown(false);
            },
            onError: () => setProcessing(false),
        });
    };

    const handleRestore = (backup) => {
        setSelectedBackup(backup);
        setShowRestoreConfirm(true);
    };

    const confirmRestore = () => {
        if (selectedBackup) {
            router.post(route('store.backups.restore', selectedBackup.id), {}, {
                onSuccess: () => {
                    setShowRestoreConfirm(false);
                    setSelectedBackup(null);
                },
            });
        }
    };

    const handleDownload = (backup) => {
        window.location.href = route('store.backups.download', backup.id);
    };

    // Import handler
    const handleImport = () => {
        if (!importFile) {
            alert('Pilih file terlebih dahulu!');
            return;
        }

        setImporting(true);

        const formData = new FormData();
        formData.append('file', importFile);

        router.post(route('store.backups.import'), formData, {
            onSuccess: () => {
                setImporting(false);
                setShowImportModal(false);
                setImportFile(null);
            },
            onError: () => {
                setImporting(false);
                alert('Import gagal! Periksa format file.');
            },
        });
    };

    const formatLabels = {
        json: { variant: 'primary', icon: FileJson, label: 'JSON' },
        excel: { variant: 'success', icon: FileSpreadsheet, label: 'Excel' },
        pdf: { variant: 'error', icon: FileText, label: 'PDF' },
        word: { variant: 'info', icon: FileDigit, label: 'Word' },
        zip: { variant: 'secondary', label: 'ZIP' },
    };

    const typeLabels = {
        manual: { variant: 'info', label: 'Manual' },
        automatic: { variant: 'warning', label: 'Otomatis' },
    };

    const SelectedFormatIcon = backupFormats.find(f => f.value === selectedFormat)?.icon || FileJson;

    return (
        <AppLayout>
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-base-content">Backup Data</h1>
                    <p className="text-sm text-base-content/60 mt-1">Backup, restore, dan import data toko Anda</p>
                </div>

                {/* Button Group */}
                <div className="flex items-center gap-2">
                    {/* Import Button */}
                    <button
                        onClick={() => setShowImportModal(true)}
                        className="btn btn-outline btn-sm gap-2"
                    >
                        <Upload className="w-4 h-4" /> Import Data
                    </button>

                    {/* Format Selector + Create Button */}
                    <div className="flex items-center gap-0">
                        <div className="dropdown dropdown-end">
                            <button
                                onClick={() => setShowFormatDropdown(!showFormatDropdown)}
                                className="btn btn-outline btn-sm rounded-r-none gap-2"
                                disabled={processing}
                            >
                                <SelectedFormatIcon className="w-4 h-4" />
                                {selectedFormat.toUpperCase()}
                                <ChevronDown className="w-3 h-3" />
                            </button>
                            <ul className={`dropdown-content menu p-2 shadow bg-base-100 rounded-box w-56 z-50 mt-1 ${showFormatDropdown ? '' : 'hidden'}`}>
                                {backupFormats.map((format) => {
                                    const Icon = format.icon;
                                    return (
                                        <li key={format.value}>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setSelectedFormat(format.value);
                                                    setShowFormatDropdown(false);
                                                }}
                                                className={`flex items-center gap-3 ${selectedFormat === format.value ? 'active' : ''}`}
                                            >
                                                <Icon className="w-4 h-4" />
                                                <div>
                                                    <p className="text-sm font-medium">{format.label}</p>
                                                    <p className="text-xs text-base-content/50">{format.description}</p>
                                                </div>
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        <button
                            onClick={handleCreateBackup}
                            className="btn btn-primary btn-sm rounded-l-none gap-2"
                            disabled={processing}
                        >
                            {processing ? (
                                <><span className="loading loading-spinner loading-xs"></span> Membuat...</>
                            ) : (
                                <><HardDrive className="w-4 h-4" /> Buat Backup</>
                            )}
                        </button>
                    </div>
                </div>
            </div>

            {/* Tips Alert */}
            <div className="alert bg-info/10 border border-info/20 text-sm mb-6">
                <Lightbulb className="w-5 h-5 flex-shrink-0" />
                <div>
                    <p className="font-medium">Tips Backup:</p>
                    <ul className="list-disc list-inside text-xs mt-1 space-y-0.5">
                        <li>Backup mencakup semua data: produk, transaksi, user, pengaturan</li>
                        <li>Pilih format sesuai kebutuhan: JSON untuk restore, Excel/PDF/Word untuk laporan</li>
                        <li>Gunakan <strong>Import Data</strong> untuk memulihkan data dari file Excel/JSON</li>
                        <li>Simpan file backup di tempat aman</li>
                        <li>Lakukan backup secara rutin (disarankan setiap hari)</li>
                    </ul>
                </div>
            </div>

            {/* Backup List */}
            {backups.data.length === 0 ? (
                <div className="card bg-base-100 shadow-sm border border-base-300">
                    <div className="card-body text-center py-16">
                        <HardDrive className="w-16 h-16 text-base-content/20 mx-auto mb-4" />
                        <p className="text-base-content/50 font-medium">Belum ada backup</p>
                        <p className="text-sm text-base-content/30 mt-1">
                            Pilih format dan klik "Buat Backup" untuk membuat backup pertama
                        </p>
                        <div className="flex items-center justify-center gap-2 mt-4">
                            {backupFormats.map((format) => {
                                const Icon = format.icon;
                                return (
                                    <button
                                        key={format.value}
                                        onClick={() => setSelectedFormat(format.value)}
                                        className={`btn btn-sm gap-2 ${selectedFormat === format.value ? 'btn-primary' : 'btn-outline'}`}
                                    >
                                        <Icon className="w-4 h-4" /> {format.label}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="space-y-3">
                    {backups.data.map((backup) => {
                        const formatConfig = formatLabels[backup.format] || { variant: 'ghost', label: backup.format };
                        const FormatIcon = formatConfig.icon;
                        return (
                            <div key={backup.id} className="card bg-base-100 shadow-sm border border-base-300">
                                <div className="card-body p-4">
                                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                                                {FormatIcon ? (
                                                    <FormatIcon className="w-5 h-5 text-primary" />
                                                ) : (
                                                    <HardDrive className="w-5 h-5 text-primary" />
                                                )}
                                            </div>
                                            <div>
                                                <p className="font-mono text-sm font-medium">{backup.filename}</p>
                                                <div className="flex items-center gap-2 mt-1">
                                                    <Badge variant={formatConfig.variant} size="xs">
                                                        {formatConfig.label}
                                                    </Badge>
                                                    <Badge variant={typeLabels[backup.type]?.variant || 'ghost'} size="xs">
                                                        {typeLabels[backup.type]?.label || backup.type}
                                                    </Badge>
                                                    <span className="text-xs text-base-content/50">
                                                        {formatFileSize(backup.file_size)}
                                                    </span>
                                                </div>
                                                <p className="text-xs text-base-content/40 mt-1">
                                                    Dibuat oleh {backup.user?.name || 'System'} - {formatDateTime(backup.created_at)}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleDownload(backup)}
                                                className="btn btn-outline btn-sm gap-2"
                                            >
                                                <Download className="w-4 h-4" /> Download
                                            </button>
                                            {backup.format === 'json' && (
                                                <button
                                                    onClick={() => handleRestore(backup)}
                                                    className="btn btn-warning btn-sm btn-outline gap-2"
                                                >
                                                    <RefreshCw className="w-4 h-4" /> Restore
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}

            <div className="mt-4">
                <Pagination links={backups.links} meta={backups} />
            </div>

            {/* Restore Confirm Dialog */}
            <ConfirmDialog
                open={showRestoreConfirm}
                onClose={() => {
                    setShowRestoreConfirm(false);
                    setSelectedBackup(null);
                }}
                onConfirm={confirmRestore}
                title="Restore Data"
                message={`Anda yakin ingin memulihkan data dari backup "${selectedBackup?.filename || 'ini'}"? Data yang ada saat ini akan DITIMPA. Tindakan ini tidak dapat dibatalkan.`}
                confirmLabel="Ya, Restore Sekarang"
                variant="warning"
            />

            {/* Import Modal */}
            <Modal
                open={showImportModal}
                onClose={() => {
                    setShowImportModal(false);
                    setImportFile(null);
                }}
                title="Import Data"
                size="md"
            >
                <div className="space-y-4">
                    <div className="alert bg-info/10 border border-info/20 text-sm">
                        <Lightbulb className="w-5 h-5 flex-shrink-0" />
                        <div>
                            <p className="font-medium">Format yang didukung:</p>
                            <ul className="list-disc list-inside text-xs mt-1 space-y-0.5">
                                <li><strong>Excel (.xlsx)</strong> - Sheet: Produk, Kategori, Supplier, User</li>
                                <li><strong>JSON (.json)</strong> - File backup hasil export</li>
                                <li>Data yang sudah ada akan <strong>dilewati</strong> (tidak duplikat)</li>
                                <li>Maksimal ukuran file: <strong>20MB</strong></li>
                            </ul>
                        </div>
                    </div>

                    {/* File Upload */}
                    <div className="form-control">
                        <label className="label">
                            <span className="label-text font-medium">Pilih File *</span>
                        </label>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept=".xlsx,.xls,.json"
                            onChange={(e) => setImportFile(e.target.files[0])}
                            className="file-input file-input-bordered w-full"
                        />
                        {importFile && (
                            <p className="text-xs text-success mt-1">
                                ✓ {importFile.name} ({(importFile.size / 1024).toFixed(1)} KB)
                            </p>
                        )}
                    </div>

                    {/* Download template */}
                    <div className="text-sm">
                        <p className="text-base-content/60 mb-2">
                            Belum punya template? Download template Excel:
                        </p>
                        <button
                            onClick={() => {
                                setSelectedFormat('excel');
                                handleCreateBackup();
                                setShowImportModal(false);
                            }}
                            className="btn btn-outline btn-sm gap-2"
                        >
                            <FileSpreadsheet className="w-4 h-4" /> Download Template Excel
                        </button>
                    </div>

                    {/* Actions */}
                    <div className="flex justify-end gap-2 pt-2">
                        <button
                            onClick={() => {
                                setShowImportModal(false);
                                setImportFile(null);
                            }}
                            className="btn btn-ghost"
                            disabled={importing}
                        >
                            Batal
                        </button>
                        <button
                            onClick={handleImport}
                            className="btn btn-primary gap-2"
                            disabled={!importFile || importing}
                        >
                            {importing ? (
                                <><span className="loading loading-spinner loading-xs"></span> Mengimport...</>
                            ) : (
                                <><Upload className="w-4 h-4" /> Import Sekarang</>
                            )}
                        </button>
                    </div>
                </div>
            </Modal>
        </AppLayout>
    );
}

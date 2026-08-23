import Badge from '@/Components/UI/Badge';

const statusConfig = {
    // Status toko
    active: { label: 'Aktif', variant: 'success' },
    inactive: { label: 'Nonaktif', variant: 'ghost' },
    suspended: { label: 'Ditangguhkan', variant: 'warning' },
    expired: { label: 'Kadaluarsa', variant: 'error' },
    cancelled: { label: 'Dibatalkan', variant: 'ghost' },
    pending: { label: 'Pending', variant: 'neutral' },

    // Arus kas
    in: { label: 'Masuk', variant: 'success' },
    out: { label: 'Keluar', variant: 'error' },

    // Metode pembayaran
    cash: { label: 'Tunai', variant: 'success' },
    transfer: { label: 'Transfer', variant: 'primary' },
    qris: { label: 'QRIS', variant: 'secondary' },
    credit: { label: 'Kredit', variant: 'warning' },

    // Paket
    basic: { label: 'Basic', variant: 'neutral' },
    premium: { label: 'Premium', variant: 'primary' },
    enterprise: { label: 'Enterprise', variant: 'secondary' },
};

export default function StatusBadge({ status, size = 'sm' }) {
    const config = statusConfig[status] || { label: status || 'Unknown', variant: 'ghost' };

    return (
        <Badge variant={config.variant} size={size}>
            {config.label}
        </Badge>
    );
}

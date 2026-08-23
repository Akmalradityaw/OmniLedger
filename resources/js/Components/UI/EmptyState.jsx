import { Link } from '@inertiajs/react';
import { Package } from 'lucide-react';

export default function EmptyState({
    message = 'Tidak ada data',
    icon: Icon = Package,
    actionLabel,
    actionUrl,
}) {
    return (
        <div className="text-center py-12">
            <Icon className="w-12 h-12 text-base-content/20 mx-auto mb-3" />
            <p className="text-base-content/50 mb-4">{message}</p>
            {actionLabel && actionUrl && (
                <Link href={actionUrl} className="btn btn-primary btn-sm">
                    {actionLabel}
                </Link>
            )}
        </div>
    );
}

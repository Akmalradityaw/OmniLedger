import { cn } from '@/Lib/utils';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

export default function Alert({ children, variant = 'info', className = '', dismissible = false, onDismiss }) {
    const iconMap = {
        success: CheckCircle,
        error: XCircle,
        warning: AlertTriangle,
        info: Info,
    };

    const iconColorMap = {
        success: 'text-success',
        error: 'text-error',
        warning: 'text-warning',
        info: 'text-info',
    };

    const Icon = iconMap[variant] || Info;
    const iconColor = iconColorMap[variant] || 'text-info';

    return (
        <div className={cn('alert', `alert-${variant}`, className)}>
            <Icon className={`w-5 h-5 flex-shrink-0 ${iconColor}`} />
            <span className="flex-1">{children}</span>
            {dismissible && (
                <button
                    onClick={onDismiss}
                    className="btn btn-ghost btn-xs btn-circle ml-2 flex-shrink-0"
                >
                    <X className="w-3 h-3" />
                </button>
            )}
        </div>
    );
}

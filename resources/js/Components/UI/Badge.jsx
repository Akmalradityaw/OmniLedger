import { cn } from '@/Lib/utils';

export default function Badge({ children, variant = 'neutral', size = 'md', className = '' }) {
    const sizeClass = size === 'xs' ? 'badge-xs' : size === 'sm' ? 'badge-sm' : size === 'lg' ? 'badge-lg' : '';

    return (
        <span className={cn('badge', `badge-${variant}`, sizeClass, className)}>
            {children}
        </span>
    );
}

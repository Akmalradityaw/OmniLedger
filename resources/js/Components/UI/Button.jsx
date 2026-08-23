import { cn } from '@/Lib/utils';

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    outline = false,
    loading = false,
    disabled = false,
    className = '',
    ...props
}) {
    const baseClass = 'btn';
    const variantClass = outline ? `btn-outline btn-${variant}` : `btn-${variant}`;
    const sizeClass = size === 'xs' ? 'btn-xs' : size === 'sm' ? 'btn-sm' : size === 'lg' ? 'btn-lg' : '';

    return (
        <button
            className={cn(baseClass, variantClass, sizeClass, className)}
            disabled={disabled || loading}
            {...props}
        >
            {loading && <span className="loading loading-spinner loading-xs"></span>}
            {children}
        </button>
    );
}

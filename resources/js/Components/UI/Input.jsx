import { cn } from '@/Lib/utils';

export default function Input({
    type = 'text',
    value,
    onChange,
    placeholder,
    error,
    disabled = false,
    readOnly = false,
    required = false,
    size = 'md',
    icon,
    iconRight,
    className = '',
    ...props
}) {
    const sizeClass = size === 'xs' ? 'input-xs' : size === 'sm' ? 'input-sm' : size === 'lg' ? 'input-lg' : '';

    return (
        <div className="relative">
            {icon && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/40 z-10">
                    {icon}
                </div>
            )}
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                disabled={disabled}
                readOnly={readOnly}
                required={required}
                className={cn(
                    'input input-bordered w-full text-base-content',
                    sizeClass,
                    icon && 'pl-10',
                    iconRight && 'pr-10',
                    error && 'input-error',
                    className
                )}
                {...props}
            />
            {iconRight && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-base-content/40 z-10">
                    {iconRight}
                </div>
            )}
        </div>
    );
}

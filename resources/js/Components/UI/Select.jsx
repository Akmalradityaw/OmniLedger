import { cn } from '@/Lib/utils';

export default function Select({
    value,
    onChange,
    options = [],
    placeholder = 'Pilih...',
    error,
    disabled = false,
    size = 'md',
    className = '',
    ...props
}) {
    const sizeClass = size === 'xs' ? 'select-xs' : size === 'sm' ? 'select-sm' : size === 'lg' ? 'select-lg' : '';

    return (
        <select
            value={value}
            onChange={onChange}
            disabled={disabled}
            className={cn(
                'select select-bordered w-full text-base-content',
                sizeClass,
                error && 'select-error',
                className
            )}
            {...props}
        >
            {placeholder && (
                <option value="" disabled>{placeholder}</option>
            )}
            {options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                    {opt.label}
                </option>
            ))}
        </select>
    );
}

import { cn } from '@/Lib/utils';

export default function Textarea({
    value,
    onChange,
    placeholder,
    error,
    disabled = false,
    readOnly = false,
    rows = 3,
    size = 'md',
    className = '',
    ...props
}) {
    const sizeClass = size === 'xs' ? 'textarea-xs' : size === 'sm' ? 'textarea-sm' : size === 'lg' ? 'textarea-lg' : '';

    return (
        <textarea
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled}
            readOnly={readOnly}
            rows={rows}
            className={cn(
                'textarea textarea-bordered w-full text-base-content',
                sizeClass,
                error && 'textarea-error',
                className
            )}
            {...props}
        ></textarea>
    );
}

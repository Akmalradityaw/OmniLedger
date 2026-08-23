export default function InputGroup({
    label,
    type = 'text',
    value,
    onChange,
    error,
    placeholder,
    icon,
    required = false,
    readOnly = false,
    disabled = false,
    className = '',
    ...props
}) {
    return (
        <div className={`form-control w-full ${className}`}>
            {label && (
                <label className="label py-1">
                    <span className="label-text font-medium">
                        {label}
                        {required && <span className="text-error ml-1">*</span>}
                    </span>
                </label>
            )}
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
                    readOnly={readOnly}
                    disabled={disabled}
                    className={`input input-bordered w-full text-base-content ${icon ? 'pl-10' : ''} ${error ? 'input-error' : ''}`}
                    {...props}
                />
            </div>
            {error && (
                <label className="label py-1">
                    <span className="label-text-alt text-error">{error}</span>
                </label>
            )}
        </div>
    );
}

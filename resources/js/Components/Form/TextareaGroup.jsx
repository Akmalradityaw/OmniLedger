export default function TextareaGroup({
    label,
    value,
    onChange,
    error,
    placeholder,
    rows = 3,
    required = false,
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
            <textarea
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                rows={rows}
                className={`textarea textarea-bordered w-full text-base-content ${error ? 'textarea-error' : ''}`}
                {...props}
            ></textarea>
            {error && (
                <label className="label py-1">
                    <span className="label-text-alt text-error">{error}</span>
                </label>
            )}
        </div>
    );
}

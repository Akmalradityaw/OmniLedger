export default function SelectGroup({
    label,
    value,
    onChange,
    options = [],
    error,
    placeholder = 'Pilih...',
    required = false,
    className = '',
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
            <select
                value={value}
                onChange={onChange}
                className={`select select-bordered w-full text-base-content ${error ? 'select-error' : ''}`}
            >
                {placeholder && <option value="">{placeholder}</option>}
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            {error && (
                <label className="label py-1">
                    <span className="label-text-alt text-error">{error}</span>
                </label>
            )}
        </div>
    );
}
